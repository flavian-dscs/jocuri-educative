# ✨ Stilul „Kooli magic”: prompturile pentru Gemini (Veo)

Pentru: **Flavian**. Pornește de la reclama făcută de el (30.12.2026): 80 de secunde, 3D cinematic, Kooli apare dintr-un fulger,
schimbă o clasă plictisită într-una veselă și termină cu un final la apus. Documentul are cinci părți:
1. ce e în reclama lui (ca model);
2. cum lucrezi în Gemini;
3. blocurile de stil și de personaj (le copiezi în fiecare clip);
4. reclama lui, desfăcută în 10 clipuri de 8 s (pentru refacere sau ca model);
5. **promptul-generator**: îl lipești în Gemini (chat text) și Gemini îți scrie singur clipurile pentru orice reclamă nouă în stilul ăsta.

---

## 1. Ce e în reclama ta (rețeta stilului)

| timp | scena | ce o face „magică” |
|---|---|---|
| 0–8 s | noapte, fulgerul lovește acoperișul școlii; o spirală de scântei aurii îl formează pe Kooli | fulger galben, spirală de lumină, ploaie de stele |
| 8–16 s | Kooli pe acoperiș: face cu mâna, face cu ochiul, arată spre școală | stele care sclipesc, apropiere lentă |
| 16–24 s | clasa plictisită: un băiat cască peste „3 + 2”, o fată se uită pe geam | lumină rece, culori stinse |
| 24–32 s | Kooli intră pe ușă; un val de scântei și panglici curcubeu trece peste bănci; cifre 3D plutesc | culorile se încălzesc dintr-odată |
| 32–42 s | la tablă: Cifo, 3 + 2 = 5, „Răspuns corect!”, baloane și stele | explozie de baloane și confetti |
| 42–50 s | toate mascotele pe o scenă în clasă, copiii aplaudă | ghirlande, sclipici |
| 50–56 s | duelul echipelor (roșu și albastru) la tablă, victorie | eșarfe fluturate, confetti |
| 56–66 s | învățătoarea la catedră: carduri transparente plutesc (planul zilei, QR, harta progresului, diploma) și intră în laptop | holograme calde, ea zâmbește cu cana de ceai |
| 66–72 s | acasă, seara: mama și fetița cu tableta; Kooli țâșnește din tabletă | spirală aurie, zbor |
| 72–80 s | apus: școala din sat și școala modernă, mulți copii cu tablete; un arc de fulger devine curcubeu; Kooli zboară în centru | stele care cad, apoi întuneric |

**Formula (de păstrat în orice reclamă nouă):** sosirea magică → problema (fără Kooli, culori reci) → Kooli schimbă totul
(val de lumină, culori calde) → momentul produsului (aplicația pe ecran) → momentul de grup (echipe, mascote) → câștigul
adultului (învățătoare / părinte / director) → acasă → finalul epic, cu 2 secunde de liniște pentru siglă.

---

## 2. Cum lucrezi în Gemini

1. **Unealta.** În aplicația Gemini, opțiunea „Video” (Veo) face clipuri de **8 secunde** cu sunet. Dacă ai acces la **Flow**
   (flow.google), e mai bun pentru reclame: acolo ai **„Ingredients to video”** (atașezi `kooli.png` ca referință și îl păstrează
   la fel în toate clipurile) și **„Frames to video”** (dai imaginea de început și de final). Un clip = un prompt din capitolul 4.
2. **Atașezi mereu `kooli.png`** (din `docs/reclame/referinte/`) la clipurile cu Kooli. Pentru Cifo, `cifo.png`. Pentru alte
   mascote, atașezi poza lor; altfel Veo inventează mascote noi (în reclama ta au apărut câteva care nu sunt ale noastre).
3. **Vocea.** În prompturi cerem **doar muzică și efecte, fără nicio voce**. Vocea lui Kooli (Geo) se face în ElevenLabs și se
   pune la montaj, cu lip-sync doar pe Kooli. Așa vorbește Kooli ca în aplicație, niciodată cu altă voce.
4. **Textele și ecranele aplicației se pun la montaj.** Veo scrie greșit (de exemplu „Răspuns Corect!” cu litere stricate).
   În prompturi ecranele sunt **luminoase și goale**; peste ele pui capturile reale din aplicație. Excepție: cifre mari și
   simple (3 + 2 = 5) ies de obicei bine.
