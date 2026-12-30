# 🍌 Reclama 2 (familie, CP – clasa a IV-a): documentul complet pentru Nano Banana

**„Andrei și tema grea”** · 99,0 s (1:39,0) · 30 de cadre + cadrul opțional 16 B · 16:9 (1920×1080) cu zona sigură 9:16

Acest document e **tot ce îi trebuie** lui Nano Banana și modelului video pentru reclama 2. Fiecare bloc gri se copiază
**întreg**, exact cum e. Nu trebuie să deschizi alt fișier ca să înțelegi un bloc: fiecare prompt conține totul (decorul,
personajele, haina, lumina, camera, regula gurii, ce nu are voie să apară).

- Sursa: scriptul `docs/reclame/02-parinti-scolari.md` și biblia `docs/reclame/00-biblia-regizorului.md`. Replicile, timpii și
  cadrele sunt aceleași; aici doar le-am desfăcut în prompturi complete.
- Promptii sunt **în engleză** (Nano Banana și modelele video înțeleg mai bine engleza). Explicațiile sunt în română.
- **Schimbări cerute de Flavian (30.12.2026), aplicate aici:** fără sigla sKOOLvers nicăieri (cadrul final are doar sigla
  sKOOLplay și „Fără reclame, fără străini”); naratoarea spune la final doar „sKOOLplay.”; replica finală a lui Kooli este
  **„Învățăm prin joacă!”**.

---

## 0. Cum lucrezi (pe scurt)

1. **Nano Banana face imagini, nu video.** Pentru fiecare cadru faci două imagini și un clip:
   - **START** = prima imagine a cadrului (lipești blocul START + atașezi referințele scrise la cadru);
   - **FINAL** = ultima imagine a cadrului (lipești blocul FINAL și atașezi **întâi imaginea START** pe care tocmai ai
     obținut-o, ca să rămână același decor, aceleași fețe, aceleași haine);
   - **video**: în modelul imagine→video (de exemplu **Veo** sau **Kling**), folosești funcția „cadru de început + cadru de
     final” (Kling: „Start & End Frame”; Veo: „first and last frame” / „Frames to video”), încarci START și FINAL și lipești
     blocul **MIȘCARE (video)**. Blocul MIȘCARE e pentru modelul video, **nu** pentru Nano Banana.
2. **Durata.** Modelele video fac de obicei clipuri de 4–10 s, iar cadrele noastre au 2–4,5 s. Generezi cea mai scurtă
   durată posibilă și, la montaj, fie tai clipul la durata exactă (dacă acțiunea se termină mai devreme), fie îl accelerezi
   ușor (până la ~1,5×) ca ultima imagine să cadă exact pe tăietură. Timpii din blocul MIȘCARE sunt cei reali, din script.
3. **Vocile se înregistrează separat** în ElevenLabs (naratoarea și Kooli), fiecare replică într-un fișier separat
   (vezi capitolul 4). Apoi faci **lip-sync DOAR pe Kooli**, în cadrele în care el vorbește (05, 11, 17, 27, 28, 30).
   Oamenii nu vorbesc niciodată, deci pe ei nu faci lip-sync. Dacă instrumentul de lip-sync nu recunoaște fața lui Kooli
   (unele sunt făcute pentru fețe de oameni), păstrezi mișcarea gurii generată de modelul video și o potrivești la montaj pe
   replică (la un personaj animat, potrivirea pe silabe accentuate e suficientă).
4. **Textele, siglele și ecranele aplicației se pun la montaj**, niciodată în Nano Banana. În imagini, toate ecranele sunt
   **verzi** (pentru decupare), iar peste ele pui capturile reale din aplicație.
5. **Ordinea de lucru:**
   1. referințele (capitolul 1): fișa lui Kooli, fișele lui Andrei, Ana și Mihai, decorurile goale, recuzita; le salvezi
      cu numele scrise acolo;
   2. **o conversație nouă doar pentru reclama 2**: lipești întâi **promptul de început** (capitolul 2), cu referințele
      atașate;
   3. cadrele, **în ordine** (01, 02, 03…): START → verifici → FINAL → verifici → treci la următorul;
   4. video pentru fiecare cadru, apoi vocile, lip-sync-ul lui Kooli, montajul, textele, cadrul final.
   - **Nu amesteca reclamele** în aceeași conversație (Andrei nu trebuie să apară în reclama de grădiniță).
   - Dacă după multe imagini Nano Banana începe să „uite” (schimbă fața, haina, partea insignei), deschizi o conversație
     nouă pentru reclama 2, lipești din nou promptul de început și referințele, apoi continui de la cadrul la care ai rămas.
     Fiecare bloc START/FINAL merge și singur.
6. **Dacă imaginea nu iese 16:9**, atașează întâi decorul gol (care e 16:9) sau adaugă la sfârșit: `Make it a 16:9
   landscape image, 1920x1080.`
7. **Dacă poți atașa doar câteva imagini**, ordinea de prioritate e: imaginea START (la FINAL) → `kooli.png` → fișele
   oamenilor din cadru → decorul gol → recuzita.

În total: 11 imagini de referință (o singură dată) + 31 × 2 = 62 de imagini de cadru (30 de cadre + 16 B opțional) + 31 de
clipuri video.

---

## 1. Ce încarci înainte (referințe)

### 1.1 Tabelul referințelor

| Fișier | Ce este | Când îl atașezi |
|---|---|---|
| `docs/reclame/referinte/kooli.png` | Kooli oficial: flacără rotundă albastru regal, vârfurile flăcării spre stânga-sus cu contur albastru-deschis luminos, ochelari rotunzi aurii cu ramă groasă, ochi mari albaștri cu două puncte de lumină, zâmbet deschis cu limbă roz, scrisul galben „Kooli” cu linie dedesubt pe burtă, insigna aurie în formă de scut pe pieptul lui **stâng** (în dreapta noastră), deasupra scrisului; mâna lui stângă arată cu degetul arătător spre dreapta noastră, mâna dreaptă e pe șold; mănuși albastre cu manșete galbene; teniși albaștri cu talpă și șireturi galbene. Fundal alb. | **ÎNTOTDEAUNA** când Kooli e în cadru: 04, 05, 06, 07, 08, 09, 11, 12, 13, 14, 15, 16 B, 17, 18, 19, 27, 28, 30. Și la fișa lui Kooli (1.2). |
| `ref-kooli-fise.png` (o generezi tu, o dată, cu promptul 1.2) | Kooli din 5 unghiuri (față, trei sferturi, profil, spate) + gura deschisă + mănușa cu 4 degete | Împreună cu `kooli.png`, la toate cadrele cu Kooli; contează mai ales la 06, 08, 14 (profil, spate). |
| `ref-andrei.png` (generezi o dată, 1.3) | Fișa lui Andrei, 8 ani | Cadrele: 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16 A, 16 B, 17, 18, 19, 25, 26, 27, 28, 29. |
| `ref-ana.png` (generezi o dată, 1.3) | Fișa Anei, mama | Cadrele: 01, 03, 13, 16 B, 20, 21, 22, 23, 24, 25, 29. |
| `ref-mihai.png` (generezi o dată, 1.3) | Fișa lui Mihai, tatăl | Cadrele: 17, 18, 19, 20, 21, 22, 23, 29. |
| `plate-bucatarie.png` (1.4) | Bucătăria goală, din față | Cadrele: 01, 02, 03, 04, 05, 07, 08, 09, 11, 12, 13, 15, 16 B, 17, 18, 19. |
| `plate-bucatarie-umar.png` (1.4) | Bucătăria goală, privită peste umărul lui Andrei spre tabletă | Cadrele: 06, 14. |
| `plate-sufragerie.png` (1.4) | Sufrageria goală, din față | Cadrele: 20, 22, 23, 24. |
| `plate-sufragerie-spate.png` (1.4) | Sufrageria goală, din spatele canapelei | Cadrele: 21. |
| `plate-dormitor.png` (1.4) | Camera lui Andrei, noaptea, de la piciorul patului | Cadrele: 25, 26, 27, 28. |
| `plate-dormitor-usa.png` (1.4) | Camera lui Andrei, noaptea, de lângă pernă spre ușă | Cadrele: 29. |
| `ref-recuzita.png` (1.5) | Tableta pe suport, telefoanele, caietul, cana, pătura | Cadrele: 01, 03, 04, 05, 06, 07, 08, 10, 14, 15, 16 A, 16 B, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28. |
| `docs/reclame/referinte/sigla-skoolplay.png` | Sigla sKOOLplay (Kooli desenat 2D pe triunghi galben + scrisul „sKOOLplay”) | **NU se dă lui Nano Banana** (Kooli din siglă e desenat altfel: fără insignă, fără scris, alt albastru, și l-ar încurca). Se pune **doar la montaj**, în cadrul 30. |
| `docs/reclame/referinte/semn-skoolplay.png` | Semnul sKOOLplay, fără scris | Nu se folosește în această reclamă (poate fi iconița postării). Nu se dă lui Nano Banana. |
| `docs/reclame/referinte/cifo.png`, `poni.png` | Cifo (profesorul lecției de matematică), Poni (șahul) | **Nu se atașează.** Apar doar în capturile reale din aplicație (B și E1), puse la montaj. |
| `docs/reclame/referinte/labo.png` | Labo | Nu apare în această reclamă. |

**Cum salvezi:** fiecare referință generată o descarci la rezoluția cea mai mare și o salvezi cu numele exact din tabel (de exemplu în `docs/reclame/nano-banana/referinte-02/`). Alegi varianta cea mai curată; dacă una are o greșeală (insigna pe partea greșită, un logo pe haină), o refaci înainte de cadre: tot ce e greșit în referință se repetă în toate cadrele.

### 1.2 Fișa lui Kooli (o generezi o dată; atașezi `kooli.png`)

```text
CHARACTER TURNAROUND SHEET for a 3D animated family feature film. Use the attached kooli.png as the exact design; do not redesign him.

STYLE: 3D animated family feature film, feature-film quality rendering, glossy soft-rubber toy-like materials, soft global illumination. FORMAT: one wide 16:9 sheet, 1920x1080.

CHARACTER: KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy).

LAYOUT: plain seamless light-grey background (#E9E9E9), even soft studio light (5000K). Full-body views at the same scale, side by side: front view with a closed-mouth smile; three-quarter view turned to his right; three-quarter view turned to his left; side profile; back view (from the back the badge and the lettering are not visible). On the right: a close-up of his face with the mouth open mid-word (pink tongue), and a close-up of one blue glove with four digits (three fingers and a thumb) and the yellow cuff.

CRITICAL: in every view where his chest is visible, the small gold shield badge is on HIS LEFT chest (on the viewer's right in the front view), just above the "Kooli" lettering; never mirror it. In the front view the flame tips sweep up towards the viewer's upper left, as in kooli.png.

MOUTH RULE: no humans; Kooli's mouth is closed in a smile in all full-body views.

Reply only with the image, no text.

NEGATIVE (avoid): text labels, letters other than the "Kooli" belly lettering, logos, mirrored badge, badge on the wrong side, five fingers, hair, ears, nose, clothes, cape, bow, eyelashes, real fire, smoke, different shades of blue between views, flat 2D style.
```

Verifică: insigna e în dreapta ta în vederea din față; la trei sferturi rămâne pe pieptul lui stâng; în spate nu se vede. Dacă e oglindită, refaci.

### 1.3 Fișele oamenilor (le generezi o dată fiecare)

Hainele sunt **exact cele din reclamă** (nu se schimbă în toată reclama: Andrei doarme tot în hanoracul albastru). Încălțămintea nu se vede aproape deloc în reclamă; am ales papuci de casă simpli (vezi „De verificat”).

**`ref-andrei.png`**

```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin. FORMAT: one wide 16:9 sheet, 1920x1080.

CHARACTER: ANDREI: an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Plain blue-grey house slippers with no logo.

LAYOUT: plain seamless light-grey background (#E9E9E9), even soft studio light (5000K, soft shadows). Full-body views of the same character standing in a relaxed neutral pose, all at the same scale, side by side: front view, three-quarter front view, side profile, back view. On the right, head close-ups: a neutral face with the mouth closed; a gentle closed-lip smile; and one wide grin showing the one missing front tooth (the only open-mouth image on the sheet).

Exactly the same face, hair, proportions, clothes and colours in every view. Mouth closed in every view unless stated. MOUTH RULE: nobody is talking; all mouths are closed (except the one grin close-up if listed).

Reply only with the image, no text.

NEGATIVE (avoid): text, labels, letters, numbers, logos, brand names, prints on clothes, jewellery with symbols, religious symbols, real people or celebrity likeness, photorealism, anime style, flat 2D style, extra fingers, deformed hands, different outfits between views, open mouth.
```

**`ref-ana.png`**

```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin. FORMAT: one wide 16:9 sheet, 1920x1080.

CHARACTER: ANA: his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. Simple grey felt house slippers with no logo.

LAYOUT: plain seamless light-grey background (#E9E9E9), even soft studio light (5000K, soft shadows). Full-body views of the same character standing in a relaxed neutral pose, all at the same scale, side by side: front view, three-quarter front view, side profile, back view. On the right, head close-ups: a neutral face with the mouth closed; a warm closed-lip smile.

Exactly the same face, hair, proportions, clothes and colours in every view. Mouth closed in every view unless stated. MOUTH RULE: nobody is talking; all mouths are closed (except the one grin close-up if listed).

Reply only with the image, no text.

NEGATIVE (avoid): text, labels, letters, numbers, logos, brand names, prints on clothes, jewellery with symbols, religious symbols, real people or celebrity likeness, photorealism, anime style, flat 2D style, extra fingers, deformed hands, different outfits between views, open mouth.
```

**`ref-mihai.png`**

```text
CHARACTER REFERENCE SHEET for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin. FORMAT: one wide 16:9 sheet, 1920x1080.

CHARACTER: MIHAI: his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. Simple dark grey house slippers with no logo.

LAYOUT: plain seamless light-grey background (#E9E9E9), even soft studio light (5000K, soft shadows). Full-body views of the same character standing in a relaxed neutral pose, all at the same scale, side by side: front view, three-quarter front view, side profile, back view. On the right, head close-ups: a neutral face with the mouth closed; a warm closed-lip smile.

Exactly the same face, hair, proportions, clothes and colours in every view. Mouth closed in every view unless stated. MOUTH RULE: nobody is talking; all mouths are closed (except the one grin close-up if listed).

Reply only with the image, no text.

NEGATIVE (avoid): text, labels, letters, numbers, logos, brand names, prints on clothes, jewellery with symbols, religious symbols, real people or celebrity likeness, photorealism, anime style, flat 2D style, extra fingers, deformed hands, different outfits between views, open mouth.
```

Verifică la fiecare fișă: niciun scris și niciun logo pe haine; aceeași față în toate unghiurile; Andrei are hanoracul albastru-denim (mai stins decât albastrul lui Kooli), Ana puloverul verde-salvie, Mihai cămașa în carouri albastre cu mânecile suflecate.

### 1.4 Decorurile goale (le generezi o dată fiecare)

Le folosești ca să rămână aceeași cameră în toate cadrele. Le atașezi la cadrele scrise în tabel.

**`plate-bucatarie.png`** (din față, ca în cadrul 01)

```text
SET PLATE (empty establishing image) for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30. Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

The chair behind the table is empty; the exercise book lies open; the tablet stands on its stand with its plain grey back to the camera, screen off.

Nobody in the frame: no people, no mascot, no characters. This is an empty set plate that will be used as a reference so the room stays identical in every shot.

CAMERA: wide shot, 32 mm lens, camera at 1.1 m height (a seated child's eye level), 2.8 m from the table, frontal; the table and the empty chair behind it in the centre of the frame.

LIGHTING: pendant lamp above the table 3200K as key, weak cool 7000K blue dusk fill from the window on the frame-left wall, the small warm cooker-hood light on the right. Evening, 19:30.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

Reply only with the image, no text.

NEGATIVE (avoid): people, characters, mascots, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**`plate-bucatarie-umar.png`** (peste umărul lui Andrei, ca în cadrele 06 și 14)

```text
SET PLATE (empty establishing image) for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30. Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

Nobody in the frame: no people, no mascot, no characters. This is an empty set plate that will be used as a reference so the room stays identical in every shot.

CAMERA: over-the-shoulder position without the person: camera just behind where the seated boy's left shoulder would be, at seated eye level, 50 mm lens, looking at the tablet on its stand on the table; the screen is at 20 degrees to the camera in the centre of the frame; the edge of the exercise book and the pencil case in the soft foreground; the cream side wall with open light-wood shelves in the soft background.

LIGHTING: 3200K pendant light from above; soft neutral-white glow from the screen. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

Reply only with the image, no text.

NEGATIVE (avoid): people, characters, mascots, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**`plate-sufragerie.png`** (din față, ca în cadrul 20)

```text
SET PLATE (empty establishing image) for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00. Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

Nobody in the frame: no people, no mascot, no characters. This is an empty set plate that will be used as a reference so the room stays identical in every shot.

CAMERA: medium-wide shot, 40 mm lens, camera at 1.0 m height, frontal, the empty sofa in the centre.

LIGHTING: floor lamp on the frame right, 3200K, as key; small warm table lamp on the frame left as fill. Evening, about 20:00.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

Reply only with the image, no text.

NEGATIVE (avoid): people, characters, mascots, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**`plate-sufragerie-spate.png`** (din spatele canapelei, ca în cadrul 21)

```text
SET PLATE (empty establishing image) for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00. Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

Nobody in the frame: no people, no mascot, no characters. This is an empty set plate that will be used as a reference so the room stays identical in every shot.

CAMERA: from behind the empty sofa at the shoulder height of seated adults, 50 mm lens, looking over the sofa back with a yellow cushion on it into the warm room; the floor lamp glowing in the soft background on the right; the light-wood sideboard with a plant softly blurred.

LIGHTING: warm 3200K floor lamp, soft warm fill. Evening, about 20:00.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

Reply only with the image, no text.

NEGATIVE (avoid): people, characters, mascots, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**`plate-dormitor.png`** (de la piciorul patului, ca în cadrele 25, 27, 28)

```text
SET PLATE (empty establishing image) for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30. Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

Nobody in the frame: no people, no mascot, no characters. This is an empty set plate that will be used as a reference so the room stays identical in every shot.

CAMERA: 35 mm lens at bed height (about 60 cm), from the foot of the bed, slightly from the left; the made, empty bed with the pillow on the frame right and the nightstand with the lamp and the tablet on the right; the door on the frame left.

LIGHTING: night: small bedside lamp 2700K as key from the right, faint cool 7500K moonlight from the window, the warm star-shaped night-light on the shelf; tablet screen dark.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

Reply only with the image, no text.

NEGATIVE (avoid): people, characters, mascots, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**`plate-dormitor-usa.png`** (de lângă pernă spre ușă, ca în cadrul 29)

```text
SET PLATE (empty establishing image) for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30. Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

Behind the door: a warm hallway with a simple wall lamp, wooden floor, no pictures of people, no icons.

Nobody in the frame: no people, no mascot, no characters. This is an empty set plate that will be used as a reference so the room stays identical in every shot.

CAMERA: 50 mm lens at pillow height (about 60 cm), beside the empty white pillow, looking towards the half-open white wooden door; the edge of the pillow blurred in the lower-right foreground.

LIGHTING: night: warm 3000K hallway light coming through the half-open door and laying a strip of warm light across the wooden floor; the 2700K bedside lamp and the star night-light softly lighting the room; the bedroom stays dark blue.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

Reply only with the image, no text.

NEGATIVE (avoid): people, characters, mascots, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

### 1.5 Recuzita (o generezi o dată)

```text
PROPS REFERENCE SHEET for a 3D animated family feature film.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, soft global illumination. FORMAT: one wide 16:9 sheet, 1920x1080, plain seamless light-grey background (#E9E9E9), even soft studio light.

PROPS, side by side, all clean and generic, with no brand, no logo and no text: (1) a generic light-grey tablet on a small stand, shown from the front with a plain bright green screen and from the back (plain grey); (2) a generic phone with a sage-green case (#9CAF88), plain bright green screen; (3) a generic black phone, plain bright green screen; (4) an open school exercise book with simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters, plus a blue pencil case and an eraser; (5) a plain cream mug with no print; (6) a folded light-blue blanket with small yellow stars; (7) a small star-shaped night-light glowing warm.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOUTH RULE: no characters, nobody talking.

Reply only with the image, no text.

NEGATIVE (avoid): text, letters, numbers, digits, logos, brand names, UI on screens, apple logo or any fruit logo on devices, camera bumps with brand marks, people, characters.
```

### 1.6 Ce trebuie să pregătești tu (nu sunt în proiect)

- **Capturile reale din aplicație** (se pun la montaj pe ecranele verzi). Se fac în aplicația pentru acasă (`/familie.html`), cu diacritice, în contul demo al familiei din școala demo, cu profilul **„Andrei”, 👦 Băiat, clasa a II-a**, cu Premium pornit la capturi (fără etichete „cu Premium”/„În curând”; prețurile și ofertele nu se filmează). Sunetul aplicației oprit. Pe nicio captură: butoane cu AI, clasamente, chat, sărbători religioase.