5. **Format.** 16:9. Dacă vrei și TikTok/Reels, păstrează acțiunea importantă în centru (zona 9:16).
6. **Sigla.** Doar **sKOOLplay**, pusă la montaj în ultimele 2 secunde. **Fără sigla sKOOLvers** (decizia ta).
7. **Un clip nu iese?** Nu schimba tot promptul: schimbă o singură propoziție (de exemplu mișcarea camerei) și generează din nou.

---

## 3. Blocurile de copiat

### 3.1 STIL (la începutul fiecărui prompt)
```text
STYLE: premium 3D animated family-film look, like a high-end animated feature commercial; glossy stylised characters, realistic warm environments; cinematic lighting with soft global illumination, volumetric light rays, gentle depth of field, subtle film grain; magical golden sparkles, glowing light trails and twinkling stars as the signature effect; palette of royal blue #1E4FD8, golden yellow #FFC21A, warm cream and light wood; smooth, slow, elegant camera moves; 16:9, 24 fps.
AUDIO: uplifting magical orchestral music with soft chimes and sparkle sound effects; NO voices, NO dialogue, NO narration, NO singing, NO lip movement on anyone.
TEXT: no readable text anywhere except simple large numbers when asked; screens show only soft bright glowing colour, no letters, no logos.
```

### 3.2 KOOLI (în fiecare clip în care apare; atașezi `kooli.png`)
```text
KOOLI (match the attached kooli.png exactly): a friendly glossy royal-blue mascot shaped like a rounded flame or teardrop, three curved flame tips on top with a thin glowing light-blue outline; thick round golden-yellow glasses; big blue eyes with white catch-lights; wide friendly smile; the word "Kooli" in yellow script across his belly; a small gold shield badge on his left chest; blue gloves with yellow cuffs; short blue legs; blue sneakers with yellow laces. He is not real fire: no smoke, no burning. His mouth stays closed in a smile (he does not speak in this clip). Same size in every shot: about as tall as a seated 7-year-old.
```
*(Dacă vrei să fie mic, ca în biblia regizorului, schimbi ultima propoziție cu „about 45 cm tall, as tall as an adult's knee”.
Pelerina roșie din scena de acasă e o alegere a ta; biblia zice „fără pelerină”. Dacă o vrei, o scrii doar în clipul acela.)*

### 3.3 FĂRĂ (la sfârșitul fiecărui prompt)
```text
AVOID: extra mascots not in the references, Kooli changing colour or shape, glasses missing, badge on the wrong side, distorted hands, extra fingers, gibberish text, logos, watermarks, dark or scary mood, violence, red neckerchiefs or uniforms that look like old pioneer uniforms, religious symbols.
```

---

## 4. Reclama ta în 10 clipuri (pentru refacere sau ca model)

Fiecare bloc se lipește întreg: [STIL] + scena + [KOOLI] dacă apare + [FĂRĂ]. Aici sunt scrise doar scenele; la fiecare
pui înainte blocul 3.1, după el 3.2 (dacă e Kooli) și la final 3.3.

**Clipul 1 · Sosirea (0–8 s)** · atașezi `kooli.png`
```text
SCENE: night over a small Romanian town; a two-storey school with warm lit windows in the foreground. A bright golden lightning bolt strikes the flat roof of the school; instead of fire, it becomes a spinning spiral of golden sparks that swirls upward and forms Kooli standing on the roof; the sparks burst outward into hundreds of tiny twinkling stars that float in the night sky.
CAMERA: wide establishing shot, slow push-in toward the roof.
END: Kooli stands on the roof, surrounded by floating stars, looking at the camera.
```

**Clipul 2 · Salutul (8–16 s)** · `kooli.png`
```text
SCENE: the same night roof, stars twinkling around. Kooli waves at the camera, gives a playful wink, then opens one arm to present the school below him with a proud smile. A trail of golden sparkles follows his hand.
CAMERA: medium shot slowly moving closer to a medium close-up.
END: Kooli leaps off the roof leaving a sparkling trail.
```

**Clipul 3 · Clasa plictisită (16–24 s)** · fără Kooli
```text
SCENE: a Romanian primary-school classroom in the morning, wooden desks, a green chalkboard, maps and children's drawings on the walls. The light is cool and slightly grey, colours muted. A 7-year-old boy in a dark sweater leans his head on his hands and yawns over an open workbook with large "3 + 2" printed on the page; a girl with braids stares out of the window; other children look bored.
CAMERA: slow dolly along the desks.
Kooli does NOT appear in this clip.
```