| Cod | Cadrul | Ce captezi | Fel | Unde intră la montaj |
|---|---|---|---|---|
| A | 06 | Drumul lecțiilor la Matematică și explorarea mediului, derulat până la „Adunarea până la 1000, cu trecere peste ordin” (fără fereastra „Vrei să petreci mai mult timp…”) | înregistrare 3 s | ecranul tabletei, 0:16,0 – 0:19,5 |
| B | 08 | Lecția animată „Adunarea până la 1000, cu trecere peste ordin”, capitolul „Descoperim” (bilele și pachetele; Cifo cu gura închisă sau în afara capturii) | statică | ecranul tabletei, 0:22,5 – 0:26,0 |
| C | 10 | Întrebarea de după lecție, cu varianta corectă aleasă (verde); fără „🎤 Spune și tu” | statică (sau 1 s) | ecranul tabletei, 0:29,5 – 0:31,5 |
| D | 14 | Jocurile clasei → Șotron → „Cu cine joci?” → Cu Kooli | înregistrare 3 s, fără sunet | ecranul tabletei, 0:40,0 – 0:43,0 |
| E1 | 16 A | „♟️ Școala de șah”, o lecție cu Poni la tablă (Poni cu gura închisă) | statică | ecranul tabletei, 0:47,2 |
| E2 | 16 A | „🏛️ Muzeul meu”, un exponat cu dinozaur | statică | ecranul tabletei, 0:48,2 |
| E3 | 16 A | „⚡ Kooli Fulger” (volumul clasei a II-a), o pagină de bandă desenată | statică | ecranul tabletei, 0:49,3 |
| E-B | 16 B (opțional) | Zona părintelui → Andrei → „🎈 Joacă liberă” pornită, cu timpul ales (numele exact din aplicația publicată) | statică / 3 s | ecranul telefonului Anei, 0:47,0 – 0:50,5 |
| F | 21 | Părinte → PIN → 👪 Zona părintelui → Andrei → 🧭 Harta mea → Matematică (🟢 🟡 🔵 ⚪, cel puțin o unitate galbenă) | înregistrare 3,5 s | ecranul telefonului, 1:02,5 – 1:06,5 |
| G | 22 | În Harta mea, la unitatea galbenă → 🎯 Exersează asta → „🎯 Trimis lui Andrei” | statică | ecranul telefonului, 1:06,5 – 1:10,0 |
| H | 23 | Zona părintelui → Andrei → 🏫 Școala → „📝 Raportul zilei de la învățător” + „✓ Am citit” (fără nume de alți copii, fără mențiuni despre AI) | înregistrare 4 s | ecranul telefonului lui Mihai, 1:10,0 – 1:14,5 |
| I | 24 | ⚙️ Setări pentru Andrei: „⏱️ Timpul pe zi” → 30 minute; „🌙 Ora de culcare” → de la 20:30; „Se redeschide dimineața la” → 07:00 | înregistrare 4 s | ecranul telefonului Anei, 1:14,5 – 1:19,0 |
| J | 26 | Ecranul de la ora de culcare: „Noapte bună, Andrei! 🌙”, Kooli care doarme, „📖 Ascultă o poveste de noapte bună”; apoi prima pagină din „Ariciul Sandu și patul de iarnă” cu „Cine citește?” pe Kooli | înregistrare 2 s | ecranul tabletei, 1:22,0 – 1:24,5 |

- **Sigla sKOOLplay**: e deja în proiect (`docs/reclame/referinte/sigla-skoolplay.png`). **Sigla sKOOLvers nu se folosește** în această reclamă (decizia ta din 30.12.2026), deci nu trebuie trimisă.
- **Fontul aplicației** (rotunjit) pentru textele de pe ecran și promisiune.
- **Vocile**: vocea lui Kooli din aplicație (ElevenLabs) și o voce de naratoare (femeie, 35–40 de ani), vezi capitolul 4.
- **Muzica**: o piesă din bibliotecă fără drepturi (sau originală), vezi capitolul 4.

---

## 2. Promptul de început (lipești o dată, la începutul conversației)

Îl lipești ca **primul mesaj** din conversația pentru reclama 2, cu atașate: `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `ref-ana.png`, `ref-mihai.png` (și, dacă se poate, decorurile). Nano Banana răspunde cu o imagine de probă sau cu o confirmare; apoi începi cu cadrul 01.

```text
SESSION BRIEF. For this whole conversation you are the image generator for ONE animated TV and social-media ad: the sKOOLplay family ad "Andrei and the hard homework", for parents of primary-school children (ages 6 to 10). I will send you one shot at a time: first a START frame prompt, then a FINAL frame prompt for which I attach the START image you made. Remember everything below for every image. Each image must follow these rules even if a later prompt forgets to repeat them.

THE STORY (for context): one weekday evening, in a warm Romanian home, Andrei (8) is stuck on his maths homework in the kitchen. Kooli, the app's friendly blue flame mascot, jumps out of the tablet, takes him to the right lesson, Andrei understands, finishes his homework alone, plays a game, beats his dad in a duel; later the parents check his progress map and set screen time and bedtime on the sofa; at bedtime Kooli whispers a story and goes back into the tablet; the parents watch from the door, relieved. End card with Kooli.

ART STYLE AND RENDERING: 3D animated family feature film, feature-film quality, like a modern family animated movie. Soft rounded shapes, stylised characters with slightly larger heads and big expressive eyes, never photorealistic, never anime, never flat 2D. Soft global illumination, gentle subsurface scattering on skin, soft contact shadows, rich but gentle materials (wood, knit, cotton, glossy soft rubber for Kooli), clean noise-free images, gentle cinematic depth of field.

PALETTE (hex): Kooli royal blue #1E4FD8; Kooli's glowing outline and his signature light #7FD3FF; golden yellow #FFC21A (Kooli's glasses, lettering, sparkles); night blue #1B2A5C; warm cream #FFF6E5; honey wood; Ana's sage green #9CAF88; Andrei's denim-blue hoodie #3F6FB5; light grey sofa #CFCFCB; yellow cushions #F2C94C. Warm wood and cream tones everywhere, Kooli's blue and yellow as the strongest accents. No neon, no aggressive red.

CAMERA LANGUAGE: real cinema lenses (28 to 85 mm, as each prompt states), camera heights given in metres or centimetres, mostly at the characters' eye level; calm, smooth movements (slow dolly-in, gentle push-in, small pans); shallow focus only where stated; the 180-degree rule is respected (characters keep their sides of the frame).

LIGHTING PHILOSOPHY: motivated, warm and soft. Kitchen at 19:30: 3200K pendant lamp as key, weak cool 7000K dusk from the window on the left, warm cooker-hood light. Living room at 20:00: 3200K floor lamp on the right as key, warm table-lamp fill on the left. Bedroom at night: small 2700K bedside lamp, faint 7500K moonlight, a warm star night-light. Signature light: whenever Kooli is near a child, a soft light-blue (#7FD3FF) glow touches the child's cheek like a little magic. Never harsh, never scary.

KOOLI CONTINUITY (identical in every image; always match the attached kooli.png and ref-kooli-fise.png): KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). When he is excited he hops lightly or floats 2 to 3 cm above the surface; his flame tips always flicker gently. He appears from and disappears into the tablet through a swirl of blue and yellow sparks. Never the variant with a bow and eyelashes, never a cape in this ad.

THE PEOPLE (ordinary, warm Romanian people, not glamorous; identical face, hair and clothes in every image; match the attached reference sheets): ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. Their clothes never change during the ad (Andrei even sleeps in his blue hoodie). No logos, prints or writing on any clothes.

THE ABSOLUTE MOUTH RULE: only Kooli ever talks. Only Kooli's mouth may be open or moving, and only when a prompt says he is speaking. Every human keeps the lips closed in every image: a closed-lip smile, or, only when a prompt asks for it, a still wide grin; never mid-word, never whispering, never yawning, never singing, never shouting. Humans may smile, laugh silently with closed mouths, nod, point, clap, hug.

SCREENS: every visible screen of a tablet or phone is a plain, evenly lit bright green screen for compositing, no text, no UI, no reflections, no green spill on hands or faces. Real app screens are added later in editing.

NEVER IN ANY IMAGE: text, letters, numbers, digits, captions, watermarks, logos, brand names, device brands (the only lettering allowed is "Kooli" on Kooli's belly); real people or celebrity likeness; rankings or scoreboards; blood, injuries, violence, danger, crying children, scary shadows; religious symbols, icons, crosses, religious holidays or holiday decorations; strangers near the child; alcohol; real fire or smoke; Kooli bigger or smaller than 45 cm; a mirrored Kooli badge; Kooli with five fingers.

FORMAT: every image is 16:9 landscape, 1920x1080. A vertical 9:16 version is cut from the centre, so everything important (faces, Kooli, hands, screens) stays inside the central vertical strip, the middle 608 px of the 1920 px width; each prompt says what goes there.

OUTPUT: reply only with the image, no text, no explanations. For a FINAL prompt, keep everything identical to the attached START image except what the prompt changes.
```

---

## 3. Cadrele

Pentru fiecare cadru: lipești **START** (cu referințele de la „Atașează la START”), verifici imaginea, lipești **FINAL**
(atașezi întâi imaginea START), verifici, apoi faci clipul cu **MIȘCARE (video)**. Cadrul **16** are două variante: **A**
(implicită) și **B** (opțională, doar dacă „🎈 Joacă liberă” e publicată în aplicație până la difuzare); au aceeași durată, deci
timpii nu se schimbă. Faci doar una dintre ele (sau amândouă, dacă vrei să ai și varianta B pregătită).

Harta decorurilor (ca personajele să nu sară dintr-o parte în alta):
- **Bucătăria:** Andrei stă la masă cu fața spre cameră; tableta pe suport e la stânga lui (dreapta cadrului), cu ecranul spre
  el; Kooli stă pe masă între caiet și tabletă; fereastra e pe peretele din stânga cadrului; aragazul și Ana, în fundal, dreapta;
  Mihai vine din stânga cadrului și se așază la dreapta lui Andrei (stânga cadrului).
- **Sufrageria:** canapeaua gri cu perne galbene, cu fața spre cameră; Ana în stânga, Mihai în dreapta; lampa de podea în dreapta.
- **Camera lui Andrei:** patul la peretele din spate, capul lui Andrei în dreapta cadrului; noptiera cu veioza și tableta în
  dreapta, lângă pernă; ușa în stânga cadrului.

### CADRUL 01 · 0:00,0 – 0:03,0 (3,0 s) · „Bucătăria, seara”

- **Pe scurt:** Seara, la masa din bucătărie, Andrei stă aplecat peste tema de matematică și bate cu creionul; mama amestecă în oală, de spate.
- **Cine vorbește:** NARATOAREA (din afara cadrului), de la 0:01,4. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „E seară. E tema la matematică. Și un «nu știu» pe care îl cunoaștem cu toții.” (0:01,4 – 0:08,4; continuă în cadrele 02 și 03)
- **Atașează la START:** `ref-andrei.png`, `ref-ana.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-andrei.png`, `ref-ana.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 01 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She is in the soft-focus background on the frame right, at the stove.
- Kooli is NOT in this shot.

ACTION AND POSES: Andrei sits alone behind the table in the centre of the frame, shoulders slightly slumped, head bent 15 degrees towards the open exercise book, a pencil in his right hand, his left hand resting on the edge of the book; eyebrows lowered in the middle, a slight frown of concentration (not sad); lips closed, pressed together and pulled a little to one side. The tablet on its stand at his left (frame right) shows its plain grey back to the camera, screen off. In the background on the right, Ana stands at the stove with her back to the camera, stirring the pot slowly with a wooden spoon in her right hand, shoulders relaxed, head not turning.

CAMERA: Medium-wide shot, 32 mm lens, camera at the seated boy's eye level (about 1.1 m above the floor), 2.8 m from the table, straight-on frontal angle; start position of a slow 20 cm dolly-in. Focus on Andrei, deep enough that the kitchen reads clearly; Ana slightly soft.

LIGHTING: Key: the pendant lamp above the table, 3200K, from above and slightly in front, soft and warm. Fill: weak cool dusk light from the window on the frame-left wall, about 7000K, deep blue. Practical: the small warm light under the cooker hood on Ana in the background. Time: 19:30, evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Andrei sits exactly on the vertical centre line; the grey back of the tablet is just to his right, inside the central 9:16 strip. Ana and the stove are at the right edge of the safe strip or just outside it.

MOOD: Quiet, warm, a little stuck: a normal evening with homework, not dramatic.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, digits on the exercise book or the clock, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 01 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The camera is 20 cm closer. Andrei now rests his left cheek on his left fist, eyes fixed on the exercise book, tapping the top end of his pencil on the page; eyebrows lowered; lips closed, pressed together to one side. Ana in the background is still stirring the pot with her back to the camera.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She is in the soft-focus background on the frame right, at the stove.
- Kooli is NOT in this shot.

ACTION AND POSES: The camera is 20 cm closer. Andrei now rests his left cheek on his left fist, eyes fixed on the exercise book, tapping the top end of his pencil on the page; eyebrows lowered; lips closed, pressed together to one side. Ana in the background is still stirring the pot with her back to the camera.

CAMERA: Same lens and height, 20 cm closer (end of the dolly-in). Focus on Andrei; Ana slightly soft.

LIGHTING: Key: the pendant lamp above the table, 3200K, from above and slightly in front, soft and warm. Fill: weak cool dusk light from the window on the frame-left wall, about 7000K, deep blue. Practical: the small warm light under the cooker hood on Ana in the background. Time: 19:30, evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same: Andrei centred, the tablet just right of him inside the central 9:16 strip.

MOOD: Quiet, warm, a little stuck: a normal evening with homework, not dramatic.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, digits on the exercise book or the clock, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 01 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow, steady dolly-in of 20 cm over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: wide view of the warm kitchen; the boy bends over his exercise book, pencil in his right hand.
- 0.6 s: he taps the top end of the pencil twice on the page (tap, tap); eyebrows lowered.
- 1.4 s: he props his left cheek on his left fist; eyes stay on the book.
- 2.2 s: he taps the pencil twice again.
- 2.6 s: he blinks once.
- The whole time: the mother in the background stirs the pot in slow circles with her back to camera, without turning; soft steam rises from the pot.

TALKING: Nobody talks in this shot. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N1 la 0:01,4 (rel. 1,4 s în cadru) și continuă peste cadrele 02–03, până la 0:08,4.
- 🎵 **Muzică și efecte:** Fără muzică. Ambianța bucătăriei: oala fierbe încet, ceasul face tic-tac. Bătăi de creion la 0:00,6 și 0:02,2.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă. Este și primul cadru al variantei 9:16.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png), Ana (ref-ana.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Pe caiet și pe ceas nu există cifre sau litere (doar desene și liniuțe).
- [ ] Tableta se vede din spate (gri), cu ecranul stins, la stânga lui Andrei (în dreapta cadrului).

---

### CADRUL 02 · 0:03,0 – 0:06,0 (3,0 s) · „Nu știu”

- **Pe scurt:** Prim-plan cu Andrei încurcat: se uită în sus după răspuns, bate cu creionul, își umflă obrajii și dă aerul afară pe nas.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N1. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (continuă N1, 0:01,4 – 0:08,4)
- **Atașează la START:** `ref-andrei.png`, `plate-bucatarie.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-andrei.png`, `plate-bucatarie.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 02 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Close-up from the chest up.
- Kooli is NOT in this shot.

ACTION AND POSES: Andrei, seen from the front from the chest up, looks down at his exercise book (just below the frame); eyebrows knitted in puzzled concentration, inner corners slightly raised (confused, not angry, not sad, not crying); head straight; lips closed; the pencil in his right hand held near his chin; his left hand is not visible. Behind him, blurred: the cream countertop, the plant and the warm lamp.

CAMERA: Close-up (chest up), 65 mm lens, camera 10 cm below his eye line looking very slightly up, 1.4 m from him; locked-off with a barely perceptible handheld breathing; shallow depth of field (f/2), background softly blurred.

LIGHTING: Key: 3200K from the pendant lamp above, slightly from the frame right. Warm bounce light from the white page onto his chin. A thin cool rim light from the window on the hair on the frame-left side. Evening, 19:30.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: His face and the hand with the pencil are in the centre, inside the central 9:16 strip.

MOOD: Puzzled, a familiar homework moment, gently funny, not sad.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, sighing with an open mouth, sad face, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 02 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei's cheeks have just deflated after puffing them up (the air went out through his nose), shoulders slightly dropped, eyes back down on the exercise book, eyebrows still puzzled, mouth firmly closed, pencil in his right hand.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Close-up from the chest up.
- Kooli is NOT in this shot.

ACTION AND POSES: Andrei's cheeks have just deflated after puffing them up (the air went out through his nose), shoulders slightly dropped, eyes back down on the exercise book, eyebrows still puzzled, mouth firmly closed, pencil in his right hand.

CAMERA: Same lens, same position and framing.

LIGHTING: Key: 3200K from the pendant lamp above, slightly from the frame right. Warm bounce light from the white page onto his chin. A thin cool rim light from the window on the hair on the frame-left side. Evening, 19:30.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same: face and pencil hand centred.

MOOD: Puzzled, a familiar homework moment, gently funny, not sad.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, sighing with an open mouth, sad face, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 02 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off close-up with a barely perceptible handheld breathing.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: he looks down at the book, eyebrows knitted.
- 0.6 s: he lifts his eyes and head (about 10 degrees) up to the right, as if searching for the answer in the air.
- 1.0 s, 1.4 s, 1.8 s: he taps the pencil three times, rhythmically.
- 1.9 s: he puffs his cheeks full of air with his mouth firmly closed and holds it for 0.6 s.
- 2.5 s: he lets the air out slowly through his nose (lips never open); his shoulders drop a little; his eyes go back down to the book.

TALKING: Nobody talks in this shot. His lips never open: no sigh through the mouth. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA continuă N1 pe tot cadrul.
- 🎵 **Muzică și efecte:** Bătăi de creion la 0:04,0, 0:04,4 și 0:04,8. Ceasul continuă. Fără muzică.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Obrajii se umflă cu gura ÎNCHISĂ; nu oftează cu gura deschisă.
- [ ] Expresia e de „încurcat”, nu de plâns.

---

### CADRUL 03 · 0:06,0 – 0:09,0 (3,0 s) · „Mama vede; tableta se aprinde”

- **Pe scurt:** Mama se întoarce de la aragaz și îl privește cu drag pe Andrei; din tabletă se revarsă o lumină albastră pe fața lui și el ridică privirea.
- **Cine vorbește:** NARATOAREA (din afara cadrului), până la 0:08,4. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (sfârșitul N1, până la 0:08,4)
- **Atașează la START:** `ref-andrei.png`, `ref-ana.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-andrei.png`, `ref-ana.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 03 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She is in the soft-focus background on the frame right, at the stove.
- Kooli is NOT in this shot.

ACTION AND POSES: Andrei sits at the table with his chin in his left palm, the pencil still in his right hand, eyes on the exercise book, frowning slightly; lips closed. The tablet on its stand at his left (frame right) shows its grey back. In the soft-focus background on the right, Ana is half turned from the stove, a wooden spoon in her hand, looking at her son; lips closed.

CAMERA: Medium shot, 40 mm lens, at Andrei's eye level, camera moved 20 degrees to the left compared with the wide shot (same side of the action line), start of a slow 15 cm lateral track to the right. Focus on Andrei; Ana slightly soft (f/2.8).

LIGHTING: As in the kitchen wide shot: 3200K pendant key from above, weak cool 7000K dusk fill from the frame-left window, warm cooker-hood light on Ana. In the final frame the signature light appears: a soft blue (#7FD3FF) glow from the tablet screen on Andrei's left cheek and chin, like a rim light. Evening, 19:30.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Andrei in the centre with the tablet just to his right; Ana in the background right at the right edge of the central 9:16 strip.

MOOD: Tender: a mother's warm worry, then a little spark of magic.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, angry mother, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 03 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: A soft blue glow (#7FD3FF) spills from the screen side of the tablet onto Andrei's left cheek and chin; he has lifted his eyes to the tablet (frame right), eyebrows raised, mouth closed. In the background Ana has put the spoon down on the counter, her left hand resting on the edge of the counter, head tilted, with a gentle closed-lip smile.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She is in the soft-focus background on the frame right, at the stove.
- Kooli is NOT in this shot.

ACTION AND POSES: A soft blue glow (#7FD3FF) spills from the screen side of the tablet onto Andrei's left cheek and chin; he has lifted his eyes to the tablet (frame right), eyebrows raised, mouth closed. In the background Ana has put the spoon down on the counter, her left hand resting on the edge of the counter, head tilted, with a gentle closed-lip smile.

CAMERA: Same lens and height, 15 cm further to the right (end of the track). Focus on Andrei; Ana slightly soft.

LIGHTING: As in the kitchen wide shot: 3200K pendant key from above, weak cool 7000K dusk fill from the frame-left window, warm cooker-hood light on Ana. In the final frame the signature light appears: a soft blue (#7FD3FF) glow from the tablet screen on Andrei's left cheek and chin, like a rim light. Evening, 19:30.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same; the blue glow on Andrei's face is inside the central strip.

MOOD: Tender: a mother's warm worry, then a little spark of magic.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, angry mother, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 03 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow lateral track of 15 cm to the right over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: the mother half turns from the stove, spoon in hand, and looks at her son.
- 0.8 s: she tilts her head to the left, soft eyes, eyebrows raised in the middle (warm worry); mouth closed.
- 1.6 s: she smiles to herself with closed lips and puts the spoon down on the counter (1.6–2.2 s).
- 2.4 s: a soft blue light spills from the hidden side of the tablet onto the boy's face.
- 2.6 s: the boy lifts his eyes to the tablet, eyebrows rising; mouth closed.

TALKING: Nobody talks in this shot. Kooli is not in this shot yet (only the blue light).

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N1 la 0:08,4 (rel. 2,4 s).
- 🎵 **Muzică și efecte:** Ceasul, oala. La 0:08,4 un „ding” cristalin, foarte scurt (pregătește sclipitul). Fără muzică.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png), Ana (ref-ana.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Lumina albastră vine din partea ecranului (spre Andrei), pe obrazul lui stâng.
- [ ] Ana nu pare supărată: îngrijorare caldă, zâmbet cu buzele lipite.

---

### CADRUL 04 · 0:09,0 – 0:12,0 (3,0 s) · „Kooli sare din tabletă”

- **Pe scurt:** Din tabletă iese un vârtej de scântei; Kooli sare pe masă, se turtește ca o minge și își potrivește ochelarii; Andrei tresare și începe să zâmbească.
- **Cine vorbește:** Nimeni.
- **Replica:** — (fără replică)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 04 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- Kooli is NOT visible yet in this first frame: only the swirl of sparks he will come out of. (Keep his design from kooli.png in mind for the final frame.)

ACTION AND POSES: The tablet on its stand on the table (frame right of centre), its screen turned towards the boy, glows blue; a spiral of blue (#7FD3FF) and yellow (#FFC21A) sparks twists up out of the screen. Behind the table, left of centre, Andrei leans back slightly on his chair, eyes wide, eyebrows raised, hands lifting 5 cm off the table, open; mouth closed. The glass of water stands untouched.

CAMERA: Medium shot, 35 mm lens, camera low, at Kooli's eye level just above the tabletop, from the front-right (same side of the action line); start of a slow 5-degree tilt-up following the jump. Focus on the tablet and the spark swirl; Andrei slightly soft.

LIGHTING: Key 3200K from the pendant lamp above. While the sparks are there, their blue (#7FD3FF) and yellow (#FFC21A) light falls on the table and the boy's face; once Kooli has landed, his soft blue glow stays on Andrei's left cheek and a small highlight sits on his golden glasses.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The tablet and the spark swirl right of centre and Andrei's face left of centre, both inside the central 9:16 strip.

MOOD: Magic arrives: surprise and delight, gentle and safe.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, Kooli talking, screaming, flames burning the table, spilled water.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 04 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The sparks have gone. Kooli stands on the table as described. Andrei, behind the table on the left of centre, smiles with closed lips, cheeks lifted, eyes wide with wonder, a soft blue light from Kooli on his left cheek.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table between the exercise book and the tablet, three-quarters towards the camera, facing the boy, feet slightly apart, adjusting his round golden glasses with his right index finger, left hand on his hip; eyes big and on the boy; small eyebrows raised happily; mouth closed in a wide smile; flame tips flickering gently.

ACTION AND POSES: The sparks have gone. Kooli stands on the table as described. Andrei, behind the table on the left of centre, smiles with closed lips, cheeks lifted, eyes wide with wonder, a soft blue light from Kooli on his left cheek.

CAMERA: Same lens and position, end of the 5-degree tilt-up. Focus on Kooli; Andrei slightly soft but readable.

LIGHTING: Key 3200K from the pendant lamp above. While the sparks are there, their blue (#7FD3FF) and yellow (#FFC21A) light falls on the table and the boy's face; once Kooli has landed, his soft blue glow stays on Andrei's left cheek and a small highlight sits on his golden glasses.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Kooli right of centre and Andrei's face left of centre, both inside the central 9:16 strip.

MOOD: Magic arrives: surprise and delight, gentle and safe.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, Kooli talking, screaming, flames burning the table, spilled water.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 04 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slight tilt-up of 5 degrees following Kooli's jump; otherwise locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the blue light from the tablet grows.
- 0.3 s: a spiral of blue and yellow sparks rises out of the screen (0.6 s).
- 0.9 s: Kooli pops out of the swirl in a small arc and lands on the table between the exercise book and the tablet, facing the boy, three-quarters to camera.
- 1.2 s: on landing he squashes a little like a soft rubber ball and bounces back; his flame tips wobble.
- 1.6 s: the boy leans back on his chair, hands lifting off the table, eyes wide, eyebrows up; mouth closed.
- 2.2 s: Kooli adjusts his glasses with his right index finger, left hand on his hip, and smiles with his mouth closed.
- 2.6 s: the boy starts to smile with closed lips; his cheeks rise.

TALKING: Nobody talks in this shot. Kooli does not speak: his mouth stays closed in a smile.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** Fără replică.
- 🎵 **Muzică și efecte:** 0:09,3 efect „sclipit” (scântei); 0:09,6 pornește muzica (ukulele + xilofon, 96 BPM) la −12 dB; 0:10,2 „boing” moale de cauciuc la aterizare.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă. Vârtejul se poate întări la montaj cu particule în aceleași culori (albastru #7FD3FF, galben #FFC21A).

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Kooli aterizează între caiet și tabletă, nu mai mare decât în celelalte cadre.
- [ ] Paharul cu apă nu se varsă.

---

### CADRUL 05 · 0:12,0 – 0:16,0 (4,0 s) · „Hei, Andrei!”

- **Pe scurt:** Kooli îl salută pe Andrei, arată spre caiet și apoi spre tabletă: „Le avem pe drumul tău!”; Andrei dă din cap și își trage scaunul spre tabletă.
- **Cine vorbește:** KOOLI (în cadru). Buzele care se mișcă: doar Kooli.
- **Replica:** KOOLI: „Hei, Andrei! Adunări grele? Le avem pe drumul tău!” (0:12,3 – 0:15,9)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 05 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table on the right of centre, close to the camera, three-quarters towards the camera, facing the boy; he waves his right gloved hand; his mouth is open mid-word (he is speaking), pink tongue visible; eyebrows happy; flame tips flickering.

ACTION AND POSES: Behind the table, on the left of centre, Andrei sits leaning towards Kooli on his elbows, eyebrows raised with curiosity, smiling with closed lips; a soft blue light from Kooli on his left cheek. The tablet on its stand stands at his left (frame right), grey back to the camera.

CAMERA: Two-shot, 50 mm lens, camera low at Kooli's eye level just above the tabletop, from the front-right; locked-off. Shallow focus (f/2.8) on Kooli; Andrei slightly soft.

LIGHTING: Key 3200K from above-left. Kooli's soft blue glow on Andrei's left cheek. A small warm highlight on Kooli's golden glasses. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Kooli's face, mouth and hands and Andrei's face are both inside the central 9:16 strip.

MOOD: Friendly and encouraging, a buddy offering help.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, boy talking, boy's mouth open.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 05 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei nods with a determined closed-lip smile and has pulled his chair closer to the tablet; eyes on the tablet; lips closed.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli hovers 3 cm above the table after a small hop, half turned, pointing with his right index finger at the tablet screen; closed-mouth smile; eyes on the screen; flame tips flickering.

ACTION AND POSES: Andrei nods with a determined closed-lip smile and has pulled his chair closer to the tablet; eyes on the tablet; lips closed.

CAMERA: Same lens and position; focus has been pulled to Andrei (he is sharp, Kooli slightly soft).

LIGHTING: Key 3200K from above-left. Kooli's soft blue glow on Andrei's left cheek. A small warm highlight on Kooli's golden glasses. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same: Kooli and Andrei's face inside the central strip.

MOOD: Friendly and encouraging, a buddy offering help.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, boy talking, boy's mouth open.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 05 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 4.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off. Focus pull from Kooli to the boy at 3.5 s.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: two-shot, Kooli on the table close to camera, the boy behind the table.
- 0.3 s: Kooli raises his right hand and waves twice and starts talking.
- 1.4 s: Kooli tilts his head to the left, eyebrows up, questioning, and gestures with his left hand towards the boy's exercise book.
- 2.4 s: Kooli half turns, points his right index finger at the tablet screen and does one small hop (3 cm).
- 3.5 s: the boy nods once, determined, closed-lip smile.
- 3.6 s: the boy pulls his chair closer to the tablet.
- 3.9 s: Kooli stops talking; his mouth closes in a smile.

TALKING: Kooli talks from 0.3 s to 3.9 s: his mouth moves clearly with the words in a friendly way, his body sways lightly with the rhythm. Only Kooli's mouth moves.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** KOOLI K1 de la 0:12,3 la 0:15,9 (rel. 0,3 – 3,9 s). Aici faci lip-sync pe gura lui Kooli.
- 🎵 **Muzică și efecte:** Replica lui Kooli (ElevenLabs, vocea lui din aplicație); muzica la −12 dB; scaunul care se trage (lemn pe gresie, moale) la 0:15,6.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: DOAR Kooli o mișcă, și doar cât are replică; toți oamenii au gura închisă și nemișcată.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Kooli arată cu degetul arătător (mănușă cu 4 degete), nu cu 5 degete.
- [ ] Andrei nu deschide gura deloc cât vorbește Kooli.

---

### CADRUL 06 · 0:16,0 – 0:19,5 (3,5 s) · „Drumul lecțiilor”

- **Pe scurt:** Peste umărul lui Andrei: degetul lui derulează drumul lecțiilor pe tabletă; Kooli, din profil, se apleacă curios și arată lecția de acum.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N2. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „În sKOOLplay, copilul are lecțiile din programa școlară, de la clasa pregătitoare la a patra.” (0:16,2 – 0:22,4; continuă în cadrul 07)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie-umar.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie-umar.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 06 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match ref-andrei.png), seen from behind: only his left shoulder in the plain mid-blue hoodie (#3F6FB5, no print), a bit of his messy chestnut-brown hair and his ear, soft-focus in the lower-left foreground, plus his right hand reaching towards the screen. His face is not visible.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table on the LEFT side of the tablet, in profile, facing the screen; closed-mouth smile; hands relaxed; flame tips flickering.

ACTION AND POSES: Over-the-shoulder view from behind the boy's left shoulder: the tablet on its stand on the kitchen table fills the centre of the frame, its screen at about 20 degrees to the camera. The boy's right index finger touches the screen and is about to scroll upwards. In the soft background: the edge of the table, a corner of the exercise book, the pencil case and the open shelves on the cream side wall.

CAMERA: Over-the-shoulder shot, 50 mm lens, from behind the boy's left shoulder (shoulder and ear soft in the lower-left foreground), screen at 20 degrees in the centre; start of a slow 10 cm push-in. Focus on the screen and Kooli.

LIGHTING: Soft neutral-white glow from the screen on the boy's hand (the real app screen is added later). Kooli lit from the screen side. 3200K warm pendant light from above. No strong reflections on the screen. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The tablet screen and the boy's finger in the centre of the central 9:16 strip; Kooli at the left edge of the strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Curious, inviting: a path of lessons to explore.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections on the screen, boy's face visible.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 06 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The camera is 10 cm closer. The boy's finger has stopped and hovers just above the screen.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match ref-andrei.png), seen from behind: only his left shoulder in the plain mid-blue hoodie (#3F6FB5, no print), a bit of his messy chestnut-brown hair and his ear, soft-focus in the lower-left foreground, plus his right hand reaching towards the screen. His face is not visible.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli leans towards the screen and points at one spot on it with his left index finger; curious raised eyebrows; closed-mouth smile.

ACTION AND POSES: The camera is 10 cm closer. The boy's finger has stopped and hovers just above the screen.

CAMERA: Same lens, 10 cm closer (end of the push-in). Focus on the screen and Kooli.

LIGHTING: Soft neutral-white glow from the screen on the boy's hand (the real app screen is added later). Kooli lit from the screen side. 3200K warm pendant light from above. No strong reflections on the screen. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Screen, finger and Kooli's pointing hand inside the central strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Curious, inviting: a path of lessons to explore.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections on the screen, boy's face visible.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 06 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow push-in of 10 cm over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.2 s: the boy's right index finger touches the green screen and scrolls upwards (0.2–1.4 s).
- 1.4 s: the finger stops; Kooli, in profile, leans towards the screen with his hands behind his back, curious.
- 2.4 s: Kooli points at one spot on the screen with his left index finger.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed in a smile.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N2 la 0:16,2 (rel. 0,2 s) și continuă în cadrul 07.
- 🎵 **Muzică și efecte:** Clic moale de ecran la 0:16,2 și „fâșâit” ușor de derulare; muzica.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA A (drumul lecțiilor la Matematică, derulat până la „Adunarea până la 1000, cu trecere peste ordin”; înregistrare de 3 s). Textul T1, 0:16,4 – 0:19,3: „Lecțiile din programa școlară · clasa pregătitoare – clasa a IV-a” (treimea de jos, centrat, pe 2 rânduri).

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Kooli e în STÂNGA tabletei în acest cadru (în cadrul 14 va fi în dreapta).
- [ ] Fața lui Andrei nu se vede.

---

### CADRUL 07 · 0:19,5 – 0:22,5 (3,0 s) · „Andrei alege lecția”

- **Pe scurt:** Kooli îi face semn „hai!”; Andrei își suflecă mâneca, glumeț, ca un sportiv, și atinge lecția; Kooli sare de bucurie.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N2 până la 0:22,4. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (continuă N2, până la 0:22,4)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 07 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table beside the tablet, turned towards the boy, both gloved hands gesturing "come on" towards the tablet; closed-mouth smile; happy eyebrows.

ACTION AND POSES: Andrei, centre-left, leans towards the tablet with his elbows on the table, eyebrows raised, lips closed. The tablet on its stand, seen from behind (grey back), stands at his left (frame right).

CAMERA: Two-shot from the front-right, 40 mm lens, at Andrei's eye level; locked-off. Andrei centre-left, Kooli centre-right. Both in focus.

LIGHTING: Key 3200K from above-left. Soft bluish screen light on Andrei's face. Kooli's soft blue glow on his left cheek. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Andrei's face and Kooli both inside the central 9:16 strip, with the edge of the tablet.

MOOD: Playful determination: let's do this.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 07 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei, with his right hoodie sleeve pushed up to the elbow, touches the tablet screen (hidden from us) with his right index finger; determined, eyebrows raised, lips closed.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli hops a few centimetres in the air with both fists clenched in joy; closed-mouth smile.

ACTION AND POSES: Andrei, with his right hoodie sleeve pushed up to the elbow, touches the tablet screen (hidden from us) with his right index finger; determined, eyebrows raised, lips closed.

CAMERA: Same lens, position and framing.

LIGHTING: Key 3200K from above-left. Soft bluish screen light on Andrei's face. Kooli's soft blue glow on his left cheek. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

MOOD: Playful determination: let's do this.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 07 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.5 s: Kooli gestures "come on" with both hands towards the tablet.
- 1.1 s: the boy playfully pushes up his right sleeve with his left hand, like an athlete (1.1–1.7 s); eyebrows raised, determined; lips closed.
- 1.9 s: he taps the tablet screen with his right index finger; at the same moment Kooli hops with both fists clenched in joy.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed in a smile.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N2 la 0:22,4 (rel. 2,9 s).
- 🎵 **Muzică și efecte:** Clic moale de ecran la 0:21,4; „boing” mic la saltul lui Kooli; muzica.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură pe atingere.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Mâneca suflecată e cea DREAPTĂ (o suflecă cu mâna stângă).

---

### CADRUL 08 · 0:22,5 – 0:26,0 (3,5 s) · „Lecția animată”

- **Pe scurt:** Ecranul tabletei în prim-plan; în spatele lui, Andrei urmărește lecția cu bărbia în palme și se îndreaptă încet, începând să înțeleagă; Kooli dă din cap.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N3. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „Le vede animate, Kooli îi citește întrebările, iar nivelul se potrivește singur: nici prea ușor, nici prea greu.” (0:22,6 – 0:30,0; continuă în cadrele 09 și 10)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 08 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Slightly soft-focus, further from the camera than the tablet.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands next to the tablet, seen three-quarters from behind, facing the screen, hands behind his back; his mouth is not visible (closed); flame tips flickering.

ACTION AND POSES: The camera is beside the tablet, on the boy's side of it: the tablet screen in the foreground at a steep 25-degree angle, and beyond it, upper left in the frame, Andrei's face lit by the screen glow. He rests his chin in both palms, elbows on the table, watching the screen; lips closed. The exercise book blurred behind.

CAMERA: Close shot, 50 mm lens, camera beside the tablet 30 cm above the tabletop, angled so we see both the screen (at 25 degrees) and the boy's face beyond it; start of a slow 10 cm push-in. Focus on the screen (f/4), Andrei slightly soft.

LIGHTING: Soft screen glow on Andrei's face; 3200K pendant light from above; the cool blue window far in the background. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The screen and Andrei's lit face on the central diagonal, both inside the central 9:16 strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Absorbed, the moment understanding begins.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, cartoon or picture on the screen.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 08 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The camera is 10 cm closer. Andrei has sat up straight, hands off his chin, eyes slightly wider with dawning understanding, eyebrows rising; lips closed.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Slightly soft-focus, further from the camera than the tablet.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli, still seen three-quarters from behind, nods towards the screen; hands behind his back; mouth not visible (closed).

ACTION AND POSES: The camera is 10 cm closer. Andrei has sat up straight, hands off his chin, eyes slightly wider with dawning understanding, eyebrows rising; lips closed.

CAMERA: Same lens, 10 cm closer. Focus on the screen, Andrei slightly soft.

LIGHTING: Soft screen glow on Andrei's face; 3200K pendant light from above; the cool blue window far in the background. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Absorbed, the moment understanding begins.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, cartoon or picture on the screen.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 08 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow push-in of 10 cm over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.1 s: the boy watches the screen, chin in his palms, elbows on the table.
- 1.3 s: he slowly straightens his back and takes his hands from under his chin; his eyes widen a little; eyebrows rise slowly.
- 2.5 s: Kooli, seen from behind, nods twice as if following the lesson.

TALKING: Nobody talks in this shot. Kooli's mouth is not visible and stays closed.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N3 la 0:22,6 (rel. 0,1 s) și continuă în cadrele 09–10.
- 🎵 **Muzică și efecte:** Naratoarea; muzica la −12 dB. Sunetul lecției din aplicație NU se aude.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA B (imagine statică din lecția animată „Adunarea până la 1000, cu trecere peste ordin”, capitolul „Descoperim”: bilele și pachetele; Cifo cu gura închisă sau în afara capturii). Fără text de montaj.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Ecranul se vede în unghi (25°) și Andrei se vede dincolo de el; dacă nu se poate, prioritate are ecranul.

---

### CADRUL 09 · 0:26,0 – 0:29,5 (3,5 s) · „Numărăm pe degete, împreună”

- **Pe scurt:** Andrei numără pe degete fără să miște buzele; Kooli îl imită în oglindă; lui Andrei i se luminează fața: a găsit răspunsul.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N3. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (continuă N3)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 09 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table beside the boy and holds up his left gloved hand (four digits: three fingers and a thumb), mirroring him; eyes on the boy; eyebrows raised; closed-mouth smile.

ACTION AND POSES: Andrei, centre-left, holds up his left hand in front of him with the fingers spread, head tilted slightly towards the hand, eyes on his fingers, concentrating, counting silently; lips firmly closed and still. Soft blue light on his fingers and face.

CAMERA: Closer two-shot from the front, 50 mm lens, at Andrei's eye level; locked-off. Andrei centre-left with his raised hand in the centre, Kooli centre-right.

LIGHTING: Key 3200K from above. Screen light and Kooli's soft blue glow on Andrei's face and fingers. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The boy's raised hand, his face and Kooli in the centre of the central 9:16 strip.

MOOD: Thinking together, then the joyful "aha!".

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, counting with the mouth, six fingers.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 09 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei's face lights up with understanding: eyebrows raised, eyes wide, a small closed-lip smile, looking towards the tablet (frame right); his left hand lowered a little.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli has both gloved hands on his cheeks in delight; mouth closed in a smile; eyebrows up.

ACTION AND POSES: Andrei's face lights up with understanding: eyebrows raised, eyes wide, a small closed-lip smile, looking towards the tablet (frame right); his left hand lowered a little.

CAMERA: Same lens, position and framing.

LIGHTING: Key 3200K from above. Screen light and Kooli's soft blue glow on Andrei's face and fingers. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

MOOD: Thinking together, then the joyful "aha!".

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, counting with the mouth, six fingers.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 09 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.4 s, 0.8 s, 1.2 s: the boy folds his fingers one by one while looking at them; Kooli mirrors him in the same rhythm.
- 1.6 s: the boy stops and looks towards the tablet (frame right), eyes up to the right, thinking; lips closed.
- 2.4 s: his face lights up: eyebrows up, eyes wide, a small closed-lip smile (he found the answer).
- 3.0 s: Kooli puts both hands on his cheeks, delighted, mouth closed.

TALKING: Nobody talks in this shot. No silent counting with the lips: the boy's lips stay sealed. Kooli's mouth stays closed.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA continuă N3 pe tot cadrul.
- 🎵 **Muzică și efecte:** Câte un „tic” de xilofon foarte moale pe fiecare deget (0:26,4; 0:26,8; 0:27,2), în tonalitatea muzicii; muzica.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Mâna lui Andrei are 5 degete, mănușa lui Kooli are 4 (trei + degetul mare).
- [ ] Buzele lui Andrei nu „numără”.

---

### CADRUL 10 · 0:29,5 – 0:31,5 (2,0 s) · „Atinge răspunsul: clopoțelul”

- **Pe scurt:** Macro pe ecran: degetul lui Andrei ezită, apoi atinge răspunsul; clopoțel și un cerc de scântei aurii-albastre.
- **Cine vorbește:** NARATOAREA (din afara cadrului), sfârșitul N3, până la 0:30,0. Nicio față în cadru.
- **Replica:** NARATOAREA (sfârșitul N3, până la 0:30,0)
- **Atașează la START:** `ref-andrei.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-andrei.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 10 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- Of ANDREI (8-year-old boy, see ref-andrei.png) only his right hand is visible: a small child's hand coming out of the cuff of his plain mid-blue hoodie (#3F6FB5, no print). His face is not in the frame.
- Kooli is NOT in this shot.

ACTION AND POSES: Macro view of the tablet screen almost frontal (15 degrees), filling most of the frame, with the thin light-grey bezel at the edges and a hint of the warm wooden table. The boy's right index finger, with the hoodie cuff, enters from the lower left and hovers just above the screen.

CAMERA: Macro close-up, 85 mm macro lens, camera 40 cm from the screen, screen at 15 degrees; locked-off, ready for a 3 cm micro push-in on the touch.

LIGHTING: Soft neutral-white screen glow on the finger; warm 3200K evening light at the edges. In the final frame a short golden glint from the sparkles.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The screen centre and the fingertip in the central 9:16 strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: The decisive tap: small, precise, rewarding.

MOUTH RULE: No faces in the frame; nobody is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections, deformed hand, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 10 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The finger touches the screen firmly; a small ring of golden (#FFC21A) and blue (#7FD3FF) sparkles bursts from the fingertip.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- Of ANDREI (8-year-old boy, see ref-andrei.png) only his right hand is visible: a small child's hand coming out of the cuff of his plain mid-blue hoodie (#3F6FB5, no print). His face is not in the frame.
- Kooli is NOT in this shot.

ACTION AND POSES: The finger touches the screen firmly; a small ring of golden (#FFC21A) and blue (#7FD3FF) sparkles bursts from the fingertip.

CAMERA: Same lens, 3 cm closer.

LIGHTING: Soft neutral-white screen glow on the finger; warm 3200K evening light at the edges. In the final frame a short golden glint from the sparkles.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The touch point and the sparkle ring in the centre of the strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: The decisive tap: small, precise, rewarding.

MOUTH RULE: No faces in the frame; nobody is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections, deformed hand, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 10 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 2.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off macro with a 3 cm micro push-in on the touch.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the finger enters from the lower left.
- 0.5 s: it hesitates for a moment above the screen.
- 0.6 s: it taps the screen firmly.
- 0.8 s: a small ring of golden and blue sparkles bursts from the touch point and fades.
- 1.3 s: the finger lifts off.

TALKING: No faces, nobody talks. Kooli is not in this shot.

MOUTHS: No human faces in this shot; nobody talks. All humans keep their mouths closed the whole time.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N3 la 0:30,0 (rel. 0,5 s).
- 🎵 **Muzică și efecte:** Clic moale la 0:30,1; CLOPOȚEL de răspuns corect la 0:30,3; „ta-da” de xilofon în muzică la 0:30,4.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA C (întrebarea de după lecție, cu varianta corectă aleasă, verde). Cercul de scântei aurii-albastre se întărește la montaj la 0:30,3. Fără text.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Degetul e normal (nu deformat), cu manșeta hanoracului albastru.

---

### CADRUL 11 · 0:31,5 – 0:34,5 (3,0 s) · „Bravo, Andrei!”

- **Pe scurt:** Kooli plutește de bucurie: „Bravo, Andrei! Ai prins-o!”; Andrei strânge pumnul ca un sportiv, cu un zâmbet larg nemișcat (se vede dintele lipsă), apoi se lasă pe spate mândru.
- **Cine vorbește:** KOOLI (în cadru). Buzele care se mișcă: doar Kooli.
- **Replica:** KOOLI: „Bravo, Andrei! Ai prins-o!” (0:31,8 – 0:33,6)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 11 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli floats 3 cm above the table with both arms raised in celebration; his mouth is open mid-word (he is speaking), pink tongue visible; eyes big and happy; his flame tips lifted a little and glowing a little brighter (still not real fire).

ACTION AND POSES: Behind the table, Andrei has straightened on his chair and pumps his right fist downward in silent triumph, like an athlete; a big frozen toothy grin showing his one missing front tooth; eyes squinting with joy; eyebrows up.

CAMERA: Two-shot from the front, 40 mm lens, at Andrei's eye level; start of a small 3-degree tilt-up following Kooli's float; otherwise locked-off.

LIGHTING: Key 3200K from above. Kooli's glow 20% brighter while he speaks (joy), warm highlights in Andrei's eyes. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Kooli (floating) and Andrei's face in the central 9:16 strip.

MOOD: Celebration: pride and joy.

MOUTH RULE: Only Kooli's mouth moves. Andrei's wide toothy grin is frozen and still: his lips and jaw never move, he makes no syllables. All humans keep their mouths still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, moving lips on humans, jaw movement on humans, shouting with an open mouth, whispering, yawning, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, boy shouting, open-mouth scream.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 11 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei leans back proudly with his arms crossed, chin up, the same frozen toothy grin, eyes squinting with joy.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table again, closed-mouth smile, arms down, flame back to normal brightness.

ACTION AND POSES: Andrei leans back proudly with his arms crossed, chin up, the same frozen toothy grin, eyes squinting with joy.

CAMERA: Same lens and position, tilt back to level.

LIGHTING: Key 3200K from above. Kooli's glow 20% brighter while he speaks (joy), warm highlights in Andrei's eyes. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

MOOD: Celebration: pride and joy.

MOUTH RULE: Only Kooli's mouth moves. Andrei's wide toothy grin is frozen and still: his lips and jaw never move, he makes no syllables. All humans keep their mouths still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, moving lips on humans, jaw movement on humans, shouting with an open mouth, whispering, yawning, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, boy shouting, open-mouth scream.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 11 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Small 3-degree tilt-up while Kooli floats, then back; otherwise locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli rises 3 cm off the table with both arms up; the boy straightens on his chair.
- 0.3 s: Kooli starts talking; his flame lifts a little and glows brighter.
- 0.9 s: the boy silently pumps his right fist downward; his big toothy grin is frozen.
- 1.1 s: Kooli points both index fingers at the boy while still talking.
- 2.1 s: Kooli stops talking and lands softly on the table, closed-mouth smile.
- 2.5 s: the boy leans back proudly and crosses his arms; his grin stays frozen.

TALKING: Kooli talks from 0.3 s to 2.1 s: his mouth moves clearly and happily with the words. Only Kooli's mouth moves. The boy's toothy grin is frozen: his lips and jaw never move.

MOUTHS: All humans keep their mouths still the whole time. Andrei's toothy grin is frozen: no lip or jaw movement, no syllables. Nobody except Kooli ever talks.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** KOOLI K2 de la 0:31,8 la 0:33,6 (rel. 0,3 – 2,1 s). Lip-sync doar pe Kooli.
- 🎵 **Muzică și efecte:** Replica lui Kooli; un mic „vâjâit” jucăuș la plutire; muzica crește 2 dB după replică. Andrei nu scoate niciun sunet.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: DOAR Kooli o mișcă, și doar cât are replică; toți oamenii au gura închisă și nemișcată.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Zâmbetul lui Andrei cu dinții (dintele lipsă) e NEMIȘCAT, fără silabe.
- [ ] Flacăra lui Kooli strălucește mai tare, dar nu devine foc adevărat.

---

### CADRUL 12 · 0:34,5 – 0:37,5 (3,0 s) · „Tema din caiet”

- **Pe scurt:** De sus: Andrei își scrie repede și sigur tema în caiet; Kooli se sprijină de marginea caietului și dă din cap aprobator.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N4. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „Iar tema din caiet? O termină singur. Și e mândru de el.” (0:34,6 – 0:39,6; continuă în cadrul 13)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 12 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Seen from above, bent over the page: only the lower half of his face (closed lips, chin) is visible.
- Kooli is NOT in the frame yet in this first image (he enters from the frame right later).

ACTION AND POSES: High-angle view of the light wooden table: the open exercise book with simple apple drawings, small squares and grey pencil lines (no readable digits, no letters), the pencil case and an eraser. Andrei's left hand pulls the book towards him; his right hand writes quickly and confidently with the pencil; his head is bent over the page, the lower half of his face partly visible at the top of the frame, lips closed.

CAMERA: High-angle shot looking down at 60 degrees, 35 mm lens, camera 80 cm above the table; start of a slow 10 cm track towards the book.

LIGHTING: Warm 3200K pendant light from above on the page. In the final frame Kooli's soft blue glow on the corner of the page. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The exercise book and the writing hand in the centre of the central 9:16 strip.

MOOD: Focused confidence: he does it himself.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, readable digits or letters on the page.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 12 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei's pencil lifts from the paper after a firm final dot; lips closed, relaxed concentration.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Seen from above, bent over the page: only the lower half of his face (closed lips, chin) is visible.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli leans on the edge of the exercise book with both gloved hands and peeks over it, nodding approvingly; happy eyebrows; closed-mouth smile.

ACTION AND POSES: Andrei's pencil lifts from the paper after a firm final dot; lips closed, relaxed concentration.

CAMERA: Same lens and angle, 10 cm closer to the book.

LIGHTING: Warm 3200K pendant light from above on the page. In the final frame Kooli's soft blue glow on the corner of the page. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The book, the hand and Kooli peeking over the edge inside the central strip.

MOOD: Focused confidence: he does it himself.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, readable digits or letters on the page.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 12 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow 10 cm track towards the book over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the boy pulls the book closer with his left hand.
- 0.3 s: his right hand writes quickly and confidently (0.3–2.1 s).
- 1.1 s: Kooli enters from the frame right, leans on the edge of the book with both hands and nods twice.
- 2.1 s: the boy presses a firm dot and lifts the pencil from the paper.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed in a smile.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N4 la 0:34,6 (rel. 0,1 s) și continuă în cadrul 13.
- 🎵 **Muzică și efecte:** Creion pe hârtie, repede și sigur (0:34,8 – 0:37,4); punctul apăsat la 0:36,6; muzica.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Pe pagină nu se poate citi nicio cifră sau literă.
- [ ] Din unghiul de sus, insigna lui Kooli rămâne pe pieptul lui stâng.

---

### CADRUL 13 · 0:37,5 – 0:40,0 (2,5 s) · „Mândru; mama zâmbește”

- **Pe scurt:** Andrei ridică mândru caietul; Kooli bate din palme; mama se întoarce de la aragaz și își pune mâna pe inimă.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N4 până la 0:39,6. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (continuă N4, până la 0:39,6)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `ref-ana.png`, `plate-bucatarie.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `ref-ana.png`, `plate-bucatarie.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 13 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She is in the soft-focus background on the frame right, at the stove.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table beside Andrei (between the boy and the tablet), clapping his gloved hands; eyes on the boy; closed-mouth smile.

ACTION AND POSES: Andrei, in the centre, proudly holds up his open exercise book with both hands, the page towards the camera (blurred drawings, no readable digits or letters), chin up, a proud closed-lip smile. In the background on the right, Ana stands at the stove, half turned away.

CAMERA: Medium shot from the front, 40 mm lens, at Andrei's eye level; locked-off. Focus on Andrei; Ana soft.

LIGHTING: Key 3200K from above. Warm cooker-hood light on Ana's face. Kooli's soft blue glow on the exercise book. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Andrei with the raised book in the centre; Ana in the background at the right edge of the central 9:16 strip.

MOOD: Pride and tenderness.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, readable text on the page.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 13 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The focus is now on the background: Ana has turned from the stove, her right hand on her heart, her left hand still holding the wooden spoon, head slightly tilted, eyebrows raised in the middle, a warm closed-lip smile, touched, eyes shining (no tears). Andrei still holds up the book with a proud closed-lip smile, his eyes now on his mother (frame right).

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She is in the soft-focus background on the frame right, at the stove.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands beside Andrei smiling with his mouth closed, hands together after clapping.

ACTION AND POSES: The focus is now on the background: Ana has turned from the stove, her right hand on her heart, her left hand still holding the wooden spoon, head slightly tilted, eyebrows raised in the middle, a warm closed-lip smile, touched, eyes shining (no tears). Andrei still holds up the book with a proud closed-lip smile, his eyes now on his mother (frame right).

CAMERA: Same lens and position; focus pulled to Ana (Andrei and Kooli now slightly soft).

LIGHTING: Key 3200K from above. Warm cooker-hood light on Ana's face. Kooli's soft blue glow on the exercise book. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same; Ana's face at the right edge of the strip, sharp.

MOOD: Pride and tenderness.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, readable text on the page.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 13 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 2.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off. Rack focus from the boy to the mother starting at 0.9 s, focus stays on her until the end.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the boy holds up his exercise book with both hands, proud.
- 0.5 s, 0.8 s, 1.1 s: Kooli claps three times.
- 0.7 s: in the background the mother turns from the stove and sees the book.
- 0.9 s: focus starts moving to the mother.
- 1.1 s: she puts her right hand on her heart, head tilted, warm closed-lip smile; the boy's eyes go to her.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N4 la 0:39,6 (rel. 2,1 s).
- 🎵 **Muzică și efecte:** Trei bătăi moi din palme (mănuși de cauciuc) la 0:38,0, 0:38,3, 0:38,6; muzica.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png), Ana (ref-ana.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Ana e emoționată fără lacrimi, cu gura închisă.
- [ ] Pagina ridicată nu are text lizibil.

---

### CADRUL 14 · 0:40,0 – 0:43,0 (3,0 s) · „Jocurile clasei: Cu Kooli”

- **Pe scurt:** Peste umărul lui Andrei: alege jocul Șotron și „Cu Kooli”; Kooli se freacă la mâini și se arată pe el: „eu!”.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N5. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „După lecții vine joaca: jocurile de la clasă, acum și acasă, cu întrebări pe măsura lui.” (0:40,1 – 0:47,0; continuă în cadrul 15)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie-umar.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie-umar.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 14 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match ref-andrei.png), seen from behind: only his left shoulder in the plain mid-blue hoodie (#3F6FB5, no print), a bit of his messy chestnut-brown hair and his ear, soft-focus in the lower-left foreground, plus his right hand reaching towards the screen. His face is not visible.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table on the RIGHT side of the tablet, in profile facing the screen, rubbing his gloved hands together eagerly; eyebrows up; closed-mouth smile.

ACTION AND POSES: Over-the-shoulder view from behind the boy's left shoulder (as in the lesson-path shot): the tablet on its stand on the kitchen table in the centre, screen at 20 degrees. The boy's right index finger approaches the screen. Soft background: the cream side wall with open light-wood shelves.

CAMERA: Over-the-shoulder shot, 50 mm lens, from behind the boy's left shoulder (shoulder soft in the lower-left foreground), screen at 20 degrees in the centre; locked-off.

LIGHTING: Soft neutral-white screen glow on the hand; Kooli lit from the screen side; 3200K pendant light from above; no strong reflections. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Screen and finger in the centre of the central 9:16 strip; Kooli at its right edge.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Eager, playful anticipation.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections on the screen, boy's face visible.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 14 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The boy's right index finger touches the screen for the second time.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match ref-andrei.png), seen from behind: only his left shoulder in the plain mid-blue hoodie (#3F6FB5, no print), a bit of his messy chestnut-brown hair and his ear, soft-focus in the lower-left foreground, plus his right hand reaching towards the screen. His face is not visible.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli points his thumb at his own chest ("me!") in the middle of a small hop; closed-mouth smile.

ACTION AND POSES: The boy's right index finger touches the screen for the second time.

CAMERA: Same lens, position and framing.

LIGHTING: Soft neutral-white screen glow on the hand; Kooli lit from the screen side; 3200K pendant light from above; no strong reflections. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Eager, playful anticipation.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections on the screen, boy's face visible.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 14 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0–1.8 s: Kooli rubs his hands together eagerly.
- 0.8 s: the boy's finger taps the screen (chooses the game).
- 2.0 s: the finger taps again (chooses who to play with); Kooli points his thumb at his own chest.
- 2.2 s: Kooli hops once.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed in a smile.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N5 la 0:40,1 (rel. 0,1 s) și continuă în cadrul 15.
- 🎵 **Muzică și efecte:** Clicuri moi la 0:40,8 și 0:42,0; „boing” mic la 0:42,2; muzica.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA D (înregistrare fără sunet: „Jocurile clasei” → „Șotron” → „Cu cine joci?” → „Cu Kooli”). Textul T2, 0:40,2 – 0:42,8: „Jocurile clasei, acum și acasă” (treimea de jos, centrat).

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Kooli e în DREAPTA tabletei aici (în cadrul 06 era în stânga).

---

### CADRUL 15 · 0:43,0 – 0:47,0 (4,0 s) · „Șotron cu Kooli”

- **Pe scurt:** Pe masă, Kooli sare un șotron din pătrățele de lumină la fiecare răspuns al lui Andrei, se clatină comic și face o plecăciune; Andrei râde fără sunet.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N5 până la 0:47,0. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (continuă N5, până la 0:47,0)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 15 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. In the soft background, centre.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: In the foreground on the table, Kooli hops on one foot onto the first of three glowing squares of blue (#7FD3FF) and yellow (#FFC21A) light laid out like a hopscotch (no numbers); arms out for balance; closed-mouth smile; flame tips bouncing.

ACTION AND POSES: In the soft background, centre, Andrei sits behind the table and taps the tablet on its stand (seen from behind) with his right index finger; eyes on the screen; lips closed. The exercise book is closed and set aside.

CAMERA: Very low shot, 28 mm lens, camera 10 cm above the tabletop, from the front; Kooli in medium shot in the centre foreground, Andrei soft in the background centre (f/2.8); start of small pans (plus or minus 5 degrees) following the hops.

LIGHTING: Key 3200K from above. The glowing squares light Kooli's feet from below in blue and yellow. Soft blue light on Andrei's face. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Kooli and Andrei's face in the centre of the central 9:16 strip.

MOOD: Playful, funny, light-hearted.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, numbers on the squares, laughing with an open mouth, Kooli falling off the table.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 15 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: In the background Andrei laughs silently: shoulders raised, eyes squeezed into happy crescents, a wide smile with closed lips.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. In the soft background, centre.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli makes a small bow after landing; the light squares are fading; closed-mouth smile.

ACTION AND POSES: In the background Andrei laughs silently: shoulders raised, eyes squeezed into happy crescents, a wide smile with closed lips.

CAMERA: Same lens and height, pan back to centre.

LIGHTING: Key 3200K from above. The glowing squares light Kooli's feet from below in blue and yellow. Soft blue light on Andrei's face. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

MOOD: Playful, funny, light-hearted.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, numbers on the squares, laughing with an open mouth, Kooli falling off the table.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 15 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 4.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Small pans of about 5 degrees following Kooli's hops, ending centred.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: three squares of blue and yellow light switch on under Kooli's feet.
- 0.4 s: the boy taps the tablet (answer); Kooli hops on one foot onto the first square.
- 1.2 s: the boy taps again; Kooli jumps with both feet apart onto the second and third squares.
- 2.0 s: Kooli turns mid-jump, arms out for balance, and wobbles comically.
- 2.6 s: the boy laughs silently: shoulders up, eyes squeezed, mouth closed.
- 3.2 s: Kooli regains his balance and makes a small bow; the squares fade.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed. The boy laughs without sound and with his mouth closed.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N5 la 0:47,0 (la tăietură).
- 🎵 **Muzică și efecte:** Pași moi de cauciuc la fiecare salt (0:43,4; 0:44,2; 0:45,0); un „hop” de xilofon la plecăciune; muzica. Fără râsete audio.
- ✂️ **Pe ecran / montaj:** Pătrățelele de lumină se pot întări la montaj; fără text.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Pătrățelele nu au cifre.
- [ ] Când Kooli se întoarce în salt, insigna rămâne pe pieptul lui stâng (nu se oglindește).

---

### CADRUL 16 A · 0:47,0 – 0:50,5 (3,5 s) · „VARIANTA A (implicită): Și mai sunt: șah, muzeu, Kooli Fulger”

- **Pe scurt:** Prim-plan pe tabletă: degetul lui Andrei glisează de trei ori; la montaj apar Școala de șah, Muzeul meu și Kooli Fulger.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N7A. Nicio față în cadru.
- **Replica:** NARATOAREA: „Plus șah, muzeu, benzi desenate cu Kooli Fulger.” (0:47,2 – 0:50,4)
- **Atașează la START:** `ref-andrei.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-andrei.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 16 A of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- Of ANDREI (8-year-old boy, see ref-andrei.png) only his right hand is visible: a small child's hand coming out of the cuff of his plain mid-blue hoodie (#3F6FB5, no print). His face is not in the frame.
- Kooli is NOT in this shot.

ACTION AND POSES: Close-up of the generic light-grey tablet on its stand on the light wooden kitchen table, screen at 15 degrees, filling the centre of the frame. The boy's right index finger, with the hoodie cuff, swipes across the screen to the left.

CAMERA: Close-up, 65 mm lens, camera 50 cm from the screen, screen at 15 degrees; start of a slow 5 cm lateral track in the direction of the swipe.

LIGHTING: Soft neutral-white screen glow on the hand; warm 3200K light on the edge of the table. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The screen and the finger in the centre of the central 9:16 strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Light and quick: even more to discover.

MOUTH RULE: No faces in the frame; nobody is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 16 A of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: After the third swipe, the finger lifts from the screen.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- Of ANDREI (8-year-old boy, see ref-andrei.png) only his right hand is visible: a small child's hand coming out of the cuff of his plain mid-blue hoodie (#3F6FB5, no print). His face is not in the frame.
- Kooli is NOT in this shot.

ACTION AND POSES: After the third swipe, the finger lifts from the screen.

CAMERA: Same lens, 5 cm further along the track.

LIGHTING: Soft neutral-white screen glow on the hand; warm 3200K light on the edge of the table. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Light and quick: even more to discover.

MOUTH RULE: No faces in the frame; nobody is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 16 A of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow 5 cm lateral track in the direction of the swipe.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: first swipe to the left.
- 1.2 s: second swipe to the left.
- 2.3 s: third swipe to the left; then the finger lifts.

TALKING: No faces, nobody talks. Kooli is not in this shot (he appears only drawn, inside the app screenshots added later).

MOUTHS: No human faces in this shot; nobody talks. All humans keep their mouths closed the whole time.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA N7A de la 0:47,2 la 0:50,4 (rel. 0,2 – 3,4 s).
- 🎵 **Muzică și efecte:** „Fâș” moale la fiecare glisare; muzica.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURILE E1 (0:47,2, „♟️ Școala de șah”, Poni la tablă), E2 (0:48,2, „🏛️ Muzeul meu”, exponat cu dinozaur), E3 (0:49,3, „⚡ Kooli Fulger”, o pagină de bandă desenată), statice. Textul T3A, 0:47,3 – 0:50,3: „Școala de șah · Muzeul meu · Kooli Fulger” (treimea de jos, centrat).

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Ecranul rămâne verde uniform la toate cele trei glisări.

---

### CADRUL 16 B · 0:47,0 – 0:50,5 (3,5 s) · „VARIANTA B — OPȚIONAL (doar dacă «🎈 Joacă liberă» e publicată până la difuzare): Joacă liberă, cât hotărâți voi”

- **Pe scurt:** Peste umărul mamei: ea pornește „Joacă liberă” pe telefon; în fundal, Andrei ridică brațele de bucurie și Kooli face o piruetă. Înlocuiește varianta A cu exact aceeași durată.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N7B. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „Iar după lecții, joacă liberă, cât hotărâți voi.” (0:47,2 – 0:50,4)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-ana.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-ana.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 16 B of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, wavy chestnut-brown shoulder-length hair, loose sage-green knit sweater (#9CAF88). She stands by the counter; we see only her right shoulder, her wavy hair, her chin (lips closed) and her hands, from behind and slightly to the side.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Blurred in the background, sitting at the kitchen table.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli is blurred in the background, standing on the table next to the tablet, closed-mouth smile.

ACTION AND POSES: Over-the-shoulder view from behind Ana's right shoulder: she holds a generic phone with a sage-green case in her left hand, its screen at 20 degrees in the centre of the frame; her right thumb touches the screen. In the blurred background: Andrei at the kitchen table next to Kooli and the tablet on its stand, closed-lip smile.

CAMERA: Over-the-shoulder shot, 65 mm lens, from behind Ana's right shoulder, phone at 20 degrees in the centre; locked-off; shallow depth of field (f/2): background blurred but recognisable.

LIGHTING: Warm 3200K kitchen light. Soft neutral-white screen glow on Ana's thumb. Kooli's soft blue glow in the background. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The phone in Ana's hand in the centre of the central 9:16 strip, with Andrei blurred behind it.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Parents decide, the child rejoices.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 16 B of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Ana's thumb rests on the screen. In the blurred background Andrei raises both arms in joy with a wide closed-lip smile, eyes squinting, while Kooli spins.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, wavy chestnut-brown shoulder-length hair, loose sage-green knit sweater (#9CAF88). She stands by the counter; we see only her right shoulder, her wavy hair, her chin (lips closed) and her hands, from behind and slightly to the side.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. Blurred in the background, sitting at the kitchen table.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli, blurred in the background, spins in a little pirouette on the table; closed-mouth smile.

ACTION AND POSES: Ana's thumb rests on the screen. In the blurred background Andrei raises both arms in joy with a wide closed-lip smile, eyes squinting, while Kooli spins.

CAMERA: Same lens, position and framing.

LIGHTING: Warm 3200K kitchen light. Soft neutral-white screen glow on Ana's thumb. Kooli's soft blue glow in the background. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same; Andrei's raised arms inside the strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Parents decide, the child rejoices.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 16 B of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.2 s: the mother's right thumb taps the toggle on the green screen.
- 1.4 s: she taps a second time (chooses how long).
- 2.2 s: in the blurred background the boy raises both arms in joy with a closed-lip smile; Kooli does a little pirouette.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA N7B de la 0:47,2 la 0:50,4 (rel. 0,2 – 3,4 s). Se înregistrează doar dacă folosești varianta B.
- 🎵 **Muzică și efecte:** Clicuri moi la 0:47,2 și 0:48,4; un „ta-da” mic de xilofon la 0:49,2; muzica.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA E-B (zona părintelui, „🎈 Joacă liberă” pornită pentru Andrei, cu timpul ales; numele exact se ia din aplicația publicată). Textul T3B, 0:47,3 – 0:50,3: „Joacă liberă, cât alegeți voi” (treimea de jos, centrat).

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Ana (ref-ana.png), Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Folosește varianta B DOAR dacă „🎈 Joacă liberă” există în aplicație la difuzare; altfel, varianta A.
- [ ] Telefonul Anei are husă verde-salvie, fără marcă.

---

### CADRUL 17 · 0:50,5 – 0:53,5 (3,0 s) · „Tata te provoacă”

- **Pe scurt:** Tata se așază lângă Andrei și ridică telefonul, a provocare; Kooli sare între ei: „Duel! Andrei contra tata!”; Andrei își suflecă mânecile.
- **Cine vorbește:** KOOLI (în cadru). Buzele care se mișcă: doar Kooli.
- **Replica:** KOOLI: „Duel! Andrei contra tata!” (0:51,3 – 0:53,1)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 17 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table in the middle between them, closer to the camera, centre-right; his mouth is open mid-word (he is speaking); he points with his left hand at the boy; eyebrows happy.

ACTION AND POSES: Mihai, on the frame left, sits down on the chair next to Andrei (at the boy's right, frame left), holding up a generic black phone towards his son with a playful, challenging look, eyebrows raised, a mischievous closed-lip grin. Andrei, in the centre, turns his head towards his father; lips closed.

CAMERA: Medium shot from the front, 35 mm lens, at the seated people's eye level; locked-off. Mihai left, Andrei centre, Kooli centre-right on the table, nearer the camera.

LIGHTING: Key 3200K from above. Kooli's soft blue glow on both faces: on the cheek of each that is turned towards Kooli. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Andrei in the centre and Kooli centre-right inside the central 9:16 strip; Mihai's hand with the phone in it and his face at its left edge.

MOOD: Playful family rivalry, all smiles.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, father talking, boy talking.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 17 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei narrows his eyes playfully at his dad ("challenge accepted") and pushes up both hoodie sleeves, lips pressed together, eyebrows lowered in mock battle concentration. Mihai grins with closed lips, phone still raised.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli points with his right hand at the father; closed-mouth smile; flame tips lifted a little higher.

ACTION AND POSES: Andrei narrows his eyes playfully at his dad ("challenge accepted") and pushes up both hoodie sleeves, lips pressed together, eyebrows lowered in mock battle concentration. Mihai grins with closed lips, phone still raised.

CAMERA: Same lens, position and framing.

LIGHTING: Key 3200K from above. Kooli's soft blue glow on both faces: on the cheek of each that is turned towards Kooli. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

MOOD: Playful family rivalry, all smiles.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, father talking, boy talking.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 17 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0–0.5 s: the father enters from the frame left and sits down next to the boy, phone in his right hand.
- 0.5 s: he raises the phone towards the boy and lifts his eyebrows twice (0.5 s and 0.8 s), playfully challenging; the boy turns his head to him.
- 0.8 s: Kooli hops into the middle of the table between them and starts talking, pointing his left hand at the boy.
- 1.7 s: still talking, Kooli points his right hand at the father; his flame lifts a little.
- 1.9 s: the boy narrows his eyes at his dad and pushes up both sleeves (1.9–2.9 s).
- 2.6 s: Kooli stops talking; closed-mouth smile.

TALKING: Kooli talks from 0.8 s to 2.6 s: his mouth moves clearly with the words. Only Kooli's mouth moves. The father and the boy never open their mouths.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** KOOLI K3 de la 0:51,3 la 0:53,1 (rel. 0,8 – 2,6 s). Lip-sync doar pe Kooli.
- 🎵 **Muzică și efecte:** Scaunul tras (0:50,6); replica lui Kooli; în muzică, o bătaie de tobă jucăușă la „Duel!” (0:51,3).
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Mihai (ref-mihai.png), Andrei (ref-andrei.png).
- [ ] Gura: DOAR Kooli o mișcă, și doar cât are replică; toți oamenii au gura închisă și nemișcată.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Mihai nu spune „duel”: gura lui rămâne închisă.
- [ ] Mihai se așază în STÂNGA cadrului (la dreapta lui Andrei).

---

### CADRUL 18 · 0:53,5 – 0:56,5 (3,0 s) · „Duelul”

- **Pe scurt:** Duelul: tata pe telefon, Andrei pe tabletă, Kooli arbitru în mijloc, cu capul stânga-dreapta ca la tenis.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N6. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „Îl puteți provoca la duel, fiecare pe telefonul lui. Aceleași întrebări, același râs.” (0:53,6 – 0:59,2; continuă în cadrul 19)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 18 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table in the centre like a referee, hands behind his back, head turned towards the father (frame left); closed-mouth smile.

ACTION AND POSES: Symmetrical composition. On the left, Mihai taps a generic black phone held in both hands, thumbs moving fast, eyes on the phone, eyebrows in a playful frown, lips pressed together. On the right, Andrei taps the tablet on its stand with his right index finger, eyes on the screen, concentrating, lips pressed together (no tongue out). Both screens face them, not the camera.

CAMERA: Wider symmetrical front shot, 32 mm lens, camera 20 cm above the tabletop; locked-off. Mihai left, Kooli centre, Andrei right; all three in frame.

LIGHTING: Key 3200K from above. Screen light on their faces: bluish on Andrei, cool white on Mihai. Kooli's soft blue glow in the centre. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Kooli in the centre with both players' hands on their devices to his left and right, inside the central 9:16 strip. Leave the top third clean for an on-screen text.

MOOD: Fun competition, focused and playful.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, tongue out, visible screens with UI.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 18 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Mihai leans closer to his phone with a playful frown, lips pressed; Andrei taps fast, lips pressed.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli, hands behind his back, has turned his head towards the father again (frame left); closed-mouth smile.

ACTION AND POSES: Mihai leans closer to his phone with a playful frown, lips pressed; Andrei taps fast, lips pressed.

CAMERA: Same lens, position and framing.

LIGHTING: Key 3200K from above. Screen light on their faces: bluish on Andrei, cool white on Mihai. Kooli's soft blue glow in the centre. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Same.

MOOD: Fun competition, focused and playful.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed (Kooli's mouth too, in a closed smile).

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, tongue out, visible screens with UI.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 18 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.1 s: both tap their screens quickly, concentrating.
- 0.7 s: Kooli looks at the father (head to the frame left).
- 1.3 s: Kooli turns his head to the boy (frame right).
- 1.9 s: the father leans closer to his phone with a playful frown; the boy taps twice, fast.
- 2.5 s: Kooli turns his head back to the father, like a tennis umpire.

TALKING: Nobody talks in this shot. Kooli's mouth stays closed.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N6 la 0:53,6 (rel. 0,1 s) și continuă în cadrul 19.
- 🎵 **Muzică și efecte:** Clicuri moi, rapide, alternate (Mihai, Andrei); muzica mai plină, cu tobă ușoară.
- ✂️ **Pe ecran / montaj:** Fără captură (ecranele nu se văd). Textul T4, 0:53,7 – 0:56,3: „Duel în familie, fiecare pe telefonul lui” (treimea de SUS, centrat).

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Mihai (ref-mihai.png), Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Tableta lui Andrei rămâne pe suport (continuitate).
- [ ] Andrei nu scoate limba.

---

### CADRUL 19 · 0:56,5 – 0:59,5 (3,0 s) · „Același râs”

- **Pe scurt:** Andrei câștigă și ridică brațele; tata „pierde” teatral, cu mâna pe piept, apoi îl ciufulește; amândoi râd fără sunet; Kooli îi arată tatei degetul mare.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N6 până la 0:59,2. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (continuă N6, până la 0:59,2)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-bucatarie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 19 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands on the table between them; closed-mouth smile; eyes on the boy.

ACTION AND POSES: Same symmetrical composition. Andrei, on the right, throws both arms up in victory, a big frozen toothy grin showing his missing front tooth, eyes squinting, eyebrows up. Mihai, on the left, leans back against his chair with his right hand on his chest in theatrical mock defeat, head tilted back, laughing silently with his mouth closed in a wide smile, eyes squinting.

CAMERA: Symmetrical front shot, 32 mm lens, camera 20 cm above the tabletop; start of a slow 10 cm push-in. Mihai left, Kooli centre, Andrei right.

LIGHTING: Key 3200K from above. Screen light on their faces, Kooli's soft blue glow in the centre. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: Andrei's raised arms, Kooli and Mihai's hand on his chest inside the central 9:16 strip.

MOOD: Shared laughter, warm father-son moment.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed or frozen in a still smile. Andrei's toothy grin is frozen: his lips and jaw never move.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, moving lips on humans, jaw movement on humans, shouting with an open mouth, whispering, yawning, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, laughing with an open mouth.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 19 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The camera is 10 cm closer. Mihai leans in and ruffles Andrei's hair with his left hand; Andrei has lowered his arms; both laugh silently with shaking shoulders: Mihai's mouth closed in a wide smile, Andrei's toothy grin frozen.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a cosy, warm Romanian family kitchen on a weekday evening, about 19:30 (match the attached kitchen plate). Layout, identical in every kitchen shot: a light honey-wood rectangular table in the middle ground with light wooden chairs; Andrei's chair is behind the table, so he faces the camera in front shots. On the table: an open school exercise book in front of him (simple pencil drawings of apples, small squares and grey lines, absolutely no digits and no letters), a blue pencil case, an eraser, a glass of water, and a generic light-grey tablet with no brand and no logo on a small stand, placed at the boy's left (frame right in front shots), its screen turned towards him, so from the front we only see its plain grey back. Frame-left wall: a window with deep-blue dusk outside and a small potted plant on the sill. Background, frame right: a cream countertop, a white stove with a gently simmering pot (soft steam), a jar of wooden spoons, a cooker hood with a small warm light. On the back wall a round wall clock with only tick marks, no digits. A pendant lamp with a warm fabric shade hangs above the table. Warm cream walls, light terracotta floor tiles. The side wall at the boy's left, seen only when the camera looks past his shoulder towards the tablet: warm cream wall with open light-wood shelves holding plain jars and a small plant. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli gives the father a consoling thumbs-up; closed-mouth smile.

ACTION AND POSES: The camera is 10 cm closer. Mihai leans in and ruffles Andrei's hair with his left hand; Andrei has lowered his arms; both laugh silently with shaking shoulders: Mihai's mouth closed in a wide smile, Andrei's toothy grin frozen.

CAMERA: Same lens, 10 cm closer (end of the push-in).

LIGHTING: Key 3200K from above. Screen light on their faces, Kooli's soft blue glow in the centre. Evening.

COLOUR GRADE: warm amber evening grade, gentle contrast, lifted soft shadows, creamy highlights; the dusk in the window is deep teal-blue; Kooli's royal blue and golden yellow are the strongest accents; no neon, no aggressive red.

COMPOSITION: The ruffling hand, both faces and Kooli inside the central strip.

MOOD: Shared laughter, warm father-son moment.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed or frozen in a still smile. Andrei's toothy grin is frozen: his lips and jaw never move.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, moving lips on humans, jaw movement on humans, shouting with an open mouth, whispering, yawning, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, laughing with an open mouth.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 19 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow 10 cm push-in over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the boy raises his arms in victory, frozen toothy grin.
- 0.5 s: the father leans back, right hand on his chest, head back, as if "hit"; eyes squinting with silent laughter; mouth closed.
- 1.1 s: Kooli spins on the spot.
- 1.4 s: Kooli gives the father a thumbs-up.
- 1.7 s: the father leans in and ruffles the boy's hair with his left hand; the boy lowers his arms; both shoulders shake with silent laughter.

TALKING: Nobody talks in this shot. The boy's toothy grin is frozen (no lip or jaw movement); the father laughs with his mouth closed. Kooli's mouth stays closed.

MOUTHS: All humans keep their mouths still the whole time. Andrei's toothy grin is frozen: no lip or jaw movement, no syllables. Nobody except Kooli ever talks.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N6 la 0:59,2 (rel. 2,7 s).
- 🎵 **Muzică și efecte:** Un „ta-da” scurt în muzică la 0:56,5; un „boing” la piruetă. Fără râsete audio.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Mihai (ref-mihai.png), Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Mihai îl ciufulește cu mâna STÂNGĂ.
- [ ] Râsul e fără sunet și fără gura deschisă (la Andrei zâmbet cu dinții, nemișcat).

---

### CADRUL 20 · 0:59,5 – 1:02,5 (3,0 s) · „Zona părintelui”

- **Pe scurt:** Mai târziu, pe canapea: Ana introduce PIN-ul pe telefon; Mihai se apleacă curios; ea înclină telefonul spre el.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N8. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „În zona părintelui, vedeți pe hartă ce știe bine și ce mai are de exersat.” (0:59,7 – 1:06,2; continuă în cadrul 21)
- **Atașează la START:** `ref-ana.png`, `ref-mihai.png`, `plate-sufragerie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-ana.png`, `ref-mihai.png`, `plate-sufragerie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 20 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans.
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- Kooli is NOT in this shot.

ACTION AND POSES: On the frame left of the sofa, Ana sits with her legs tucked under her, holding a generic phone with a sage-green case in her left hand (screen facing her, not visible to us), tapping it with her right thumb; relaxed; lips closed. On the frame right, Mihai sits relaxed with a small closed-lip smile. Two plain mugs of tea on the low table.

CAMERA: Medium shot from the front, 40 mm lens, at the seated eye level (about 1.0 m); start of a slow 15 cm dolly-in. Both in focus.

LIGHTING: Key: the floor lamp on the frame right, 3200K, warm. Fill: the small table lamp on the frame left, warm. A cool, soft screen glow on their faces. Time: about 20:00, the same evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: Ana and Mihai close together with the phone between them, inside the central 9:16 strip.

MOOD: Calm, relaxed, parents in control.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, visible phone UI, TV, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 20 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The camera is 15 cm closer. Mihai leans towards Ana with his right elbow on the back of the sofa; Ana tilts the phone towards him; both look at the screen with calm interest; lips closed.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans.
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers.
- Kooli is NOT in this shot.

ACTION AND POSES: The camera is 15 cm closer. Mihai leans towards Ana with his right elbow on the back of the sofa; Ana tilts the phone towards him; both look at the screen with calm interest; lips closed.

CAMERA: Same lens and height, 15 cm closer.

LIGHTING: Key: the floor lamp on the frame right, 3200K, warm. Fill: the small table lamp on the frame left, warm. A cool, soft screen glow on their faces. Time: about 20:00, the same evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: Same.

MOOD: Calm, relaxed, parents in control.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, visible phone UI, TV, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 20 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow 15 cm dolly-in over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.2 s: the mother taps her phone four times with her right thumb (0.2–1.1 s), entering her PIN.
- 1.3 s: the father leans towards her, right elbow on the back of the sofa, curious.
- 2.1 s: she tilts the phone towards him; both look at the screen.

TALKING: Nobody talks in this shot. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N8 la 0:59,7 (rel. 0,2 s) și continuă în cadrul 21.
- 🎵 **Muzică și efecte:** Patru clicuri foarte moi de PIN (0:59,7 – 1:00,6); muzica mai rară: doar ukulele și pian.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Ana (ref-ana.png), Mihai (ref-mihai.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Ana în STÂNGA, Mihai în DREAPTA canapelei; lampa de podea în dreapta.
- [ ] Ecranul telefonului nu se vede din acest unghi.

---

### CADRUL 21 · 1:02,5 – 1:06,5 (4,0 s) · „🧭 Harta mea”

- **Pe scurt:** Din spatele canapelei, între capetele lor: Ana derulează harta lui Andrei pe telefon și arată o zonă; Mihai dă din cap.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N8 până la 1:06,2. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA (continuă N8, până la 1:06,2)
- **Atașează la START:** `ref-ana.png`, `ref-mihai.png`, `plate-sufragerie-spate.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-ana.png`, `ref-mihai.png`, `plate-sufragerie-spate.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 21 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): 34, wavy chestnut-brown shoulder-length hair, loose sage-green knit sweater (#9CAF88). Seen from behind and in soft-focus profile on the frame LEFT: cheek, nose and closed lips visible.
- MIHAI (match the attached ref-mihai.png): 37, short black hair, short neat black beard, blue plaid flannel shirt with rolled-up sleeves. Seen from behind and in soft-focus profile on the frame RIGHT, leaning in; lips closed.
- Kooli is NOT in this shot.

ACTION AND POSES: View from behind the light grey sofa, between the heads of the couple: in the centre, a generic phone with a sage-green case held in Ana's left hand, its screen at 20 degrees; her right index finger is about to scroll down. Ana's soft profile on the frame left, Mihai's soft profile on the frame right. In the soft background: the warm living room, the floor lamp glowing in the background right, a yellow cushion on the sofa back.

CAMERA: Shot from behind the sofa at the couple's shoulder height, between their heads, 50 mm lens; start of a slow 8 cm push-in towards the phone. Phone sharp, both profiles soft (f/2.8).

LIGHTING: Soft neutral-white screen glow on Ana's fingers; the warm 3200K floor lamp from the right on Mihai's hair; no reflections on the screen. Evening, about 20:00.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: The phone screen and Ana's finger in the centre of the central 9:16 strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Clear overview, quiet reassurance.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections on the screen, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 21 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The camera is 8 cm closer to the phone. Ana's finger points at one spot on the screen; Mihai nods, lips closed.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): 34, wavy chestnut-brown shoulder-length hair, loose sage-green knit sweater (#9CAF88). Seen from behind and in soft-focus profile on the frame LEFT: cheek, nose and closed lips visible.
- MIHAI (match the attached ref-mihai.png): 37, short black hair, short neat black beard, blue plaid flannel shirt with rolled-up sleeves. Seen from behind and in soft-focus profile on the frame RIGHT, leaning in; lips closed.
- Kooli is NOT in this shot.

ACTION AND POSES: The camera is 8 cm closer to the phone. Ana's finger points at one spot on the screen; Mihai nods, lips closed.

CAMERA: Same lens, 8 cm closer to the phone.

LIGHTING: Soft neutral-white screen glow on Ana's fingers; the warm 3200K floor lamp from the right on Mihai's hair; no reflections on the screen. Evening, about 20:00.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: Same.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Clear overview, quiet reassurance.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections on the screen, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 21 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 4.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow 8 cm push-in towards the phone over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.3 s: the mother's right index finger scrolls down the green screen (0.3–1.5 s).
- 1.5 s: the finger stops and points at one spot.
- 2.3 s and 2.9 s: the father nods slowly twice; lips closed.

TALKING: Nobody talks in this shot. Both profiles keep their lips closed. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N8 la 1:06,2 (rel. 3,7 s).
- 🎵 **Muzică și efecte:** „Fâșâit” moale de derulare (1:02,8); clic moale (1:04,0); muzica.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA F („🧭 Harta mea” a lui Andrei la Matematică: 🟢 Știe bine, 🟡 Mai exersează, 🔵 Învață acum, ⚪ Încă nu a ajuns; cel puțin o unitate galbenă). Fără text de montaj.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Ana (ref-ana.png), Mihai (ref-mihai.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Ana în stânga, Mihai în dreapta, ca în script (vezi nota de la final despre axă).

---

### CADRUL 22 · 1:06,5 – 1:10,0 (3,5 s) · „🎯 Exersează asta”

- **Pe scurt:** Ana apasă „🎯 Exersează asta”; o scânteie albastră zboară spre bucătărie; părinții își zâmbesc și ciocnesc, jucăuș, cana de ceai cu telefonul.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N9. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „O atingere, și lecția îi apare pe ecran.” (1:06,6 – 1:09,9)
- **Atașează la START:** `ref-ana.png`, `ref-mihai.png`, `plate-sufragerie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-ana.png`, `ref-mihai.png`, `plate-sufragerie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 22 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. Soft-focus behind the phone, on the frame left.
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. Soft-focus behind the phone, on the frame right.
- Kooli is NOT in this shot.

ACTION AND POSES: Close shot from slightly below: the generic phone with the sage-green case in Ana's hand in the foreground centre, its screen at 20 degrees, her right thumb touching it. Behind it, soft-focus, the faces of Ana (left) and Mihai (right) on the grey sofa, lips closed, looking at the screen.

CAMERA: Close shot from the front, slightly below, 65 mm lens; phone in the foreground centre, faces above it; locked-off. Focus on the phone screen.

LIGHTING: Warm 3200K floor lamp; soft screen glow on their chins. Evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: The thumb on the screen in the centre, the faces above it, inside the central 9:16 strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Satisfied, a small shared win.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, alcohol, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 22 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Focus is on the faces: Ana has turned to Mihai and they share a satisfied closed-lip smile; Mihai raises a plain cream mug (no print) like a small toast and Ana playfully taps the phone against it.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. Soft-focus behind the phone, on the frame left.
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. Soft-focus behind the phone, on the frame right.
- Kooli is NOT in this shot.

ACTION AND POSES: Focus is on the faces: Ana has turned to Mihai and they share a satisfied closed-lip smile; Mihai raises a plain cream mug (no print) like a small toast and Ana playfully taps the phone against it.

CAMERA: Same lens and position; focus pulled to the faces.

LIGHTING: Warm 3200K floor lamp; soft screen glow on their chins. Evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: Both faces, the mug and the phone inside the central strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Satisfied, a small shared win.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, alcohol, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 22 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off. Rack focus from the phone to the faces starting at 1.3 s.

ACTION, beat by beat (seconds from the start of the clip):
- 0.1 s: the mother's thumb taps the green screen.
- 0.7 s: a tiny blue sparkle flies off the corner of the phone towards the frame left (towards the kitchen).
- 1.3 s: focus moves to the faces; she turns to her husband; they share a closed-lip smile.
- 2.3 s: he raises his mug like a little toast and she taps her phone against it playfully.

TALKING: Nobody talks in this shot. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA N9 de la 1:06,6 la 1:09,9 (rel. 0,1 – 3,4 s).
- 🎵 **Muzică și efecte:** Clic moale (1:06,6); un „zâng” mic de clopoțel când zboară scânteia (1:07,2); un „cling” foarte moale la ciocnire (1:08,8).
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA G (în „🧭 Harta mea”, după „🎯 Exersează asta”: mesajul „🎯 Trimis lui Andrei”). Scânteia albastră se adaugă/întărește la montaj. Fără text.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Ana (ref-ana.png), Mihai (ref-mihai.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Cana e simplă, crem, fără scris; e ceai, nu alcool.

---

### CADRUL 23 · 1:10,0 – 1:14,5 (4,5 s) · „Raportul zilei de la învățătoare”

- **Pe scurt:** Mihai citește în gând raportul zilei de la învățătoare pe telefonul lui, dă din cap mulțumit și apasă „✓ Am citit”; Ana se uită și ea.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N10. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „Dacă și școala lui folosește sKOOLplay, primiți și raportul zilei.” (1:10,2 – 1:14,2)
- **Atașează la START:** `ref-mihai.png`, `ref-ana.png`, `plate-sufragerie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-mihai.png`, `ref-ana.png`, `plate-sufragerie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 23 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. Seen over his left shoulder, his face three-quarters on the frame right.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. Soft-focus in the background, her head near his shoulder.
- Kooli is NOT in this shot.

ACTION AND POSES: Over-the-shoulder view from behind Mihai's left shoulder on the grey sofa: he holds a generic black phone in his right hand, its screen at 20 degrees, centre-left of the frame; his face, three-quarters, on the centre-right, reading silently with lips closed, neutral expression. Behind him, soft-focus, Ana leans her head near his shoulder and looks at the screen; lips closed.

CAMERA: Over-the-shoulder shot, 50 mm lens, from behind Mihai's left shoulder; locked-off. Phone centre-left, his face centre-right. Focus on the screen.

LIGHTING: Soft screen glow on Mihai's face; the warm 3200K floor lamp from the right on his cheek; warm, soft background. Evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: The phone and Mihai's face both inside the central 9:16 strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Reassured: a parent informed by the teacher.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reading aloud, moving lips, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 23 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Focus is on Mihai's face: eyebrows slightly raised in satisfaction, a gentle closed-lip smile, his thumb on the screen.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. Seen over his left shoulder, his face three-quarters on the frame right.
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. Soft-focus in the background, her head near his shoulder.
- Kooli is NOT in this shot.

ACTION AND POSES: Focus is on Mihai's face: eyebrows slightly raised in satisfaction, a gentle closed-lip smile, his thumb on the screen.

CAMERA: Same lens and position; focus pulled to his face.

LIGHTING: Soft screen glow on Mihai's face; the warm 3200K floor lamp from the right on his cheek; warm, soft background. Evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: Same.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Reassured: a parent informed by the teacher.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reading aloud, moving lips, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 23 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 4.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off. Rack focus from the phone to the man's face at 2.6 s.

ACTION, beat by beat (seconds from the start of the clip):
- 0.2 s: he taps the green screen with his thumb.
- 1.0 s: he scrolls slowly up with his thumb; his eyes read from left to right; his lips do not move.
- 2.6 s: he stops; eyebrows rise slightly, satisfied; he nods once; focus moves to his face.
- 3.4 s: he taps the screen once more and smiles with closed lips.

TALKING: Nobody talks in this shot. He reads silently: his lips never move. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA N10 de la 1:10,2 la 1:14,2 (rel. 0,2 – 4,2 s).
- 🎵 **Muzică și efecte:** Clicuri moi la 1:10,2 și 1:13,4; „fâșâit” de derulare (1:11,0); muzica.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA H (zona părintelui → Andrei → „🏫 Școala” → „📝 Raportul zilei de la învățător”, butonul „✓ Am citit”; fără nume de alți copii; nicio mențiune despre AI pe ecran). Textul T5, 1:10,3 – 1:14,3: „Raportul zilei de la învățătoare · când școala folosește sKOOLplay” (treimea de jos, centrat, pe 2 rânduri).

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Mihai (ref-mihai.png), Ana (ref-ana.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Mihai citește în gând: buzele NU se mișcă.
- [ ] Telefonul lui Mihai e negru, fără marcă.

---

### CADRUL 24 · 1:14,5 – 1:19,0 (4,5 s) · „Timpul pe zi și ora de culcare”

- **Pe scurt:** Pe telefonul Anei: alege timpul pe zi, ora de culcare și ora de dimineață, apoi lasă telefonul mulțumită. Trecere spre noapte.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N11. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „Voi alegeți timpul pe zi și ora de culcare.” (1:14,7 – 1:18,6)
- **Atașează la START:** `ref-ana.png`, `plate-sufragerie.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-ana.png`, `plate-sufragerie.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 24 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): 34, wavy chestnut-brown hair, loose sage-green knit sweater (#9CAF88), blue jeans. Only her hands, her knees in jeans and, soft at the top edge of the frame, her chin and closed lips are visible.
- Kooli is NOT in this shot.

ACTION AND POSES: Close top-down view, slightly from the right, of the generic phone with the sage-green case held in Ana's left hand above her knees (blue jeans) and a yellow cushion; its screen at 20 degrees; her right index finger touches it. At the top edge, soft-focus, her chin and closed lips with a small smile.

CAMERA: Close top-down shot, slightly from the right, 65 mm lens, camera 40 cm from the phone; locked-off. Phone in the centre.

LIGHTING: Warm 3200K floor-lamp light; soft screen glow on her fingers; no reflections. Evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: The phone and finger in the centre of the central 9:16 strip; leave the top third clean for an on-screen text.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: In control, calm, settled.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 24 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Her finger lifts after the third tap and the phone is lowered slightly; at the top edge her chin and closed lips with a small content smile.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: a warm Romanian living room, the same evening, about 20:00 (match the attached living-room plate). Layout: a light grey three-seat sofa (#CFCFCB) facing the camera, with yellow cushions (#F2C94C); a round soft rug in front of it; a low light-wood coffee table with two plain cream mugs of tea (no print); a floor lamp with a warm fabric shade at the frame-right end of the sofa; a small table lamp on a side table at the frame-left end; green potted plants; warm cream walls with two plain abstract frames (no people, no text); no TV visible. The wall the sofa faces, seen only from behind the sofa: a low light-wood sideboard with a plant and books with blank spines. No text anywhere, no brands, no religious items, no holiday decorations.

IN FRAME:
- ANA (match the attached ref-ana.png): 34, wavy chestnut-brown hair, loose sage-green knit sweater (#9CAF88), blue jeans. Only her hands, her knees in jeans and, soft at the top edge of the frame, her chin and closed lips are visible.
- Kooli is NOT in this shot.

ACTION AND POSES: Her finger lifts after the third tap and the phone is lowered slightly; at the top edge her chin and closed lips with a small content smile.

CAMERA: Same lens, position and framing.

LIGHTING: Warm 3200K floor-lamp light; soft screen glow on her fingers; no reflections. Evening.

COLOUR GRADE: warm, calm evening grade, honey and cream tones, soft contrast, lifted shadows; sage green, grey and yellow cushions as gentle accents; no neon, no aggressive red.

COMPOSITION: Same.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: In control, calm, settled.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, reflections, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 24 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 4.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.2 s: her finger taps an option on the green screen.
- 1.3 s: she scrolls down.
- 2.3 s: she taps a second option.
- 3.1 s: she taps a third option.
- 3.3 s: she lowers the phone slightly, content.

TALKING: Nobody talks in this shot. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA N11 de la 1:14,7 la 1:18,6 (rel. 0,2 – 4,1 s).
- 🎵 **Muzică și efecte:** Clicuri moi la 1:14,7, 1:16,8 și 1:17,6; „fâșâit” de derulare (1:15,8); la 1:18,0 muzica începe să devină cântec de leagăn (cutie muzicală).
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA I („⚙️ Setări pentru Andrei”: „⏱️ Timpul pe zi” → „30 minute pe zi”; derulat la „🌙 Ora de culcare” → „de la 20:30”; „Se redeschide dimineața la” → „07:00”). Textul T6, 1:14,8 – 1:18,8: „Timpul pe zi și ora de culcare: le alegeți voi” (treimea de SUS, centrat). La 1:18,6 – 1:19,0, tranziție „dip-to-night” (0,4 s): lumina caldă se stinge într-un albastru de noapte.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Ana (ref-ana.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Ecranul verde, fără reflexii; textul de sus are loc liber.

---

### CADRUL 25 · 1:19,0 – 1:22,0 (3,0 s) · „Ora de culcare”

- **Pe scurt:** Camera lui Andrei, noaptea: mama îl învelește, îl mângâie pe păr și iese; tableta de pe noptieră se aprinde albastru-închis.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N12. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „La ora de culcare, aplicația se oprește. Rămâne povestea de noapte bună.” (1:19,1 – 1:24,3; continuă în cadrul 26)
- **Atașează la START:** `ref-andrei.png`, `ref-ana.png`, `plate-dormitor.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-andrei.png`, `ref-ana.png`, `plate-dormitor.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 25 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. He lies in bed in his blue hoodie (it shows at his shoulders above the blanket).
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans.
- Kooli is NOT in this shot.

ACTION AND POSES: Andrei lies on his back in bed, head on the pillow on the frame right, the blue hoodie showing at his shoulders above the starry blanket, hands on top of the blanket, eyes on his mother, eyelids a little heavy, a sleepy closed-lip smile (not yawning). Ana sits on the edge of the bed on the frame left, tucking the blanket up to his chest, a gentle closed-lip smile. The tablet on the nightstand is dark.

CAMERA: Medium shot, 35 mm lens, at bed height (about 60 cm), from the foot of the bed, slightly from the left; locked-off.

LIGHTING: Night. Key: the small bedside lamp on the nightstand, 2700K, warm and small, from the frame right. Faint cool moonlight, 7500K, from the window behind. The star-shaped night-light glowing warm on the shelf. In the final frame the soft blue glow of the tablet on Andrei's right cheek.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Andrei's head on the pillow, Ana's hand on the blanket and the tablet on the nightstand inside the central 9:16 strip.

MOOD: Tender bedtime calm.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, kissing, pyjamas (he wears the blue hoodie), scary shadows, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 25 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Ana has stood up and is leaving the frame on the left, glancing back over her shoulder with a last closed-lip smile. The tablet on the nightstand glows soft dark blue (no readable content), its light on Andrei's right cheek; he looks at it with heavy eyelids and a closed-lip smile.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. He lies in bed in his blue hoodie (it shows at his shoulders above the blanket).
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans.
- Kooli is NOT in this shot.

ACTION AND POSES: Ana has stood up and is leaving the frame on the left, glancing back over her shoulder with a last closed-lip smile. The tablet on the nightstand glows soft dark blue (no readable content), its light on Andrei's right cheek; he looks at it with heavy eyelids and a closed-lip smile.

CAMERA: Same lens, position and framing.

LIGHTING: Night. Key: the small bedside lamp on the nightstand, 2700K, warm and small, from the frame right. Faint cool moonlight, 7500K, from the window behind. The star-shaped night-light glowing warm on the shelf. In the final frame the soft blue glow of the tablet on Andrei's right cheek.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Andrei's face and the glowing tablet inside the central strip; Ana exiting at its left edge.

MOOD: Tender bedtime calm.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, kissing, pyjamas (he wears the blue hoodie), scary shadows, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 25 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0–0.8 s: the mother tucks the blanket up to his chest.
- 0.8 s: she strokes his hair once, from the forehead back, with her right hand.
- 1.6 s: the tablet on the nightstand lights up softly in dark blue; the boy turns his eyes towards it.
- 2.2 s: the mother stands up slowly and leaves the frame on the left with a last smile over her shoulder.

TALKING: Nobody talks in this shot. No kissing, no yawning, no singing. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA începe N12 la 1:19,1 (rel. 0,1 s) și continuă în cadrul 26.
- 🎵 **Muzică și efecte:** Cântecul de leagăn (cutie muzicală + pian, 85 BPM, −12 dB); foșnetul păturii (1:19,0).
- ✂️ **Pe ecran / montaj:** Intrare din tranziția „dip-to-night” (cadrul 24). Fără text.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png), Ana (ref-ana.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Andrei poartă tot hanoracul albastru (costumul nu se schimbă).
- [ ] Ana nu îl sărută, nu cântă; gura închisă.

---

### CADRUL 26 · 1:22,0 – 1:24,5 (2,5 s) · „Noapte bună, Andrei! 🌙”

- **Pe scurt:** Prim-plan pe tableta de pe noptieră: mâna lui Andrei iese de sub pătură și atinge povestea; din ecran pornește încet un vârtej mic de scântei.
- **Cine vorbește:** NARATOAREA (din afara cadrului), continuă N12 până la 1:24,3. Nicio față în cadru.
- **Replica:** NARATOAREA (continuă N12, până la 1:24,3)
- **Atașează la START:** `ref-andrei.png`, `plate-dormitor.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-andrei.png`, `plate-dormitor.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 26 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- Of ANDREI (8-year-old boy, see ref-andrei.png) only his right hand is visible: a small child's hand coming out of the cuff of his plain mid-blue hoodie (#3F6FB5, no print). His face is not in the frame. The hand comes out from under the light-blue starry blanket.
- Kooli is NOT in this shot.

ACTION AND POSES: Night close shot of the generic light-grey tablet on its stand on the wooden nightstand, next to the small warm bedside lamp (to the left of the tablet); its screen at 25 degrees. The boy's right hand with the blue hoodie cuff reaches out from under the light-blue starry blanket towards the screen.

CAMERA: Close shot, 65 mm lens, from beside the pillow at nightstand height, screen at 25 degrees; locked-off.

LIGHTING: Night. The bedside lamp, 2700K, from the left of the screen; soft screen glow on the finger; in the final frame the sparks light the nightstand softly in blue and gold. Moonlit blue darkness around.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: The screen and the hand in the centre of the central 9:16 strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Sleepy, gentle, a little magical.

MOUTH RULE: No faces in the frame; nobody is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, harsh light, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 26 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The hand has gone back under the blanket. A small, slow swirl of blue (#7FD3FF) and yellow (#FFC21A) sparks rises gently from the screen towards the top edge of the frame.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- Of ANDREI (8-year-old boy, see ref-andrei.png) only his right hand is visible: a small child's hand coming out of the cuff of his plain mid-blue hoodie (#3F6FB5, no print). His face is not in the frame. The hand comes out from under the light-blue starry blanket.
- Kooli is NOT in this shot.

ACTION AND POSES: The hand has gone back under the blanket. A small, slow swirl of blue (#7FD3FF) and yellow (#FFC21A) sparks rises gently from the screen towards the top edge of the frame.

CAMERA: Same lens, with a 3-degree tilt-up following the sparks.

LIGHTING: Night. The bedside lamp, 2700K, from the left of the screen; soft screen glow on the finger; in the final frame the sparks light the nightstand softly in blue and gold. Moonlit blue darkness around.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: The screen and the rising swirl in the central strip.

SCREEN RULE: every device screen visible in the frame is a plain, evenly lit bright green screen for compositing, no text, no UI, no icons, no reflections; the screen gives a soft neutral-white glow and does not spill green light onto hands or faces.

MOOD: Sleepy, gentle, a little magical.

MOUTH RULE: No faces in the frame; nobody is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, harsh light, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 26 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 2.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off, with a 3-degree tilt-up at the end following the sparks.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: the boy's right hand comes out from under the blanket.
- 0.9 s: his index finger taps the screen.
- 1.4 s: the hand slides back under the blanket.
- 1.6 s: a small swirl of blue and yellow sparks rises slowly from the screen (slower than the daytime one, 0.6 s) towards the top edge.

TALKING: No faces, nobody talks. Kooli is not in this shot yet (only the sparks).

MOUTHS: No human faces in this shot; nobody talks. All humans keep their mouths closed the whole time.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA termină N12 la 1:24,3 (rel. 2,3 s).
- 🎵 **Muzică și efecte:** Clic foarte moale (1:22,9); „sclipit” moale, mai încet decât ziua (1:23,6); cântecul de leagăn.
- ✂️ **Pe ecran / montaj:** Pe ecranul verde: CAPTURA J (ecranul de la ora de culcare: „Noapte bună, Andrei! 🌙”, Kooli care doarme, butonul „📖 Ascultă o poveste de noapte bună”; după atingere, la 1:23,0, prima pagină din „Ariciul Sandu și patul de iarnă”). Textul T7, 1:22,2 – 1:24,3: „500 de povești de noapte bună” (treimea de SUS, centrat).

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Ecranul e verde uniform: fără text, fără iconițe, fără reflexii, fără lumină verde pe mâini.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Ecranul rămâne verde chiar dacă e noapte (captura se pune la montaj).

---

### CADRUL 27 · 1:24,5 – 1:28,0 (3,5 s) · „Kooli citește povestea”

- **Pe scurt:** Kooli stă pe marginea noptierei, cu picioarele atârnând, și îi citește în șoaptă lui Andrei; Andrei clipește greu, adormind.
- **Cine vorbește:** KOOLI (în cadru, șoptit). Buzele care se mișcă: doar Kooli.
- **Replica:** KOOLI (șoptit): „Ariciul Sandu își căuta patul de iarnă…” (1:24,9 – 1:27,8)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-dormitor.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-dormitor.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 27 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli sits on the edge of the wooden nightstand beside the tablet, legs dangling, hands folded in his lap, facing the bed; his blue glow softer and dimmer than in the daytime (about 40% less), like a night-light (same size, just gentler light); his mouth slightly open mid-whisper; gentle eyes.

ACTION AND POSES: Andrei lies on his side facing Kooli, his cheek on the white pillow, one hand under his cheek, under the light-blue starry blanket (blue hoodie at the shoulders), heavy eyelids, a sleepy closed-lip smile (not yawning). The tablet on the nightstand shows only a soft glow, its screen facing the pillow.

CAMERA: Close two-shot, 50 mm lens, at pillow height, from the foot of the bed, slightly from the left; locked-off. Andrei left of centre, Kooli right of centre.

LIGHTING: Night. The bedside lamp, 2700K, warm. Kooli's blue glow dimmed (about 40% less), warm-blue, on Andrei's face. The tablet's soft glow. Moonlight in the background.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Kooli on the nightstand and Andrei's face on the pillow, both inside the central 9:16 strip.

MOOD: Very calm, cosy, safe: drifting to sleep.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, boy yawning, open mouth on the boy, bright harsh light, Kooli holding a paper book with text, scary shadows.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 27 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Andrei's eyes are almost closed; lips closed in a small sleepy smile.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli tilts his head towards the boy with gentle eyes and a closed-mouth smile; hands still folded; glow dim and soft.

ACTION AND POSES: Andrei's eyes are almost closed; lips closed in a small sleepy smile.

CAMERA: Same lens, position and framing.

LIGHTING: Night. The bedside lamp, 2700K, warm. Kooli's blue glow dimmed (about 40% less), warm-blue, on Andrei's face. The tablet's soft glow. Moonlight in the background.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Same.

MOOD: Very calm, cosy, safe: drifting to sleep.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, boy yawning, open mouth on the boy, bright harsh light, Kooli holding a paper book with text, scary shadows.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 27 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off, very calm.

ACTION, beat by beat (seconds from the start of the clip):
- 0.4 s: Kooli starts reading in a whisper, hands folded; he looks at the tablet screen, then at the boy; his legs swing slowly.
- 1.5 s: the boy blinks slowly twice, heavy eyelids, sleepy closed-lip smile.
- 2.5 s: Kooli tilts his head towards the boy, gentle eyes.
- 3.3 s: Kooli stops whispering; closed-mouth smile.

TALKING: Kooli whispers from 0.4 s to 3.3 s: his mouth moves softly, small and slow with the words. Only Kooli's mouth moves. The boy's lips stay closed; no yawning.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** KOOLI K4 (șoptit) de la 1:24,9 la 1:27,8 (rel. 0,4 – 3,3 s). Lip-sync doar pe Kooli, mișcări mici.
- 🎵 **Muzică și efecte:** Replica lui Kooli, șoptită, mai rară (aceeași voce, alt ton); cântecul de leagăn la −14 dB.
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: DOAR Kooli o mișcă, și doar cât are replică; toți oamenii au gura închisă și nemișcată.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Flacăra lui Kooli e doar mai slab luminată, nu mai mică; Kooli are aceeași mărime.
- [ ] Andrei nu cască.

---

### CADRUL 28 · 1:28,0 – 1:31,5 (3,5 s) · „Noapte bună, Andrei.”

- **Pe scurt:** Andrei doarme; Kooli șoptește „Noapte bună, Andrei.”, face „pa”, merge pe vârfuri spre tabletă și intră în ecran într-un vârtej de scântei; ecranul se stinge.
- **Cine vorbește:** KOOLI (în cadru, șoptit). Buzele care se mișcă: doar Kooli.
- **Replica:** KOOLI (șoptit): „Noapte bună, Andrei.” (1:28,4 – 1:29,8)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-dormitor.png`, `ref-recuzita.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`, `ref-andrei.png`, `plate-dormitor.png`, `ref-recuzita.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 28 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. He is asleep.
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli leans towards the boy from the edge of the nightstand, his blue glow dim and soft, his mouth slightly open mid-whisper, raising his right hand in a tiny wave; gentle eyes.

ACTION AND POSES: Andrei sleeps on his side under the light-blue starry blanket, eyes closed, a small closed-lip smile, breathing slowly. The tablet on the nightstand glows softly.

CAMERA: Close two-shot, 40 mm lens, from the same position as the story shot (pillow height, foot of the bed, slightly left), framed a little wider; start of a slow 15 cm dolly-out.

LIGHTING: Night. The bedside lamp, 2700K. Kooli's dim blue glow, which disappears with him. Moonlight.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Andrei's sleeping face and Kooli inside the central 9:16 strip.

MOOD: Peaceful goodnight; the app goes to sleep too.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, sleep-talking, open mouth on the boy, snoring, bright light, scary shadows.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 28 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: The camera is 15 cm further back. Andrei sleeps peacefully, mouth closed, lit only by the small warm lamp and the star-shaped night-light; the tablet screen is dark.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANDREI (match the attached ref-andrei.png): an 8-year-old Romanian boy, stylised 3D animated, messy tousled chestnut-brown hair, warm brown eyes, round cheeks, one front tooth missing (visible only in a wide grin), wearing a plain mid-blue hoodie (#3F6FB5, a softer denim blue than Kooli) with no print, no logo and no writing, and grey jogging trousers. He is asleep.
- Kooli is gone: only a last few blue and yellow sparks fading into the dark tablet screen.

ACTION AND POSES: The camera is 15 cm further back. Andrei sleeps peacefully, mouth closed, lit only by the small warm lamp and the star-shaped night-light; the tablet screen is dark.

CAMERA: Same lens, 15 cm further back (end of the dolly-out).

LIGHTING: Night. The bedside lamp, 2700K. Kooli's dim blue glow, which disappears with him. Moonlight.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Andrei's face and the dark tablet inside the central strip.

MOOD: Peaceful goodnight; the app goes to sleep too.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, sleep-talking, open mouth on the boy, snoring, bright light, scary shadows.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 28 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Slow 15 cm dolly-out over the whole clip.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli leans towards the sleeping boy.
- 0.4 s: Kooli whispers good night and makes a tiny wave with his right hand.
- 1.0 s: the boy's chest rises slowly once.
- 1.8 s: Kooli stops whispering, closed-mouth smile, and rises onto tiptoes.
- 2.0 s: Kooli tiptoes two steps towards the tablet, arms slightly raised (so as not to make noise).
- 2.4 s: he turns into a small swirl of blue and yellow sparks that flows into the screen (0.6 s).
- 2.6 s: the boy's chest rises once more.
- 3.0 s: the tablet screen fades to dark; only the bedside lamp and the star night-light remain.

TALKING: Kooli whispers from 0.4 s to 1.8 s with small, soft mouth movements. Only Kooli's mouth moves. The boy sleeps with his mouth closed.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** KOOLI K5 (șoptit) de la 1:28,4 la 1:29,8 (rel. 0,4 – 1,8 s). Lip-sync doar pe Kooli.
- 🎵 **Muzică și efecte:** Șoapta lui Kooli; pași de cauciuc foarte moi (1:30,0); „sclipit” invers, foarte încet (1:30,4); cântecul de leagăn se termină pe o notă lungă (1:31,3).
- ✂️ **Pe ecran / montaj:** Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Andrei (ref-andrei.png).
- [ ] Gura: DOAR Kooli o mișcă, și doar cât are replică; toți oamenii au gura închisă și nemișcată.
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Vârtejul are aceleași culori ca la apariție (albastru și galben).
- [ ] Andrei doarme cu gura închisă.

---

### CADRUL 29 · 1:31,5 – 1:35,5 (4,0 s) · „Părinții, liniștiți”

- **Pe scurt:** Ana și Mihai, în ușa camerei, luminați din spate de hol, se uită la Andrei care doarme, se îmbrățișează ușurați și trag ușa.
- **Cine vorbește:** NARATOAREA (din afara cadrului), N13. Nimeni din cadru nu vorbește.
- **Replica:** NARATOAREA: „Fără reclame. Fără străini. Doar prietenii aprobați de voi.” (1:31,7 – 1:35,4)
- **Atașează la START:** `ref-ana.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-dormitor-usa.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `ref-ana.png`, `ref-mihai.png`, `ref-andrei.png`, `plate-dormitor-usa.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 29 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She stands in the doorway on the frame left.
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. He stands in the doorway on the frame right.
- ANDREI (8-year-old boy, messy chestnut-brown hair, see ref-andrei.png): only the back of his sleeping head on the white pillow, blurred, in the lower-right foreground; mouth not visible, closed.
- Kooli is NOT in this shot.

ACTION AND POSES: View from inside the dark-blue bedroom at pillow height, past the sleeping boy's blurred head in the lower-right foreground, towards the half-open white wooden door. In the doorway stand Ana (left) and Mihai (right), warmly backlit by the hallway, looking tenderly towards the bed with closed-lip smiles. Behind them: the warm hallway with a simple wall lamp, wooden floor, no pictures of people, no icons. A strip of warm light falls across the bedroom floor.

CAMERA: 50 mm lens, camera at pillow height (about 60 cm) beside the boy's head, looking towards the door; locked-off. Focus on the parents; the boy's head blurred in the foreground.

LIGHTING: Night. Warm 3000K hallway light behind the parents (warm rim on their hair and shoulders). Their faces softly lit by the 2700K bedside lamp and the star night-light. The bedroom stays dark blue.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Ana and Mihai in the doorway in the centre of the central 9:16 strip.

MOOD: Relief and peace: everything is fine.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, kissing, pictures of people on the walls, scary shadows, Kooli.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 29 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: Ana rests her head on Mihai's shoulder, her left hand on his chest; his right arm is around her shoulders; both have relieved closed-lip smiles; with his left hand he is gently pulling the door half-closed, and the strip of warm light on the floor has narrowed.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: Andrei's bedroom at night, about 20:30 (match the attached bedroom plate). Layout: a light wooden single bed along the back wall, the head of the bed and the white pillow on the frame right when seen from the foot of the bed; a light-blue blanket with small yellow stars (no text); a small wooden nightstand on the frame right beside the pillow with a small bedside lamp (warm 2700K, small fabric shade) and a generic light-grey tablet with no brand on a stand, its screen angled towards the pillow and about 30 degrees towards the camera; the white wooden bedroom door on the frame left, opening onto a warmly lit hallway; a window with soft curtains, night sky and moonlight; a bookshelf with books with blank coloured spines, a teddy bear, and a small star-shaped night-light glowing warm on the shelf (no text); his school backpack ready beside a small desk. Pale blue walls in the darkness. No text anywhere, no brands, no religious items, no icons, no pictures of people.

IN FRAME:
- ANA (match the attached ref-ana.png): his mother, 34, a warm ordinary Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, brown eyes, natural look without flashy make-up, a loose sage-green knit sweater (#9CAF88) with no print, blue jeans. She stands in the doorway on the frame left.
- MIHAI (match the attached ref-mihai.png): his father, 37, a warm ordinary Romanian man, stylised 3D animated, short black hair, a short neat black beard, dark brown eyes, a blue plaid flannel shirt (blue and navy checks, no logo) with the sleeves rolled up to the elbows, dark grey trousers. He stands in the doorway on the frame right.
- ANDREI (8-year-old boy, messy chestnut-brown hair, see ref-andrei.png): only the back of his sleeping head on the white pillow, blurred, in the lower-right foreground; mouth not visible, closed.
- Kooli is NOT in this shot.

ACTION AND POSES: Ana rests her head on Mihai's shoulder, her left hand on his chest; his right arm is around her shoulders; both have relieved closed-lip smiles; with his left hand he is gently pulling the door half-closed, and the strip of warm light on the floor has narrowed.

CAMERA: Same lens, position and framing.

LIGHTING: Night. Warm 3000K hallway light behind the parents (warm rim on their hair and shoulders). Their faces softly lit by the 2700K bedside lamp and the star night-light. The bedroom stays dark blue.

COLOUR GRADE: cool moonlit blue night grade with small warm pools of 2700K lamp light; soft, low contrast, cosy and safe, never scary; no neon.

COMPOSITION: Same.

MOOD: Relief and peace: everything is fine.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, kissing, pictures of people on the walls, scary shadows, Kooli.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 29 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 4.0 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.2 s: the mother rests her head on the father's shoulder, her left hand on his chest.
- 1.1 s: the father puts his right arm around her shoulders; his shoulders drop in relief as he exhales through his nose (mouth closed).
- 2.3 s: they look at each other for a moment; closed-lip smiles.
- 3.1 s: he slowly pulls the door half-closed with his left hand; the strip of light on the floor narrows.

TALKING: Nobody talks or whispers in this shot. Kooli is not in this shot.

MOUTHS: All humans keep their mouths closed the whole time: no lip movement, no silent counting, no whispering, no yawning, no singing.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA N13 de la 1:31,7 la 1:35,4 (rel. 0,2 – 3,9 s).
- 🎵 **Muzică și efecte:** Liniște de noapte; o notă de pian lungă; scârțâit foarte moale al ușii (1:34,6).
- ✂️ **Pe ecran / montaj:** Textul T8, 1:31,8 – 1:35,3: „Prieteni doar cu acordul părinților” (treimea de jos, centrat). Tăietură simplă spre cadrul final.

**Verifică înainte să mergi mai departe:**
- [ ] Fețele, părul și hainele se potrivesc cu fișele: Ana (ref-ana.png), Mihai (ref-mihai.png), Andrei (ref-andrei.png).
- [ ] Gura: nimeni nu vorbește; toți au gura închisă (inclusiv Kooli, dacă e în cadru).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Pe pereții holului nu sunt tablouri cu oameni sau icoane.
- [ ] Părinții nu se sărută și nu șoptesc.

---

### CADRUL 30 · 1:35,5 – 1:39,0 (3,5 s) · „Cadrul final”

- **Pe scurt:** Fundal albastru-crem cu scântei; Kooli apare dintr-un vârtej, salută, apoi spune „Învățăm prin joacă!”; la montaj: sigla sKOOLplay și „Fără reclame, fără străini”.
- **Cine vorbește:** NARATOAREA (din afara cadrului) 1:35,7 – 1:36,5, apoi KOOLI (în cadru) 1:37,5 – 1:38,8. Buzele care se mișcă: doar Kooli, doar 1:37,5 – 1:38,8.
- **Replica:** NARATOAREA: „sKOOLplay.” (1:35,7 – 1:36,5) · KOOLI: „Învățăm prin joacă!” (1:37,5 – 1:38,8)
- **Atașează la START:** `kooli.png`, `ref-kooli-fise.png`.
- **Atașează la FINAL:** imaginea START a acestui cadru (prima!), apoi `kooli.png`, `ref-kooli-fise.png`.

**START** (copiezi tot blocul):

```text
START FRAME (first frame) of shot 30 of the sKOOLplay family ad "Andrei and the hard homework".

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: no set. A clean end-card background: a soft vertical gradient from night blue (#1B2A5C) at the top to warm cream (#FFF6E5) at the bottom, with a few small golden sparkles (#FFC21A) floating slowly. Generous empty space in the upper and middle part of the frame for graphics that will be added later in editing.

IN FRAME:
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli is just appearing from a swirl of blue (#7FD3FF) and yellow (#FFC21A) sparks in the lower centre, facing the camera, mouth closed in a smile.

ACTION AND POSES: No humans. The gradient background with floating golden sparkles; in the lower centre, the swirl of sparks from which Kooli appears. Large empty space in the upper two thirds.

CAMERA: 50 mm lens, frontal, camera at Kooli's eye level; Kooli framed from his sneakers up within the lower third; locked-off.

LIGHTING: Soft frontal studio light, 5000K. Light-blue rim (#7FD3FF) along Kooli's flame. Golden sparkles (#FFC21A).

COLOUR GRADE: clean, bright and soft; night blue to warm cream; golden sparkles; Kooli's royal blue pops.

COMPOSITION: Kooli in the lower centre and all the empty space for the logo and the promise inside the central 9:16 strip (608 px wide).

MOOD: Happy, warm sign-off.

MOUTH RULE: No humans in the frame. Kooli's mouth is closed in a smile in this image.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, humans, extra characters, Koolif with a bow and eyelashes, cape.
```

**FINAL** (copiezi tot blocul; atașezi întâi imaginea START):

```text
FINAL FRAME (last frame) of shot 30 of the sKOOLplay family ad "Andrei and the hard homework".

Use the attached START image of this shot as the base and keep everything identical to it (set, props and their positions, lighting, characters, faces, hair, wardrobe, colours, lens and camera position) except: No humans. The same gradient background and sparkles; Kooli as described in the lower centre; large empty space above him.

STYLE: 3D animated family feature film, feature-film quality rendering, soft rounded shapes, stylised characters (slightly larger heads, big expressive eyes, not photorealistic), soft global illumination, gentle subsurface scattering on skin, soft contact shadows, clean noise-free image, gentle cinematic depth of field. FORMAT: 16:9 landscape, 1920x1080. 9:16 SAFE AREA: the central vertical strip (the middle 608 px of the 1920 px width) must contain everything important, because a vertical 9:16 version will be cut from the centre.

LOCATION: no set. A clean end-card background: a soft vertical gradient from night blue (#1B2A5C) at the top to warm cream (#FFF6E5) at the bottom, with a few small golden sparkles (#FFC21A) floating slowly. Generous empty space in the upper and middle part of the frame for graphics that will be added later in editing.

IN FRAME:
- KOOLI (match the attached kooli.png exactly; he is the only cartoon mascot in the image): a 45 cm tall friendly mascot shaped like a round flame, royal blue (#1E4FD8), glossy like soft rubber, toy-like. Three curved flame tips rise from the top of his head and sweep up and back towards the upper left (the viewer's upper left when he faces the camera), the tallest tip curling at the top; the outer edge of the flame has a thin glowing light-blue outline (#7FD3FF). Round thick-rimmed golden-yellow glasses (#FFC21A), held where ears would be (he has no visible ears). Big round blue eyes with black pupils and two white highlights each, small dark-blue eyebrows. Wide friendly smile with a pink tongue when open. On his belly the word "Kooli" in yellow (#FFC21A) handwritten script with a swoosh underline (the only lettering allowed in the image; it comes from the reference). A small gold shield-shaped badge sits on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering; never mirrored. Blue gloves with four digits (three fingers and a thumb) and yellow cuffs. Short blue legs, blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze. Same size in every shot (45 cm, like a large plush toy). IN THIS IMAGE: Kooli stands in the lower centre facing the camera, floating 3 cm above the ground line with both arms raised, closed-mouth smile, winking with his right eye, flame tips flickering, empty space above him.

ACTION AND POSES: No humans. The same gradient background and sparkles; Kooli as described in the lower centre; large empty space above him.

CAMERA: Same lens, position and framing.

LIGHTING: Soft frontal studio light, 5000K. Light-blue rim (#7FD3FF) along Kooli's flame. Golden sparkles (#FFC21A).

COLOUR GRADE: clean, bright and soft; night blue to warm cream; golden sparkles; Kooli's royal blue pops.

COMPOSITION: Same.

MOOD: Happy, warm sign-off.

MOUTH RULE: No humans in the frame. Kooli's mouth is closed in a smile in this image.

Reply only with the image, no text.

NEGATIVE (avoid): humans talking, open mouths on humans, lip movement on humans, whispering, yawning, shouting, singing, crying, tears, text, letters, numbers, digits, words, subtitles, captions, watermark, signature, logos, brand names, device brands, UI on screens, real people or celebrity likeness, rankings, scoreboards, blood, injuries, violence, danger, scary mood, religious symbols, icons, crosses, holiday decorations, real fire, burning, smoke, Kooli with hair, ears, nose or clothes, Kooli bigger or smaller than 45 cm, mirrored Kooli badge, badge on the wrong side, Kooli with five fingers, extra fingers, extra limbs, deformed hands, photorealism, anime style, flat 2D style, humans, extra characters, Koolif with a bow and eyelashes, cape.
```

**MIȘCARE (video)**: pentru modelul imagine→video (Veo sau Kling), nu pentru Nano Banana:

```text
IMAGE-TO-VIDEO, shot 30 of the sKOOLplay family ad "Andrei and the hard homework".

Duration: 3.5 seconds. First frame: the START image. Last frame: the FINAL image.

CAMERA: Locked-off.

ACTION, beat by beat (seconds from the start of the clip):
- 0.0 s: Kooli comes out of the swirl of sparks in the lower centre (0.6 s).
- 0.6 s: he stands facing the camera and waves with his right hand; mouth closed in a smile.
- 2.0 s: he raises both arms and floats up 3 cm while saying a short happy line (2.0–3.3 s).
- 3.3 s: he lands, closed-mouth smile, and winks with his right eye.
- The whole time: golden sparkles drift slowly.

TALKING: Kooli's mouth stays closed until 2.0 s; he talks only from 2.0 s to 3.3 s (a short line of 6 syllables), mouth moving clearly. Only Kooli's mouth moves. No humans.

MOUTHS: No human faces in this shot; nobody talks. All humans keep their mouths closed the whole time.

KOOLI: his flame tips flicker gently the whole time; he stays exactly on-model: same 45 cm size, gold shield badge on his left chest (viewer's right when he faces us), four-digit blue gloves with yellow cuffs, round golden glasses, blue sneakers with yellow soles. Never mirror him.

CONTINUITY: keep faces, wardrobe, set, props and lighting identical to the two frames; no morphing, no new objects or people, no text, no logos.

SOUND: none needed; voices, music and effects are added later in editing.
```

**Note pentru montaj:**
- 🔊 **Voce:** NARATOAREA N14 „sKOOLplay.” de la 1:35,7 la 1:36,5 (rel. 0,2 – 1,0 s). KOOLI K6 „Învățăm prin joacă!” de la 1:37,5 la 1:38,8 (rel. 2,0 – 3,3 s), 6 silabe: În-vă-țăm prin joa-că. Lip-sync doar pe Kooli.
- 🎵 **Muzică și efecte:** Tema veselă revine scurt (ukulele + bătăi din palme); naratoarea; replica lui Kooli; acord final + clopoțel la 1:38,8.
- ✂️ **Pe ecran / montaj:** Sigla sKOOLplay (fișierul sigla-skoolplay.png) la 1:36,1, centrată, la 1/3 de sus, lățime 420 px. Promisiunea „Fără reclame, fără străini” la 1:36,6, sub siglă, fontul aplicației, alb cu contur albastru. FĂRĂ sigla sKOOLvers, fără adresă, fără „45 de zile gratuit”, fără prețuri. Se ține până la 1:39,0; ultimele 0,2 s: fade la negru (TV) sau tăietură (rețele sociale).

**Verifică înainte să mergi mai departe:**
- [ ] Insigna aurie e pe pieptul STÂNG al lui Kooli (în dreapta ta când te privește), deasupra scrisului „Kooli”; nu e oglindită.
- [ ] Flacăra: trei vârfuri curbate spre stânga-sus, ca în kooli.png, cu conturul albastru-deschis luminos; nu e foc adevărat, nu fumegă.
- [ ] Ochelarii rotunzi, aurii, cu ramă groasă; mănuși cu 4 degete și manșete galbene; teniși albaștri cu talpă galbenă; fără păr, urechi, nas.
- [ ] Kooli are aceeași mărime (45 cm) ca în cadrele de dinainte.
- [ ] Gura lui Kooli e închisă până la replica lui (ultimele 1,3 s).
- [ ] Nicio literă, cifră, siglă sau marcă pe obiecte, haine sau pereți (singurul scris permis: „Kooli” de pe burta lui).
- [ ] Kooli face cu OCHIUL DREPT.
- [ ] Nano Banana nu a scris nimic pe fundal (siglele se pun la montaj).

---

## 4. Vocea și sunetul

### 4.1 Scriptul audio complet (cu timpi)

| # | Timp | Cine | Replica (exact) |
|---|---|---|---|
| N1 | 0:01,4 – 0:08,4 | NARATOAREA (din afara cadrului) | „E seară. E tema la matematică. Și un «nu știu» pe care îl cunoaștem cu toții.” |
| K1 | 0:12,3 – 0:15,9 | KOOLI (în cadru) | „Hei, Andrei! Adunări grele? Le avem pe drumul tău!” |
| N2 | 0:16,2 – 0:22,4 | NARATOAREA | „În sKOOLplay, copilul are lecțiile din programa școlară, de la clasa pregătitoare la a patra.” |
| N3 | 0:22,6 – 0:30,0 | NARATOAREA | „Le vede animate, Kooli îi citește întrebările, iar nivelul se potrivește singur: nici prea ușor, nici prea greu.” |
| K2 | 0:31,8 – 0:33,6 | KOOLI (în cadru) | „Bravo, Andrei! Ai prins-o!” |
| N4 | 0:34,6 – 0:39,6 | NARATOAREA | „Iar tema din caiet? O termină singur. Și e mândru de el.” |
| N5 | 0:40,1 – 0:47,0 | NARATOAREA | „După lecții vine joaca: jocurile de la clasă, acum și acasă, cu întrebări pe măsura lui.” |
| N7A | 0:47,2 – 0:50,4 | NARATOAREA | **Varianta A (implicită):** „Plus șah, muzeu, benzi desenate cu Kooli Fulger.” |
| N7B | 0:47,2 – 0:50,4 | NARATOAREA | **Varianta B (OPȚIONAL, doar cu cadrul 16 B):** „Iar după lecții, joacă liberă, cât hotărâți voi.” |
| K3 | 0:51,3 – 0:53,1 | KOOLI (în cadru) | „Duel! Andrei contra tata!” |
| N6 | 0:53,6 – 0:59,2 | NARATOAREA | „Îl puteți provoca la duel, fiecare pe telefonul lui. Aceleași întrebări, același râs.” |
| N8 | 0:59,7 – 1:06,2 | NARATOAREA | „În zona părintelui, vedeți pe hartă ce știe bine și ce mai are de exersat.” |
| N9 | 1:06,6 – 1:09,9 | NARATOAREA | „O atingere, și lecția îi apare pe ecran.” |
| N10 | 1:10,2 – 1:14,2 | NARATOAREA | „Dacă și școala lui folosește sKOOLplay, primiți și raportul zilei.” |
| N11 | 1:14,7 – 1:18,6 | NARATOAREA | „Voi alegeți timpul pe zi și ora de culcare.” |
| N12 | 1:19,1 – 1:24,3 | NARATOAREA | „La ora de culcare, aplicația se oprește. Rămâne povestea de noapte bună.” |
| K4 | 1:24,9 – 1:27,8 | KOOLI (în cadru, șoptit) | „Ariciul Sandu își căuta patul de iarnă…” |
| K5 | 1:28,4 – 1:29,8 | KOOLI (în cadru, șoptit) | „Noapte bună, Andrei.” |
| N13 | 1:31,7 – 1:35,4 | NARATOAREA | „Fără reclame. Fără străini. Doar prietenii aprobați de voi.” |
| N14 | 1:35,7 – 1:36,5 | NARATOAREA | „sKOOLplay.” (**schimbat:** fără „de la sKOOLvers”, la cererea ta) |
| K6 | 1:37,5 – 1:38,8 | KOOLI (în cadru) | „Învățăm prin joacă!” (**schimbat**, la cererea ta; 6 silabe: În-vă-țăm prin joa-că) |

Numărătoarea: ≈ 192 de cuvinte (cu o singură variantă la N7); vocea ocupă ≈ 83 s din 99,0 s. Între oricare două replici
sunt cel puțin 0,2 s; nu se suprapun niciodată.

### 4.2 Indicații pentru voci

- **NARATOAREA:** femeie, **35–40 de ani**, caldă, calmă, de încredere, ca o mamă care îi vorbește altui părinte; nu „de
  reclamă”, nu grăbită. Ritm ≈ 2,3 cuvinte pe secundă. Nu apare niciodată în imagine. Pronunție: **sKOOLplay = „scul-plei”**.
  La N13 (finalul), mai rar și mai apăsat: „Fără reclame. Fără străini.”
- **KOOLI:** vocea lui din aplicație (ElevenLabs, aceeași ca în aplicație): **masculină**, caldă, jucăușă, a unui băiat mare;
  vorbește rar și clar (≈ 2,2–2,5 cuvinte pe secundă). K1–K3 și K6: vesel, cu zâmbet în voce. **K4 și K5: șoptit**, mai rar,
  aceeași voce cu alt ton (moale, de poveste).
- **Oamenii nu scot niciun sunet vocal** în toată reclama: fără râsete, fără oftaturi, fără „hm”.
- **Fișierele:** fiecare replică într-un fișier separat (WAV, 48 kHz): `N1.wav`, `K1.wav` … `K6.wav`; înregistrezi 2–3 variante
  la fiecare și alegi. Le pui pe linia de timp exact la timpii din tabel.
- **Lip-sync:** doar pe Kooli, în cadrele 05 (K1), 11 (K2), 17 (K3), 27 (K4), 28 (K5), 30 (K6).

### 4.3 Muzica (bibliotecă fără drepturi sau originală, −12 dB sub voce)

- **0:00,0 – 0:09,6:** fără muzică; doar ambianța bucătăriei (ceasul, oala, creionul).
- **0:09,6 – 1:19,0:** tema veselă: ukulele + xilofon + bătăi din palme ușoare, **96 BPM**, Do major; un „ta-da” de xilofon la
  clopoțelul de la 0:30,3; aceeași temă, mai plină (cu tobă ușoară), la duel (0:50,5 – 0:59,5); mai rară, doar ukulele și pian,
  în zona părintelui (0:59,5 – 1:19,0). De la 1:18,0 începe să se transforme în cântec de leagăn.
- **1:19,0 – 1:35,5:** aceeași melodie ca un **cântec de leagăn** (cutie muzicală + pian moale), **85 BPM**; la −14 dB sub
  șoapta lui Kooli (cadrul 27); se termină pe o notă lungă la 1:31,3; o notă de pian lungă în cadrul 29.
- **1:35,5 – 1:39,0:** tema veselă revine scurt, caldă, și se închide cu un acord + clopoțel la 1:38,8.

### 4.4 Efectele (la ce secundă)

| Timp | Efect |
|---|---|
| 0:00,6; 0:02,2; 0:04,0; 0:04,4; 0:04,8 | bătăi de creion în caiet |
| tot cadrul 01–03 | ceasul de perete, oala care fierbe încet |
| 0:08,4 | „ding” cristalin, foarte scurt |
| 0:09,3 | „sclipit” (scânteile din tabletă) |
| 0:10,2 | „boing” moale de cauciuc (aterizarea lui Kooli) |
| 0:15,6 | scaunul tras (lemn pe gresie, moale) |
| 0:16,2 | clic moale de ecran + „fâșâit” de derulare |
| 0:21,4 | clic de ecran + „boing” mic |
| 0:26,4; 0:26,8; 0:27,2 | „tic” de xilofon foarte moale, pe fiecare deget |
| 0:30,1 / 0:30,3 / 0:30,4 | clic / **clopoțel de răspuns corect** / „ta-da” de xilofon |
| cadrul 11 | „vâjâit” jucăuș la plutirea lui Kooli |
| 0:34,8 – 0:37,4; 0:36,6 | creion pe hârtie; punctul apăsat |
| 0:38,0; 0:38,3; 0:38,6 | bătăi moi din palme (mănușile lui Kooli) |
| 0:40,8; 0:42,0; 0:42,2 | clicuri; „boing” mic |
| 0:43,4; 0:44,2; 0:45,0 + plecăciunea | pași moi de cauciuc la șotron; „hop” de xilofon |
| cadrul 16 A / 16 B | „fâș” la fiecare glisare / clicuri la 0:47,2 și 0:48,4, „ta-da” mic la 0:49,2 |
| 0:50,6; 0:51,3 | scaunul tras; bătaie de tobă jucăușă la „Duel!” |
| cadrul 18 | clicuri rapide, alternate |
| 0:56,5 / piruetă | „ta-da” scurt / „boing” |
| 0:59,7 – 1:00,6 | patru clicuri foarte moi de PIN |
| 1:02,8; 1:04,0 | derulare; clic |
| 1:06,6; 1:07,2; 1:08,8 | clic; „zâng” de clopoțel (scânteia); „cling” foarte moale (cana) |
| 1:10,2; 1:11,0; 1:13,4 | clic; derulare; clic |
| 1:14,7; 1:15,8; 1:16,8; 1:17,6 | clic; derulare; clic; clic |
| 1:19,0 | foșnetul păturii |
| 1:22,9; 1:23,6 | clic foarte moale; „sclipit” moale, mai încet decât ziua |
| 1:30,0; 1:30,4 | pași de cauciuc foarte moi; „sclipit” invers, foarte încet |
| 1:34,6 | scârțâit foarte moale al ușii |
| 1:38,8 | acord final + clopoțel |

Fără râsete audio, fără nicio voce omenească în afară de naratoare. Sunetul aplicației (din capturi) nu se aude.

---

## 5. Montajul și cadrul final

### 5.1 Ordinea de asamblare

1. Pui pe linia de timp (99,0 s, 25 sau 30 de cadre pe secundă, 1920×1080) clipurile 01 → 30, fiecare tăiat la durata exactă
   din titlul cadrului (fără goluri: 0:00,0 → 1:39,0). La 16 alegi A sau B.
2. Pui vocile (N și K) exact la timpii din capitolul 4; faci lip-sync pe Kooli în cadrele 05, 11, 17, 27, 28, 30.
3. Decupezi ecranele verzi (chroma key) și pui capturile A–J pe ele, urmărind colțurile ecranului (corner pin / tracking),
   cu o lumină și o înclinare potrivite ecranului (15–25°, fără reflexii puternice).
4. Pui efectele de montaj: particulele vârtejului (04, 26, 28, 30), cercul de scântei (10, la 0:30,3), scânteia albastră (22,
   la 1:07,2), întărirea pătrățelelor de lumină (15).
5. Pui textele de pe ecran (tabelul de mai jos), muzica și efectele.
6. Tranziția „dip-to-night” la 1:18,6 – 1:19,0 (0,4 s): lumina caldă a lămpii se stinge într-un albastru de noapte.
7. Cadrul final (5.3), apoi export.

### 5.2 Textele de pe ecran (fontul aplicației, alb cu contur albastru, diacritice corecte ș, ț)

Toate stau în **coloana centrală de 608 px** (zona sigură 9:16), la cel puțin 80 px de marginea de sus și de jos; intră cu un
„pop” moale (0,2 s) și ies cu fade (0,2 s).

| Cod | Timp | Cadrul | Textul exact | Poziția |
|---|---|---|---|---|
| T1 | 0:16,4 – 0:19,3 | 06 | „Lecțiile din programa școlară · clasa pregătitoare – clasa a IV-a” | treimea de jos, centrat, pe 2 rânduri |
| T2 | 0:40,2 – 0:42,8 | 14 | „Jocurile clasei, acum și acasă” | treimea de jos, centrat |
| T3A | 0:47,3 – 0:50,3 | 16 A | „Școala de șah · Muzeul meu · Kooli Fulger” | treimea de jos, centrat |
| T3B | 0:47,3 – 0:50,3 | 16 B (opțional) | „Joacă liberă, cât alegeți voi” | treimea de jos, centrat |
| T4 | 0:53,7 – 0:56,3 | 18 | „Duel în familie, fiecare pe telefonul lui” | treimea de sus, centrat |
| T5 | 1:10,3 – 1:14,3 | 23 | „Raportul zilei de la învățătoare · când școala folosește sKOOLplay” | treimea de jos, centrat, pe 2 rânduri |
| T6 | 1:14,8 – 1:18,8 | 24 | „Timpul pe zi și ora de culcare: le alegeți voi” | treimea de sus, centrat |
| T7 | 1:22,2 – 1:24,3 | 26 | „500 de povești de noapte bună” | treimea de sus, centrat |
| T8 | 1:31,8 – 1:35,3 | 29 | „Prieteni doar cu acordul părinților” | treimea de jos, centrat |

Celelalte cadre nu au text (cadrul 21, Harta mea, „vorbește” prin captură).

### 5.3 Cadrul final (cadrul 30, 1:35,5 – 1:39,0)

- **Fundalul:** degradeu de la albastrul nopții (#1B2A5C, sus) la crem cald (#FFF6E5, jos), cu scântei aurii (#FFC21A) care
  plutesc (din imaginile Nano Banana ale cadrului 30).
- **Kooli:** jos-centru; iese din vârtej, salută, apoi spune „Învățăm prin joacă!”, plutește, aterizează și face cu ochiul drept.
- **Sigla sKOOLplay:** `docs/reclame/referinte/sigla-skoolplay.png`, centrată, la 1/3 de sus, lățime 420 px (în coloana de
  608 px), intră la **1:36,1**.
- **Promisiunea:** „Fără reclame, fără străini”, sub sigla sKOOLplay, fontul aplicației, alb cu contur albastru, intră la **1:36,6**.
- **NU apar:** sigla sKOOLvers (decizia ta din 30.12.2026), „45 de zile gratuit” (oferta e doar pentru școli), adresa
  site-ului, prețuri, Premium, telefoane, emailuri.
- Se ține până la 1:39,0; ultimele 0,2 s: fade la negru (varianta TV) sau tăietură (varianta pentru rețele sociale).

### 5.4 Varianta 9:16 (TikTok, Reels, Shorts)

1. Din montajul 16:9 terminat, decupezi fereastra centrală de **608×1080** și o mărești la **1080×1920**.
2. Treci cadru cu cadru: fața lui Kooli, fețele oamenilor, mâinile și ecranele trebuie să fie întregi în fereastră. Dacă la un
   cadru ceva iese puțin, muți fereastra stânga-dreapta (doar la acel cadru), fără să tai fața lui Kooli.
3. Textele: verifici că sunt întregi, la cel puțin 80 px de sus și de jos, și că nu stau sub butoanele aplicațiilor (partea de
   jos și dreapta ecranului pe TikTok/Reels); dacă e nevoie, le urci puțin.
4. Cadrul final: sigla, promisiunea și Kooli în coloana centrală; se termină cu tăietură, nu cu fade.
5. Fără adresă web și fără sigla sKOOLvers, în ambele variante.

---

## 6. Lista de verificare finală

- [ ] Referințele sunt făcute și corecte: `ref-kooli-fise.png` (insigna pe pieptul lui stâng), cele trei fișe de oameni (fără
      scris pe haine), cele 6 decoruri goale, recuzita.
- [ ] Toate cele 30 de cadre (plus 16 B, dacă îl folosești) au START, FINAL și clip video; timpii merg fără goluri de la 0:00,0
      la 1:39,0.
- [ ] Kooli: în fiecare cadru aceeași mărime (45 cm), insigna aurie pe pieptul lui **stâng** (în dreapta noastră), deasupra
      scrisului „Kooli”, niciodată oglindită; trei vârfuri de flacără spre stânga-sus cu contur albastru-deschis; ochelari
      aurii rotunzi; mănuși cu 4 degete; fără păr, urechi, nas, haine, pelerină sau fundă.
- [ ] **Doar Kooli vorbește**, și doar în 05, 11, 17, 27, 28, 30; în toate celelalte cadre gura lui e închisă.
- [ ] **Niciun om nu mișcă buzele** în niciun cadru (Andrei, Ana, Mihai); zâmbetele cu dinții ale lui Andrei (11, 19) sunt
      nemișcate; nimeni nu cască, nu șoptește, nu cântă, nu sărută.
- [ ] Fețele și hainele lui Andrei, Ana și Mihai sunt aceleași în toate cadrele (Andrei doarme tot în hanoracul albastru).
- [ ] Toate ecranele au captura corectă (A–J) și nicio captură nu arată butoane cu AI, clasamente, chat, prețuri sau oferte.
- [ ] Niciun text, nicio siglă și nicio marcă generate de Nano Banana; textele T1–T8 sunt puse la montaj, cu diacritice corecte.
- [ ] Vocile sunt la timpii din capitolul 4; N14 e „sKOOLplay.”; K6 e „Învățăm prin joacă!”; nicio voce omenească în afară de
      naratoare.
- [ ] Muzica stă la −12 dB sub voce (−14 dB sub șoapta lui Kooli); clopoțelul de răspuns corect la 0:30,3; acordul final la 1:38,8.
- [ ] Cadrul final: doar sigla sKOOLplay + „Fără reclame, fără străini”; fără sigla sKOOLvers, fără „45 de zile gratuit”, fără
      adresă, fără prețuri.
- [ ] Varianta 9:16 verificată cadru cu cadru (fețe, mâini, ecrane, texte întregi).
- [ ] Ai ales varianta A sau B la cadrul 16 (B doar dacă „🎈 Joacă liberă” e publicată în aplicație).

---

## 7. De verificat de Flavian

Lucruri din script pe care nu le-am schimbat pe tăcute. Am păstrat intenția scriptului și le notez aici ca să hotărăști tu.

1. **Schimbările tale aplicate:** fără sigla sKOOLvers (am scos-o din referințe, din cadrul final și din voce: N14 era
   „sKOOLplay, de la sKOOLvers.” și acum e doar „sKOOLplay.”, 1:35,7 – 1:36,5; rămâne o mică pauză până la replica lui Kooli,
   în care Kooli salută). Replica finală a lui Kooli este „Învățăm prin joacă!” (6 silabe în loc de 7; timpul rămâne
   1:37,5 – 1:38,8, deci Kooli vorbește puțin mai rar). Biblia (`00-biblia-regizorului.md`, „Finalul” și §12) încă scrie că
   cadrul final are și sigla sKOOLvers: trebuie actualizată.
2. **Camera „la ochii lui Kooli” (cadrele 04 și 05):** scriptul spune „camera la 15 cm deasupra mesei, la nivelul ochilor lui
   Kooli”, dar Kooli are 45 cm, deci ochii lui sunt la ~28–30 cm deasupra mesei. Am scris în prompt „la nivelul ochilor lui
   Kooli, chiar deasupra mesei” (am păstrat intenția: camera la ochii lui Kooli).
3. **Unde stă Kooli lângă tabletă, peste umărul lui Andrei:** în cadrul 06 e în **stânga** tabletei, în cadrul 14 în
   **dreapta** (scriptul spune că „a trecut între cadre”). După harta bucătăriei (Kooli între caiet și tabletă), din acest
   unghi el ar trebui să fie în dreapta. Am păstrat scriptul; dacă vrei continuitate perfectă, pune-l în dreapta și la 06.
4. **Cadrul 21 (din spatele canapelei):** privită din spate, Ana (care stă în stânga canapelei) ar trebui să apară în
   **dreapta** cadrului, iar lampa de podea în stânga. Scriptul o pune pe Ana în stânga și lampa în dreapta. Am păstrat
   scriptul (pentru privitor, Ana rămâne mereu în stânga), dar e o „încălcare a axei”; alternativa e să inversezi cele două.
5. **Cadrul 02, imaginea FINAL:** în script, promptul FINAL avea obrajii lui Andrei **umflați**, dar descrierea secundă cu
   secundă spune că la 0:05,5 îi dezumflă și privește iar caietul (asta e ultima imagine). Am făcut FINAL-ul cu obrajii
   dezumflați, ca modelul video să poată arăta umflarea în mijlocul cadrului. Dacă preferi să se termine pe obrajii umflați,
   schimbă în FINAL „have just deflated” cu „are puffed full of air”.
6. **Cadrul 17, lumina lui Kooli:** scriptul spune „pe obrazul drept al lui Mihai”, dar Kooli e în dreapta lui Mihai, deci
   lumina îi cade pe obrazul stâng (cel spre Kooli). Am scris „pe obrazul fiecăruia întors spre Kooli”. Tot în 17, Kooli arată
   spre Andrei cu mâna stângă (peste corp), cum scrie în script; dacă arată ciudat, animatorul poate folosi mâna dreaptă.
7. **Cadrul 08:** ca să se vadă și ecranul (care e întors spre Andrei) și fața lui Andrei, camera trebuie să fie lângă
   tabletă, de partea lui Andrei, cu ecranul văzut foarte oblic. Așa am scris; dacă nu iese, prioritate are ecranul.
8. **Cadrul 27:** scriptul spune că flacăra lui Kooli e „mai mică și mai blândă”; biblia spune că Kooli nu se micșorează. Am
   scris: aceeași mărime, doar lumina mai slabă (−40%).
9. **Lucruri pe care biblia nu le spune și le-am ales eu** (pentru fișele întregi): pantalonii lui Andrei (gri, de trening),
   pantalonii lui Mihai (gri închis), ochii lui Mihai (căprui închis), papucii de casă ai tuturor, nuanța hanoracului lui
   Andrei (albastru-denim #3F6FB5, mai stins decât Kooli, ca să nu se confunde cu el), culorile exacte ale canapelei și
   pernelor, peretele cu rafturi din bucătărie (se vede doar peste umărul lui Andrei) și bufetul din sufragerie (se vede doar
   din spatele canapelei). Schimbă-le dacă ai altă idee, dar **înainte** să generezi fișele.
10. **Andrei doarme în hanoracul albastru** (cadrele 25–29): e regula „costumele nu se schimbă” din biblie, păstrată în script.
    Confirmă că îți place așa.
11. **Textul T5** spune „Raportul zilei de la învățătoare”, iar în aplicație butonul se numește „📝 Raportul zilei de la
    învățător”. Nu e o greșeală de imagine (captura arată ce e în aplicație), dar poate vrei aceeași formă în ambele.
12. **Cadrul 16 B** folosește „🎈 Joacă liberă”, care **nu există încă** în aplicație: se folosește doar dacă e publicată până la
    difuzare; altfel rămâne varianta A.
13. **Referința lui Kooli:** biblia și scriptul spun să atașezi `public/img/mascote/kooli-512.webp`; aici folosim
    `docs/reclame/referinte/kooli.png` (același Kooli, exportat pentru reclame). În `kooli.png`, Kooli are gura deschisă; în
    cadrele în care nu vorbește, promptul cere explicit gura închisă în zâmbet.