**Clipul 4 · Kooli schimbă clasa (24–32 s)** · `kooli.png`
```text
SCENE: the same classroom. The door opens and Kooli steps in, waves; a wave of golden sparkles and soft rainbow light ribbons flows from his hands across the desks. Wherever the light passes, the room becomes warm and colourful, sunlight pours through the windows, and glowing 3D numbers (3, 2, 5, +) pop up and float above the desks. The bored children sit up, smile and point at the numbers.
CAMERA: start on the door, then pan to follow the wave of light across the room.
END: warm golden classroom full of happy children.
```

**Clipul 5 · Tabla interactivă (32–40 s)** · `kooli.png` + `cifo.png`
```text
SCENE: the front of the classroom with a large interactive whiteboard. On the board, Cifo (match cifo.png: a blue cube mascot with a golden plus sign on top) stands next to large simple numbers "3 + 2 = ?". A smiling teacher with a tablet taps the board; the "?" turns into a big golden "5", and balloons, golden stars and confetti burst out of the board into the room. Kooli stands beside the board and cheers with both arms up. Children clap.
CAMERA: over-the-shoulder from the children toward the board, then a gentle push-in.
```

**Clipul 6 · Mascotele (40–48 s)** · atașezi pozele mascotelor pe care le vrei (cel mult 4–5)
```text
SCENE: the same classroom decorated with colourful bunting; a small improvised stage at the front. Kooli and the attached mascots stand in a row, wave and do a little happy bounce together, while sparkles drift down. Children in the foreground (seen from behind) clap and cheer.
CAMERA: wide shot, slow lateral move.
Only the mascots in the attached images appear; do not invent any other mascots.
```

**Clipul 7 · Duelul echipelor (48–56 s)** · `kooli.png`
```text
SCENE: two teams of children at the interactive whiteboard: one team wears red sport bibs, the other blue sport bibs and blue headbands. The board glows half red, half blue. Both teams answer together, the board bursts with confetti and golden stars; the children jump, high-five and wave small red and blue flags. Kooli floats above them, cheering with both fists in the air. The teacher applauds.
CAMERA: medium-wide, handheld-smooth energy, slight orbit.
```

**Clipul 8 · Învățătoarea (56–64 s)** · `kooli.png`
```text
SCENE: the empty classroom in warm afternoon light. A teacher in a cream cardigan sits at her desk with a laptop and a cup of tea. Translucent glowing cards float in the air around her (a checklist, a QR code, a progress chart with green bars, a diploma with a gold seal; no readable text), then gently fly into the laptop screen one by one. She leans back and smiles, relaxed. Kooli stands next to the laptop and gives a thumbs-up.
CAMERA: slow push-in from medium to medium close-up.
```

**Clipul 9 · Acasă (64–72 s)** · `kooli.png`
```text
SCENE: a cosy living room in the evening, warm lamp light. A mother and her 7-year-old daughter sit on the sofa looking at a tablet. A golden swirl of light rises from the tablet and Kooli flies out of it, does a happy loop in the air leaving a ribbon of sparkles, and waves. The girl claps and laughs, the mother smiles in surprise.
CAMERA: medium shot, slight tilt up to follow Kooli's flight.
```

**Clipul 10 · Finalul (72–80 s)** · `kooli.png`
```text
SCENE: golden-hour sunset over green hills; an old village school with a small bell tower (no cross, no religious symbols) on the left and a modern glass school on the right; a big crowd of happy children holding glowing tablets in front. A golden lightning arc spans the sky and turns into a soft rainbow. Kooli flies in from the right and lands in the centre above the children, opens his arms wide; golden stars rain down.
CAMERA: wide shot, slow push-in; the last 2 seconds hold still with calm empty sky in the upper third (space for the logo).
```

---

## 5. Promptul-generator (pentru reclame noi în stilul ăsta)

Îl lipești într-un **chat text** cu Gemini (nu în modul video), completezi cele 4 rânduri de sus, și Gemini îți dă clipurile
gata de lipit în Veo/Flow, în formatul de mai sus.

```text
You are the director of a premium 3D animated TV commercial. Write the shot list as ready-to-paste prompts for Google Veo (8-second clips, 16:9).

PRODUCT: sKOOLplay, an educational app for Romanian children (fill in which part: school / kindergarten / home / after-school).
AUDIENCE: [who the ad is for, e.g. parents of children aged 6–10]
MAIN MESSAGE: [one sentence, e.g. "children learn by playing, parents see the progress"]
LENGTH: [number] clips of 8 seconds (usually 8 to 10).

Follow this story formula: 1) magical arrival of Kooli (golden lightning or sparkle spiral), 2) the problem shown without Kooli (cool grey light, bored or tired people), 3) Kooli transforms the scene (a wave of golden sparkles and rainbow light ribbons; colours turn warm), 4) the product moment (the app on a screen, with glowing celebration: balloons, stars, confetti), 5) a group moment (teams or friends or family together), 6) the benefit for the adult (time saved, calm, pride), 7) a home moment, 8) an epic golden-hour finale with Kooli flying in and stars raining down; the last 2 seconds hold still with empty sky for the logo.

For EVERY clip write one complete block that contains, in this order:
- the STYLE block below, copied word for word;
- SCENE: place, light, people, what happens second by second, in 3–5 sentences;
- CAMERA: one simple move;
- END: the final image;
- the KOOLI block below, copied word for word, only if Kooli appears; otherwise write "Kooli does NOT appear in this clip.";
- the AVOID block below, copied word for word;
- above the block, one line in Romanian: "Clipul N · titlu · ce atașezi (kooli.png / cifo.png / alte poze)".

Rules: Kooli never speaks in the clips (his voice is added later), nobody speaks, no narration; no readable text, screens only glow; children look 3–10 years old, happy and safe; real Romanian settings (classrooms, flats, village and town schools); no other brands; no religious symbols; no uniforms or red neckerchiefs that look like old pioneer uniforms; nothing scary.

STYLE block:
STYLE: premium 3D animated family-film look, like a high-end animated feature commercial; glossy stylised characters, realistic warm environments; cinematic lighting with soft global illumination, volumetric light rays, gentle depth of field, subtle film grain; magical golden sparkles, glowing light trails and twinkling stars as the signature effect; palette of royal blue #1E4FD8, golden yellow #FFC21A, warm cream and light wood; smooth, slow, elegant camera moves; 16:9, 24 fps.
AUDIO: uplifting magical orchestral music with soft chimes and sparkle sound effects; NO voices, NO dialogue, NO narration, NO singing, NO lip movement on anyone.
TEXT: no readable text anywhere except simple large numbers when asked; screens show only soft bright glowing colour, no letters, no logos.

KOOLI block:
KOOLI (match the attached kooli.png exactly): a friendly glossy royal-blue mascot shaped like a rounded flame or teardrop, three curved flame tips on top with a thin glowing light-blue outline; thick round golden-yellow glasses; big blue eyes with white catch-lights; wide friendly smile; the word "Kooli" in yellow script across his belly; a small gold shield badge on his left chest; blue gloves with yellow cuffs; short blue legs; blue sneakers with yellow laces. He is not real fire: no smoke, no burning. His mouth stays closed in a smile (he does not speak in this clip). Same size in every shot: about as tall as a seated 7-year-old.

AVOID block:
AVOID: extra mascots not in the references, Kooli changing colour or shape, glasses missing, badge on the wrong side, distorted hands, extra fingers, gibberish text, logos, watermarks, dark or scary mood, violence, red neckerchiefs or uniforms that look like old pioneer uniforms, religious symbols.

At the end, add a short list in Romanian: what text and which real app screenshots to put on top in editing, clip by clip, and 1–2 short lines Kooli could say (to be recorded separately).
```

---

## 6. Ce aș schimba față de varianta ta (mici, opționale)

- **Textele generate** de pe tablă și de pe laptop („Răspuns Corect!”, „Victorie echipelor!”, „sKOOLplay - Gata!”) au litere
  stricate pe alocuri: le acoperi la montaj cu capturi reale și cu text curat.
- **Eșarfele roșii la gât** ale echipei roșii seamănă cu cravatele de pionier; bluzele sau vestele de sport colorate sunt mai sigure.
- **Crucea de pe turnul școlii din sat**: dacă vrei reclama neutră pentru toate școlile, turnul rămâne, dar fără cruce.
- **Mascotele de pe scenă**: unele sunt inventate de Gemini; cu pozele mascotelor atașate ies cele adevărate.
