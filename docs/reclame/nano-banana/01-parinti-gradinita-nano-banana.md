# 🍌 Reclama 1 pentru Nano Banana: „Seara cu Maria” (părinții copiilor de grădiniță, 3–6 ani)

Documentul de producție complet pentru reclama 1, gata de copiat. Totul e aici: referințele, fișele personajelor,
decorurile, promptul de început, cele 28 de cadre (START, FINAL, MIȘCARE), vocea, sunetul, montajul și verificările.

- **Sursa:** scriptul `docs/reclame/01-parinti-gradinita.md` și biblia `docs/reclame/00-biblia-regizorului.md`. Nu am
  schimbat nicio replică, niciun timp și niciun cadru; am scris totul complet, ca să meargă fără să deschizi altceva.
- **Durata:** 1:38,5 (98,5 s), **28 de cadre**, 16:9 (1920×1080), cu zona sigură 9:16 (608×1080, în centru) la fiecare cadru.
- **Cine apare:** **Kooli**, **Ana** (mama), **Maria** (5 ani), **Ioana** (educatoarea, doar în cadrul 05).
- **Doar Kooli vorbește în cadru.** Restul textului e al **naratoarei**, din afara cadrului. Oamenii nu mișcă niciodată buzele.
- **Final:** doar sigla **sKOOLplay** și „Fără reclame, fără străini”. **Fără sigla sKOOLvers** (hotărârea ta din
  30.12.2026), fără adresă web, fără „45 de zile gratuit”.
- Titlurile și explicațiile sunt în română; **toate prompturile sunt în engleză**, pentru că Nano Banana și modelele video
  urmează mai bine engleza.

---

## 0. Cum lucrezi (pe scurt)

**Ce face fiecare unealtă, cinstit:**
1. **Nano Banana face doar imagini statice, nu video.** Pentru fiecare cadru faci două imagini: **START** (primul cadru)
   și **FINAL** (ultimul cadru).
2. **FINAL-ul îl faci cu START-ul atașat.** Așa locul, lumina, hainele și fețele rămân aceleași. Blocul FINAL începe cu
   „Use the attached START image…”.
3. **Mișcarea o face un model imagine→video** (de exemplu **Veo** sau **Kling**): îi dai START ca primul cadru, FINAL ca
   ultimul cadru și lipești blocul **MIȘCARE**. Blocul MIȘCARE e doar pentru modelul video, nu pentru Nano Banana.
4. **Vocile se înregistrează separat**, în **ElevenLabs** (naratoarea și Kooli). Modelul video nu trebuie să scoată niciun
   sunet: dacă scoate, îl oprești.
5. **Sincronizarea buzelor (lip-sync) se face DOAR pe Kooli**, în cadrele 11, 15, 16, 17, 18, 19 și 23, pe replicile lui.
   Pe oameni nu faci niciodată lip-sync. Atenție: uneltele de lip-sync sunt făcute pentru fețe de oameni și pot să nu
   „vadă” gura lui Kooli (n-are nas). Dacă nu merge, lași mișcarea gurii din clipul video (în blocul MIȘCARE scrie exact
   când vorbește) și potrivești replica la montaj.
6. **Textele, siglele și ecranele aplicației se pun la montaj, niciodată nu se generează.** În imagini, toate ecranele
   (telefon, tabletă) sunt **verzi**; peste ele pui capturile reale (C1–C14, lista la capitolul 5).

**Ordinea de lucru:**
1. Deschizi **o conversație nouă în Nano Banana doar pentru reclama 1**. Nu amesteci reclamele în aceeași conversație.
2. Lipești **Promptul de început** (capitolul 2), o singură dată, cu `kooli.png` atașat.
3. Generezi **fișele personajelor** (Ana, Maria, Ioana), **fișa recuzitei** și **planurile decorurilor** (capitolul 1).
   Le salvezi cu numele scrise acolo. Le alegi pe cele mai bune: de ele depind toate cadrele.
4. Generezi **cadrele în ordine**, 01 → 28: START, verifici, FINAL, verifici. La fiecare cerere atașezi exact fișierele de
   la „Atașează”.
5. Faci **clipurile video** (MIȘCARE), cadru cu cadru.
6. Înregistrezi **vocile** (capitolul 4), faci **lip-sync doar pe Kooli**, apoi **montajul** (capitolul 5).

**Sfaturi practice:**
- **Câte imagini atașezi:** varianta **Nano Banana Pro** primește multe referințe deodată; varianta simplă lucrează cel
  mai sigur cu cam **3 imagini**. Dacă trebuie să alegi, ordinea e: imaginea START (la FINAL) → `kooli.png` → fișa
  personajului principal din cadru → planul decorului → recuzita.
- **Formatul:** dacă unealta are buton de format, alege **16:9** (scrie și în prompt).
- **Nano Banana nu are câmp separat de „negative”.** De aceea lista „Do not include” e la finalul fiecărui bloc: o
  lași acolo.
- **Lungimea clipurilor:** modelele video fac de obicei clipuri de 5 sau 8 secunde. Cadrele noastre au 2,5–5 s: dacă
  modelul întinde acțiunea pe 5 s, la montaj accelerezi clipul până la durata cadrului (de exemplu 5 s → 3,5 s) sau îl tai.
  Lip-sync-ul pe Kooli îl faci **după** ce ai potrivit viteza.
- **Dacă o imagine iese greșit:** nu o „repari” cu încă un mesaj lung. Ceri din nou cu același bloc, eventual cu o
  propoziție în plus la început (de exemplu: „The badge must be on the viewer's right.”).
- **Numele fișierelor:** `c01-start.png`, `c01-final.png`, `c01-video.mp4`… Așa le găsești ușor la montaj.

---

## 1. Ce încarci înainte (referințe)

### 1.1 Fișierele care există deja (în `docs/reclame/referinte/`)

| Fișier | Ce e | Când îl atașezi |
|---|---|---|
| `kooli.png` | **Kooli**, referința oficială (descrierea completă e mai jos) | la **promptul de început** și la **fiecare cadru cu Kooli**: 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 23, 28; plus la fișa opțională a lui Kooli |
| `sigla-skoolplay.png` | sigla **sKOOLplay** (Kooli într-un triunghi galben + scrisul „sKOOLplay”) | **niciodată în Nano Banana**; doar la montaj, în cadrul 28 |
| `semn-skoolplay.png` | semnul sKOOLplay, fără scris | nu se folosește în reclama aceasta |
| `cifo.png`, `labo.png`, `poni.png` | alte mascote sKOOLplay | **nu le atașa** în reclama aceasta (dacă le atașezi, apar în imagine) |

**Kooli, exact cum arată în `kooli.png`** (ca să știi ce verifici): flacără albastru regal, lucioasă, ca de cauciuc moale,
în formă de ou rotunjit; în vârf, trei limbi de flacără care se curbează spre **stânga-sus** (una mare și două mai mici
pe partea stângă), cu un contur subțire albastru-deschis care luminează; ochelari rotunzi, aurii, cu ramă groasă; ochi
mari albaștri cu câte două puncte albe de lumină; sprâncene mici albastru-închis; zâmbet larg cu limbă roz; pe burtă
„Kooli” scris de mână, galben, cu o linie sub nume; **insigna-scut aurie pe pieptul lui stâng = în dreapta ta**, deasupra
literelor „oli”; mănuși albastre cu patru degete și manșete galbene; teniși albaștri cu talpă și șireturi galbene. În
referință stă cu mâna dreaptă în șold și arată cu arătătorul mâinii stângi spre dreapta ta.

### 1.2 Ce generezi tu o singură dată (și atașezi apoi la cadre)

| Fișier de salvat | Ce e | Când îl atașezi |
|---|---|---|
| `fisa-ana.png` | fișa Anei (față, trei sferturi, profil, spate, prim-plan) | cadrele 01, 02, 03, 04, 06, 07, 08, 09, 10, 21, 24, 26 |
| `fisa-maria.png` | fișa Mariei | cadrele 05, 06, 07, 08, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27 |
| `fisa-ioana.png` | fișa Ioanei | cadrul 05 |
| `recuzita.png` | telefonul, tableta, suportul, cana cu creioane, vițelul de pluș, prosopelul, coșul, pătura | cadrele 02, 03, 06, 07, 08, 09, 10, 14, 24, 25, 27 |
| `plan-gradinita.png` | grădinița goală, la 17:25 | cadrele 01, 02, 04, 05, 06 |
| `plan-strada.png` | trotuarul gol | cadrul 07 |
| `plan-sufragerie.png` | sufrageria goală, larg | cadrele 08, 09, 10, 21 |
| `plan-masa.png` | colțul cu măsuța, la înălțimea ochilor Mariei | cadrele 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23 |
| `plan-dormitor.png` | dormitorul gol, noaptea | cadrele 24, 25, 26, 27 |
| `kooli-fisa.png` (opțional) | fișa lui Kooli din mai multe unghiuri | doar dacă iese perfectă (vezi mai jos) |
| `cNN-start.png` | imaginea START a fiecărui cadru | la FINAL-ul aceluiași cadru |

**Fișa Anei** (nu atașezi nimic; salvezi ca `fisa-ana.png`):
```text
Create a character turnaround sheet in a 3D animated family-feature-film style (feature-film quality, soft global illumination, soft rounded shapes, stylised family-film proportions with a slightly larger head and expressive eyes, not photorealistic). One single character shown five times side by side on a plain light-grey (#E6E6E6) seamless background, evenly lit with soft studio light, no shadows on the background: (1) full body front view, (2) full body three-quarter view facing left, (3) full body side profile facing left, (4) full body back view, (5) a head-and-shoulders close-up from the front. The same height, the same proportions and the same clothes in every view. Neutral relaxed standing pose, arms slightly away from the body so the hands are visible (five fingers each). ANA : a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. Warm, kind, ordinary, not a model. MOUTH RULE: her lips are closed in a gentle smile in every view; no teeth. Do not include: open mouth, teeth, text, letters, labels, numbers, logos, brand names, jewellery, religious symbols, photorealism, extra fingers, any other character. Reply with the image only, 16:9.
```

**Fișa Mariei** (nu atașezi nimic; salvezi ca `fisa-maria.png`):
```text
Create a character turnaround sheet in a 3D animated family-feature-film style (feature-film quality, soft global illumination, soft rounded shapes, stylised family-film proportions with a larger head and big expressive eyes, not photorealistic). One single character shown five times side by side on a plain light-grey (#E6E6E6) seamless background, evenly lit with soft studio light: (1) full body front view, (2) full body three-quarter view facing left, (3) full body side profile facing left, (4) full body back view (both pigtails visible), (5) a head-and-shoulders close-up from the front. The same height, the same proportions and the same clothes in every view. Neutral relaxed standing pose, hands visible (five fingers each). MARIA : a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos. Cheerful and curious, a real five-year-old, not a doll. MOUTH RULE: her lips are closed in a smile in every view; no teeth. Do not include: open mouth, teeth, text, letters, labels, numbers, logos, brand names, prints on the dress other than white polka dots, religious symbols, photorealism, extra fingers, any other character. Reply with the image only, 16:9.
```

**Fișa Ioanei** (nu atașezi nimic; salvezi ca `fisa-ioana.png`):
```text
Create a character turnaround sheet in a 3D animated family-feature-film style (feature-film quality, soft global illumination, soft rounded shapes, stylised family-film proportions with a slightly larger head and expressive eyes, not photorealistic). One single character shown five times side by side on a plain light-grey (#E6E6E6) seamless background, evenly lit with soft studio light: (1) full body front view, (2) full body three-quarter view facing left, (3) full body side profile facing left, (4) full body back view (the loose bun visible), (5) a head-and-shoulders close-up from the front. The same height, the same proportions and the same clothes in every view. Neutral relaxed standing pose, hands visible (five fingers each). IOANA : a 29-year-old Romanian kindergarten teacher, warm and calm; blond hair in a loose bun, thin metal-framed glasses, a light lilac cardigan over a plain white top, grey trousers, comfortable flat shoes; a plain blank name badge with no writing pinned on the cardigan. Warm and calm, ordinary, not a model. MOUTH RULE: her lips are closed in a gentle smile in every view; no teeth. Do not include: open mouth, teeth, text or letters on the name badge, any writing, labels, numbers, logos, brand names, religious symbols, photorealism, extra fingers, any other character. Reply with the image only, 16:9.
```

**Fișa recuzitei** (salvezi ca `recuzita.png`):
```text
Create a props reference sheet in a 3D animated family-feature-film style (feature-film quality, soft global illumination, soft rounded shapes, not photorealistic), all objects neatly arranged with space between them on a plain light-grey (#E6E6E6) seamless background, evenly lit, no labels: (1) a smartphone with no brand and no logo in a plain light-blue case, shown from the front with its screen a plain flat bright chroma-key green (#00B140) and from the back; (2) a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo, shown from the front with its screen a plain flat bright chroma-key green (#00B140) and from the back; (3) a small simple light-wood tablet stand; (4) a white ceramic mug full of coloured pencils; (5) a soft brown-and-white plush toy calf; (6) a small folded yellow towel; (7) a small woven laundry basket; (8) a folded yellow blanket. MOUTH RULE: there are no characters on this sheet, so nobody is talking. Do not include: text, letters, numbers, labels, logos, brand names, user interface on the screens, people, mascots, photorealism. Reply with the image only, 16:9.
```

**Fișa lui Kooli (opțională)**: atașezi `kooli.png`. O păstrezi **doar** dacă insigna e în dreapta ta în fața și în trei
sferturi, ochelarii și flacăra sunt identice. Dacă ceva diferă, o arunci și folosești doar `kooli.png`. Salvezi ca
`kooli-fisa.png` și o poți atașa lângă `kooli.png` în cadrele în care Kooli e din profil sau din spate (15, 21).
```text
Using the attached kooli.png as the exact and only design reference, create a character turnaround sheet of this same character in the same 3D animated style, on a plain light-grey (#E6E6E6) seamless background, evenly lit: (1) front view, (2) three-quarter view, (3) side profile, (4) back view, and three head close-ups: closed-mouth smile, mouth open as if talking, winking with his left eye. Do not redesign anything. KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. In the front and three-quarter views the gold shield badge is on the viewer's right, above the "Kooli" lettering; in the back view there is no lettering and no badge. MOUTH RULE: this sheet has no humans; Kooli's mouth is closed in a smile except in the one 'talking' close-up. Do not include: humans, any text other than "Kooli" on his belly, labels, numbers, logos, hair, ears, nose, clothes, five-fingered gloves, the badge on the viewer's left, real fire, smoke. Reply with the image only, 16:9.
```

**Planurile decorurilor** (fiecare decor gol, o dată; le alegi pe cele mai frumoase):

`plan-gradinita.png`:
```text
ESTABLISHING PLATE for ad 01 ("Seara cu Maria"): the kindergarten at golden hour. This is an EMPTY set with no people and no characters, used only as a reference so the place looks identical in every shot. STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli. FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the centre of the set. Nothing important outside that column. SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. CAMERA: wide establishing view, 24 mm lens, camera height 1.4 m, standing on the pavement just outside the open gate, frontal, looking along the paved path towards the building; the light-wood front door is on the right side of the building, at the end of the path; deep focus. LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation. MOUTH RULE: there are no characters in this plate, so nobody is talking. Do not include: people, children, Kooli or any mascot, text, letters, numbers, signs, logos, brand names, user interface or readable content on screens, religious symbols, real fire, smoke, photorealism. Reply with the image only, 16:9.
```

`plan-strada.png`:
```text
ESTABLISHING PLATE for ad 01 ("Seara cu Maria"): the sidewalk on the way home. This is an EMPTY set with no people and no characters, used only as a reference so the place looks identical in every shot. STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli. FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the centre of the set. Nothing important outside that column. SET: a quiet Romanian residential sidewalk at golden hour in early autumn: low apartment blocks painted cream and pastel colours, trees with orange leaves, fallen leaves on the pavement that rustle underfoot, no shop signs, no writing, no cars in focus, no other people. CAMERA: side view parallel to the sidewalk, 50 mm lens, camera height 1.1 m, as if on a rail; the sidewalk runs from left to right across the frame; deep-ish focus. LIGHTING: key = low golden-hour sun behind the characters, 3600 K, a strong warm golden rim around their hair and shoulders; fill = warm soft bounce from the front; long shadows towards the camera; time 17:35, early autumn. COLOUR GRADE: warm golden-hour grade, glowing backlight, creamy highlights, soft lifted shadows. MOUTH RULE: there are no characters in this plate, so nobody is talking. Do not include: people, children, Kooli or any mascot, text, letters, numbers, signs, logos, brand names, user interface or readable content on screens, religious symbols, real fire, smoke, photorealism. Reply with the image only, 16:9.
```

`plan-sufragerie.png`:
```text
ESTABLISHING PLATE for ad 01 ("Seara cu Maria"): the living room. This is an EMPTY set with no people and no characters, used only as a reference so the place looks identical in every shot. STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli. FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the centre of the set. Nothing important outside that column. SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing. On the coffee table, next to the mug, stands an empty small light-wood tablet stand. CAMERA: wide view, 28 mm lens, camera height 1.2 m, facing the sofa from the coffee table side: the window on the left, the floor lamp on the right, the sofa in the middle ground, the low white coffee table in the foreground. LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10. COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling. MOUTH RULE: there are no characters in this plate, so nobody is talking. Do not include: people, children, Kooli or any mascot, text, letters, numbers, signs, logos, brand names, user interface or readable content on screens, religious symbols, real fire, smoke, photorealism. Reply with the image only, 16:9.
```

`plan-masa.png`:
```text
ESTABLISHING PLATE for ad 01 ("Seara cu Maria"): the coffee-table corner, at a five-year-old's eye level. This is an EMPTY set with no people and no characters, used only as a reference so the place looks identical in every shot. STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli. FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the centre of the set. Nothing important outside that column. SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. CAMERA: medium view, 35 mm lens, camera height 0.75 m (a kneeling child's eye level), looking at the low white coffee table: the tablet on its stand in the centre with its screen a plain flat bright chroma-key green (#00B140) facing slightly towards the left of the frame, the mug of coloured pencils on the right of the table, free space on the table to the right of the tablet (where Kooli will stand) and free space on the rug on the left (where Maria will kneel). LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent. MOUTH RULE: there are no characters in this plate, so nobody is talking. Do not include: people, children, Kooli or any mascot, text, letters, numbers, signs, logos, brand names, user interface or readable content on screens, religious symbols, real fire, smoke, photorealism. Reply with the image only, 16:9.
```

`plan-dormitor.png`:
```text
ESTABLISHING PLATE for ad 01 ("Seara cu Maria"): the child's bedroom at night. This is an EMPTY set with no people and no characters, used only as a reference so the place looks identical in every shot. STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli. FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the centre of the set. Nothing important outside that column. SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects. CAMERA: medium-wide view, 35 mm lens, camera height 0.9 m, facing the bed from the side of the room where the door is (the door is behind the camera): the bed in the centre, the nightstand on the right, the window with cream curtains on the left; the tablet on the nightstand has its screen a plain flat bright chroma-key green (#00B140). LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00. COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary. MOUTH RULE: there are no characters in this plate, so nobody is talking. Do not include: people, children, Kooli or any mascot, text, letters, numbers, signs, logos, brand names, user interface or readable content on screens, religious symbols, real fire, smoke, photorealism. Reply with the image only, 16:9.
```

### 1.3 Ce trebuie să aduci tu (nu sunt în proiect)

- **Capturile reale din aplicație C1–C14**, pentru ecranele verzi (lista completă, cu ce trebuie să se vadă, e la
  capitolul 5). Se fac pe **serverul de test**, cu comutatoarele **`GRADINITA`** și **`ACASA_MICI`** pornite, într-o zi de
  **luni**, **după ora 18:00**. Unde merg la montaj: C1 în cadrele 02–03, C2 în 03, C3 în 06, C4a–c în 09, C5 în 10, C6 în
  11–13, C7 și C8 în 13, C9a în 15, C9b în 16, C9c în 17, C10 în 18, C11 în 20, C12 în 22–23, C13 în 24, C14 în 25.
- **Vocea naratoarei** (ElevenLabs, femeie 35–40 de ani) și **replicile lui Kooli** (din aplicație sau din ElevenLabs, cu
  vocea lui Kooli). Detaliile la capitolul 4.
- **Muzica** (originală sau dintr-o bibliotecă fără drepturi) și efectele.
- **Sigla sKOOLvers NU se folosește** în această reclamă (hotărârea ta): nu trebuie să trimiți niciun fișier pentru ea.

---

## 2. Promptul de început (lipește o dată, la începutul conversației)

Îl lipești **o singură dată**, ca prim mesaj în conversația nouă pentru reclama 1, cu `kooli.png` atașat. Dacă Nano
Banana răspunde cu o imagine sau cu un text scurt, nu contează: de acum înainte trimiți fișele, planurile și cadrele.

```text
SESSION BRIEF for a 3D animated advertisement, "Seara cu Maria" (ad 01). Read this once and apply it to every image I ask for in this conversation. I will then send one prompt per image; each prompt is complete on its own, and this brief is the rulebook behind all of them.

WHAT WE ARE MAKING: 28 shots of a 98-second advert for Romanian parents of kindergarten children (ages 3-6). An ordinary day: a mother picks up her daughter from kindergarten at golden hour, they walk home, and in the evening the little girl plays a gentle learning app on a tablet with Kooli, a friendly blue flame mascot who comes out of the screen; then bedtime. For every shot I will ask for a START frame and then a FINAL frame; the FINAL frame always keeps everything from the START frame except the changes I list.

ART STYLE AND RENDERING: a modern 3D animated family feature film, feature-film quality, like a high-end animation studio production, but never copy any existing film, studio character or brand. Soft rounded shapes; stylised family-film proportions (slightly larger heads, big expressive eyes, soft hands); clearly animated, NOT photorealistic. Physically based rendering, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, believable soft fabrics (knitted sweater, cotton dress), warm light-wood and matte painted surfaces, gentle film-like depth of field, very light film grain. Every image must look like a frame from the same film.

PALETTE (hex): Kooli royal blue #1E4FD8; Kooli glow light blue #7FD3FF; golden yellow #FFC21A (Kooli's glasses, lettering, cuffs, soles; Maria's dress); warm light wood #D8B48A; cream #F4EBDD; sage green #9CAF88 (Ana's sweater); light lilac #CDB8E0 (Ioana's cardigan); light grey #CFCFCF (sofa, tablet frame); deep dusk blue #1B2A4A (window in the evening); chroma-key green #00B140 (screens only). No neon, no aggressive red anywhere.

CAMERA LANGUAGE: I describe each frame like a real film camera: shot size (wide, medium, medium close-up, close-up, insert, over-the-shoulder), lens in millimetres (24 mm wide to 85 mm tele, full-frame equivalent), camera height in metres, angle (frontal, three-quarter, side, high angle) and the start or end position of the camera move. Respect them: a 24 mm frame is wide with depth, an 85 mm frame is tight with a soft background. Children's scenes are filmed at the child's eye level.

LIGHTING PHILOSOPHY: always motivated, soft and warm. Golden-hour exteriors: low sun 3600-3800 K from frame left or behind, open-sky fill 6500 K, golden rims on hair. Evening living room: the floor lamp 3200 K from frame right is the key, the window on the left gives a weak cool 7000-7500 K dusk fill. Night bedroom: night lamp 2700 K, weak blue moonlight 6500 K, warm hallway 3000 K. Kooli's signature light: whenever Kooli is near a child, a soft blue (#7FD3FF) rim light touches the side of the child's face nearest to him. Screens never throw green light on skin; any screen glow is added later.

KOOLI (identical in every image; I attach kooli.png, follow it exactly): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. He stands on tables and floors at his true 45 cm size. He enters and leaves the tablet only through a 0.6-second swirl of blue and golden-yellow sparks coming out of the screen. Never the variant with a bow or eyelashes; no cape in this ad.

THE HUMANS (same faces and clothes in every image; I attach their character sheets): ANA: a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA: a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos. IOANA: a 29-year-old Romanian kindergarten teacher, warm and calm; blond hair in a loose bun, thin metal-framed glasses, a light lilac cardigan over a plain white top, grey trousers, comfortable flat shoes; a plain blank name badge with no writing pinned on the cardigan. Ioana appears only at the kindergarten door. All of them are ordinary, warm Romanian people, not models, in the same 3D style as Kooli. Clothes never change; at bedtime Maria is under a light-blue blanket pulled up to her chin, so her dress is hidden.

PLACES: (1) a small Romanian kindergarten at 17:25 in early autumn: cream two-storey building, light-wood door with no sign, low fence painted yellow, light blue and mint, paved path, wooden bench, two orange-leaved trees. (2) A quiet residential sidewalk with low pastel apartment blocks and orange trees, no shop signs. (3) A warm living room at 18:10: light-grey sofa with yellow cushions and a folded yellow blanket, round cream rug, low white coffee table with a mug of coloured pencils on its right side and a small light-wood tablet stand, warm floor lamp on the right, plants, window on the left with deep blue dusk. (4) A cosy child's bedroom at 20:00: light-wood bed, light-blue blanket, brown-and-white plush calf, light-wood nightstand on the right with a night lamp, cream curtains on the left, white door to a warm hallway. (5) A clean cream end-card background with golden sparkles. Props: a smartphone with no brand and no logo in a plain light-blue case; a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo. Every screen is a plain flat bright chroma-key green (#00B140) with no text and no interface; the real app screens are added in editing.

THE ABSOLUTE MOUTH RULE: only Kooli's mouth ever moves or opens, and only in the shots where he talks. Every human keeps the lips closed in every image: closed-lip smiles, silent laughs with closed lips, no teeth, no speaking shapes, no singing, no shouting, no talking gestures (no raised explaining finger). Humans may smile, laugh silently, nod, point, clap, hug, wave and look amazed. When the narrator speaks, nobody in the frame is talking and all mouths, Kooli's included, are closed.

NEVER IN ANY IMAGE: text, letters, numbers, subtitles, captions, watermarks; logos or brand names of any kind (phones, tablets, clothes, toys, shops, buildings); user interface on screens; real people or likenesses of real people; religious symbols or religious holidays; rankings, scoreboards, points, stars, trophies or timers; blood, violence, danger, scary shadows, children crying with sadness; strangers near the child; real fire, smoke or burning; other mascots. The only lettering allowed is the word "Kooli" on Kooli's belly, exactly as in the reference.

FORMAT: always 16:9 landscape, 1920x1080. The film will also be cropped to vertical 9:16 for phones: a central column of 608x1080 (x=656 to x=1264). In every frame keep the important things (Kooli's face, the child's face and hands, the tablet or phone screen) inside that central column, as each prompt specifies.

HOW TO REPLY: reply only with the image, no text, no questions, no explanations. If something in a prompt seems to conflict with this brief, follow this brief (especially the mouth rule and the badge side).
```

---

## 3. Cadrele

Fiecare cadru are trei blocuri de copiat: **START**, **FINAL** și **MIȘCARE**. Fiecare bloc merge singur: nu trimite la alte blocuri și nu are bucăți de completat. Lucrezi strict în ordine: 01, 02, 03…

### Cadrul 01 · 0:00,0 – 0:03,5 (3,5 s) · „Poarta grădiniței”

**Pe scurt:** Ana așteaptă la poarta grădiniței, în lumina aurie de 17:25.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Ce a făcut azi copilul meu la grădiniță?” · 0:00,6 – 0:03,4

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** Ana, în picioare lângă poartă, pe axa centrală (cap–picioare în fereastra verticală).

**Atașează la START:** `plan-gradinita.png`, `fisa-ana.png`  
**Atașează la FINAL:** `c01-start.png`, `plan-gradinita.png`, `fisa-ana.png`  
**Salvează ca:** `c01-start.png`, `c01-final.png`, apoi clipul `c01-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 01 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:00,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana standing by the gate, head to toe. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ana stands by the open gate of the fence, small in the frame (full body, head to toe), exactly on the vertical centre line, the gate and fence in the lower third. The building fills the background; its light-wood front door is on the right side of the building, at the end of the paved path. Ana's body is turned three-quarters towards frame right, her face visible in three-quarter view, looking at the door. She holds a smartphone with no brand and no logo in a plain light-blue case in her right hand by her hip (screen towards her leg, not visible); her left hand hangs relaxed; her weight is on both feet. Calm, slightly expectant expression. A few yellow leaves are falling.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed and relaxed, the hint of a soft closed-lip smile; she is not speaking.

CAMERA: wide establishing shot, 24 mm lens, camera height 1.4 m, frontal and level; this is the START position of a slow 30 cm dolly-in; deep focus with only a gentle softening of the far trees.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here).

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Ana exactly on the vertical centre line, head to toe inside the central 9:16 column; gate and fence in the lower third; the door on the right half of the building; the two orange trees framing the left and right edges.

MOOD: quiet, warm anticipation at the end of a kindergarten day.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, other people, children, signs, writing on the building, cars.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 01 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:03,5 in the ad.

Use the attached START image of this shot (c01-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: the camera is 30 cm closer (slightly tighter, Ana still full body); Ana's weight is on her left leg; her eyebrows are slightly raised and she has a gentle closed-lip smile. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana standing by the gate, head to toe. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ana stands by the gate on the centre line, weight on her left leg, the phone still in her right hand by her hip, left hand relaxed at her side, looking at the kindergarten door on the right with slightly raised, eager eyebrows and a gentle closed-lip smile. Leaves still falling.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed in a gentle smile; she is not speaking.

CAMERA: same 24 mm lens, height 1.4 m, frontal; END position of the 30 cm dolly-in.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here).

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: as in START, slightly tighter; Ana still head to toe inside the central 9:16 column.

MOOD: quiet, warm anticipation at the end of a kindergarten day.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, other people, children, signs, writing on the building, cars.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 01 (ad 01) - VIDEO, image-to-video. First frame: c01-start.png. Last frame: c01-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow, steady dolly-in of 30 cm across the whole shot.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-0.4 s: the clip starts on the START image (the fade from black is done in editing)
- 0.6-1.8 s: Ana shifts her weight onto her left leg, eyes on the door
- 1.8-2.3 s: she tucks a strand of hair behind her ear with her left hand, then lowers the hand
- at 2.2 s: she blinks once
- 2.6-3.4 s: she raises her eyebrows slightly, eager
- 3.4-3.5 s: a soft closed-lip smile
- the whole time: yellow leaves drift down slowly the whole time

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Ce a făcut azi copilul meu la grădiniță?” · 0:00,6 – 0:03,4
- 🎵 **Muzică și efecte:** 0:00,0 ambient: păsărele, frunze care foșnesc. Muzica intră la 0:00,0 (ukulele + xilofon, 92 BPM) și coboară la −12 dB la 0:00,6, sub narator.
- 🖼️ **Pe ecran / compoziție:** Intrare din negru 0:00,0 – 0:00,4. Fără text în 16:9.
- 💬 **Subtitrare (varianta 9:16):** S01 (doar în 9:16): „Ce a făcut azi copilul meu la grădiniță?” · 0:00,6 – 0:03,4

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: Ana, în picioare lângă poartă, pe axa centrală (cap–picioare în fereastra verticală).
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Ușa grădiniței și clădirea nu au nicio firmă, nicio inscripție.

---
### Cadrul 02 · 0:03,5 – 0:06,5 (3,0 s) · „Telefonul vibrează”

**Pe scurt:** Telefonul Anei vibrează; ea îl ridică și zâmbește curioasă.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Orice părinte vrea să știe.” · 0:03,7 – 0:05,9

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** fața Anei și telefonul, în centru.

**Atașează la START:** `fisa-ana.png`, `plan-gradinita.png`, `recuzita.png`  
**Atașează la FINAL:** `c02-start.png`, `fisa-ana.png`, `plan-gradinita.png`, `recuzita.png`  
**Salvează ca:** `c02-start.png`, `c02-final.png`, apoi clipul `c02-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 02 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:03,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face and the phone. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Here the set is only a soft, out-of-focus background: the colourful fence and the orange trees.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Medium close-up of Ana (head to waist) in three-quarter view from the left, her body angled towards frame right. She holds a smartphone with no brand and no logo in a plain light-blue case in her right hand at waist height, its screen dark (switched off) and facing up towards her. She looks past the camera towards the kindergarten door off-screen right, calm and attentive.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed, relaxed and neutral; she is not speaking.

CAMERA: medium close-up, 50 mm lens, camera at Ana's eye level (1.55 m), three-quarter angle from the left; START position, before a slight tilt-down; focus on Ana's eyes, background soft (f/2.8 look).

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). The sun from the left, behind her, makes a warm golden rim on her hair; no green light on her face.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Ana's face in the upper half and the phone near the bottom, both inside the central 9:16 column.

MOOD: curiosity: a message has just arrived.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 02 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:06,5 in the ad.

Use the attached START image of this shot (c02-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: the phone is now raised to chest height and held in both hands, its screen lit plain bright green; Ana looks down at it with slightly raised eyebrows and a curious closed-lip smile; the camera has tilted down slightly. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face and the phone. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Here the set is only a soft, out-of-focus background: the colourful fence and the orange trees.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ana holds the phone with both hands at chest height, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin. She looks down at it, head tilted slightly towards it, eyebrows slightly raised, a curious closed-lip smile.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed in a curious smile; she is not speaking.

CAMERA: same 50 mm lens at eye level, tilted down slightly to include the phone at chest height; focus on her face and the phone.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). The sun from the left, behind her, makes a warm golden rim on her hair; no green light on her face.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Ana's face and the phone at chest height inside the central 9:16 column.

MOOD: curiosity: a message has just arrived.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 02 (ad 01) - VIDEO, image-to-video. First frame: c02-start.png. Last frame: c02-final.png.

CLIP LENGTH: the shot lasts 3.0 seconds. If the model cannot make a 3.0-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.0 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: very subtle handheld drift; a slight tilt down at 1.3 s, following the phone.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-0.5 s: Ana looks towards the door off-screen right
- at 0.5 s: the phone buzzes with a tiny double shake and its screen lights up green
- 0.8-1.3 s: her eyes drop to the phone, her eyebrows lift slightly, her head tilts towards it
- 1.3-2.0 s: she raises the phone to chest height and takes it in both hands
- 2.5-3.0 s: a curious closed-lip smile

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Orice părinte vrea să știe.” · 0:03,7 – 0:05,9
- 🎵 **Muzică și efecte:** 0:04,0 vibrație scurtă dublă, moale; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde, de la 0:04,0: captura C1 (rândul notificării „🌙 Ziua lui Maria la grădiniță”), urmărită pe ecran (tracking). Fără alt text. Lumina caldă a ecranului pe față se pune tot la montaj.
- 💬 **Subtitrare (varianta 9:16):** S02: „Orice părinte vrea să știe.” · 0:03,7 – 0:05,9

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fața Anei și telefonul, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.

---
### Cadrul 03 · 0:06,5 – 0:10,5 (4,0 s) · „Raportul de seară pe telefon”

**Pe scurt:** Peste umărul Anei: deschide notificarea și derulează raportul educatoarei.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Educatoarea vă trimite raportul zilei: ce au făcut,” · 0:06,7 – 0:10,5 (continuă în cadrul 04)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** ecranul telefonului, în centru.

**Atașează la START:** `fisa-ana.png`, `recuzita.png`  
**Atașează la FINAL:** `c03-start.png`, `fisa-ana.png`, `recuzita.png`  
**Salvează ca:** `c03-start.png`, `c03-final.png`, apoi clipul `c03-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 03 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:06,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the phone screen. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Here the set is only a very blurred background: the path and the fence far behind.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Over-the-shoulder close shot from behind Ana's right shoulder: her two hands hold a smartphone with no brand and no logo in a plain light-blue case tilted about 25 degrees towards the camera; its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin. Her right thumb hovers just above the screen. A blurred strand of her chestnut hair at the left edge of the frame; the sleeve and shoulder of her sage-green sweater in the soft foreground. Her face is NOT visible.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana's face is not in frame; if any part of it shows, her lips are closed.

CAMERA: close shot, 85 mm lens, over the right shoulder at 1.45 m, looking down onto the phone; shallow depth of field (f/2): screen and thumb sharp, hair and shoulder soft; START of a 5 cm push-in.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). Warm sun from the left falls on her hands; no strong reflections on the screen.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: the phone screen exactly in the centre of the frame, inside the 9:16 column.

MOOD: attentive and intimate: reading something personal about her child.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, visible face, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 03 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:10,5 in the ad.

Use the attached START image of this shot (c03-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: the camera is 5 cm closer; her right thumb rests on the lower part of the green screen after scrolling up. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the phone screen. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Here the set is only a very blurred background: the path and the fence far behind.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same over-the-shoulder framing, a little closer: her right thumb rests, still, on the lower part of the plain bright green screen after scrolling. Her face is not visible.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana's face is not in frame; her lips are closed.

CAMERA: same 85 mm over-the-shoulder, end of the 5 cm push-in.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). Warm sun from the left falls on her hands; no strong reflections on the screen.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: the phone screen in the centre of the 9:16 column.

MOOD: attentive and intimate: reading something personal about her child.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, visible face, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 03 (ad 01) - VIDEO, image-to-video. First frame: c03-start.png. Last frame: c03-final.png.

CLIP LENGTH: the shot lasts 4.0 seconds. If the model cannot make a 4.0-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 4.0 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow push-in of 5 cm.

ACTION TIMELINE (seconds from the start of the shot):
- at 0.5 s: her right thumb taps the screen once
- at 0.9 s: (the page changes: done in compositing, nothing changes in the image)
- 2.0-3.5 s: the thumb scrolls slowly upwards
- 3.5-4.0 s: the thumb stops; the phone stays still
- the whole time: her shoulder rises and falls gently with her breathing

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Educatoarea vă trimite raportul zilei: ce au făcut,” · 0:06,7 – 0:10,5 (continuă în cadrul 04)
- 🎵 **Muzică și efecte:** 0:07,0 clic moale; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C1 (0:06,5 – 0:07,4), apoi C2 (cardul „🌙 Ziua de azi la grădiniță”, cu textul raportului), derulat odată cu degetul. Tăietură simplă.
- 💬 **Subtitrare (varianta 9:16):** S03: „Educatoarea vă trimite raportul zilei: ce au făcut,” · 0:06,7 – 0:10,5

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: ecranul telefonului, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Fața Anei nu apare.

---
### Cadrul 04 · 0:10,5 – 0:15,0 (4,5 s) · „Ana citește și zâmbește”

**Pe scurt:** Prim-plan: Ana citește raportul, zâmbește ușurată și ridică privirea spre ușă.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…două întrebări pentru drumul spre casă și un joc de cinci minute.” · 0:10,5 – 0:15,0

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** fața Anei, în centru.

**Atașează la START:** `fisa-ana.png`, `plan-gradinita.png`  
**Atașează la FINAL:** `c04-start.png`, `fisa-ana.png`, `plan-gradinita.png`  
**Salvează ca:** `c04-start.png`, `c04-final.png`, apoi clipul `c04-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 04 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:10,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Here the set is only a soft warm background: the fence and the autumn leaves.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Close-up of Ana's face from the front, slightly from below: she is reading a phone held just below the bottom edge of the frame (the phone itself is not visible). Her eyes look down at it, attentive; eyebrows neutral.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed, neutral; she is not speaking and not reading aloud.

CAMERA: close-up (head and shoulders), 65 mm lens, camera slightly below eye level (1.45 m), frontal, locked; START of a very slow 5 cm push-in; focus on her eyes, background very soft.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). Warm sunset light from the left on her cheek, soft fill from the right; a faint warm (not green) glow on her chin from the phone below.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Ana's face centred inside the 9:16 column, eyes on the upper third line.

MOOD: relief and joy: she knows what her child did today.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, phone visible in frame, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 04 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:15,0 in the ad.

Use the attached START image of this shot (c04-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Ana now looks up and towards the right of the frame with a wide closed-lip smile, cheeks lifted, eyebrows relaxed, shoulders slightly lower; the camera is 5 cm closer. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Here the set is only a soft warm background: the fence and the autumn leaves.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ana has lifted her eyes and head and looks towards the right of the frame (where the kindergarten door is opening), with a wide closed-lip smile, cheeks lifted, eyebrows relaxed, shoulders a little lower after a relieved exhale.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: a wide smile with lips pressed together, no teeth; she is not speaking.

CAMERA: same 65 mm close-up, end of the 5 cm push-in.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). Warm sunset light from the left on her cheek, soft fill from the right; a faint warm (not green) glow on her chin from the phone below.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Ana's face centred inside the 9:16 column, gaze towards frame right.

MOOD: relief and joy: she knows what her child did today.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, phone visible in frame, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 04 (ad 01) - VIDEO, image-to-video. First frame: c04-start.png. Last frame: c04-final.png.

CLIP LENGTH: the shot lasts 4.5 seconds. If the model cannot make a 4.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 4.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: very slow push-in of 5 cm, otherwise locked.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-1.1 s: Ana reads, her eyes moving left to right
- 1.1-2.3 s: her eyebrows rise slowly: a pleasant surprise
- at 1.5 s: she blinks once
- 2.3-3.1 s: her closed-lip smile widens, cheeks lift
- 3.1-3.7 s: her shoulders drop slightly with a gentle exhale through the nose
- 3.7-4.5 s: she lifts her eyes and head towards the right of the frame

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…două întrebări pentru drumul spre casă și un joc de cinci minute.” · 0:10,5 – 0:15,0
- 🎵 **Muzică și efecte:** 0:14,4 clanța ușii și pași mici, grăbiți (punte spre cadrul 05); muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Fără text. Tăietură pe privire: Ana se uită spre dreapta → cadrul 05.
- 💬 **Subtitrare (varianta 9:16):** S04: „două întrebări pentru drumul spre casă și un joc de cinci minute.” · 0:10,5 – 0:15,0

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fața Anei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.

---
### Cadrul 05 · 0:15,0 – 0:18,5 (3,5 s) · „Ioana la ușă, Maria aleargă”

**Pe scurt:** Educatoarea Ioana deschide ușa; Maria își vede mama și aleargă spre ea; Ioana face cu mâna.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Cu sKOOLplay, tot pe telefon aflați…” · 0:15,5 – 0:18,5 (continuă în cadrul 06)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** Maria, care pornește în fugă (centru); Ioana în ușă, în marginea stângă a ferestrei verticale.

**Atașează la START:** `fisa-ioana.png`, `fisa-maria.png`, `plan-gradinita.png`  
**Atașează la FINAL:** `c05-start.png`, `fisa-ioana.png`, `fisa-maria.png`, `plan-gradinita.png`  
**Salvează ca:** `c05-start.png`, `c05-final.png`, apoi clipul `c05-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 05 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:15,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria in the centre; Ioana in the doorway at the left edge of the column. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. The light-wood front door is open inwards; through it a bright, warm hallway with a colourful coat rack (no writing) and a small threshold.

CHARACTERS IN FRAME: IOANA (match the attached Ioana character sheet exactly): a 29-year-old Romanian kindergarten teacher, warm and calm; blond hair in a loose bun, thin metal-framed glasses, a light lilac cardigan over a plain white top, grey trousers, comfortable flat shoes; a plain blank name badge with no writing pinned on the cardigan. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ioana stands in the open doorway on the left side of the frame (medium-full shot, full body visible), holding Maria's left hand with her right hand. Maria stands in the centre on the threshold, full body, facing the camera, looking out towards the path (her mother is just off-screen right), about to spot her. Ioana looks calm and kind.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ioana: lips closed in a warm smile; she is not speaking and not calling out. Maria: lips closed in a smile; she is not shouting.

CAMERA: medium-full shot, 35 mm lens, camera at 1.2 m on the path (Ana's position), facing the door; START position of a pan to the right; focus on Maria and Ioana.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). Warm 3200 K light from inside the hallway spills through the door onto both of them; outside, the low 3800 K sun from the left; a golden rim on Maria's pigtails.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Maria in the centre of the 9:16 column; Ioana in the doorway at the left edge of the column.

MOOD: pure joy of the reunion.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Ioana talking, Maria shouting, other children, other adults, signs, writing.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 05 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:18,5 in the ad.

Use the attached START image of this shot (c05-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria has run out of the doorway and is now near the right edge of the frame, mid-stride, arms open, pigtails flying, wide closed-lip smile; Ioana stays in the doorway, her left hand on the door frame, her right hand raised in a goodbye wave; the camera has panned right. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria in the centre; Ioana in the doorway at the left edge of the column. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. The light-wood front door is open inwards; through it a bright, warm hallway with a colourful coat rack (no writing) and a small threshold.

CHARACTERS IN FRAME: IOANA (match the attached Ioana character sheet exactly): a 29-year-old Romanian kindergarten teacher, warm and calm; blond hair in a loose bun, thin metal-framed glasses, a light lilac cardigan over a plain white top, grey trousers, comfortable flat shoes; a plain blank name badge with no writing pinned on the cardigan. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ioana stands in the doorway, now towards the left of the frame after the pan, her left hand resting on the door frame and her right hand raised in a goodbye wave, head tilted slightly to the right, warm closed-lip smile, eyes on Ana off-screen right. Maria runs along the paved path towards the right edge of the frame, mid-stride, both arms open wide, pigtails flying, a wide closed-lip smile of joy.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ioana: lips closed in a warm smile; not speaking. Maria: a wide smile with lips pressed together; not shouting.

CAMERA: same 35 mm lens at 1.2 m, END of the pan to the right, following Maria.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). Warm 3200 K light from inside the hallway spills through the door onto both of them; outside, the low 3800 K sun from the left; a golden rim on Maria's pigtails.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Maria centre-right inside the 9:16 column, mid-run; Ioana at the left edge of the column.

MOOD: pure joy of the reunion.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Ioana talking, Maria shouting, other children, other adults, signs, writing.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 05 (ad 01) - VIDEO, image-to-video. First frame: c05-start.png. Last frame: c05-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: locked at first, then a pan to the right following Maria from 0.8 s.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-0.4 s: Ioana holds Maria's hand in the open doorway
- 0.4-0.8 s: Maria spots her mother off-screen right: eyes widen, eyebrows up, wide closed-lip smile
- 0.8-1.2 s: Maria lets go of Ioana's hand and starts running to the right, arms opening
- 1.2-2.4 s: Ioana raises her right hand and waves twice, head tilted, warm closed-lip smile
- 2.4-3.0 s: Ioana rests her left hand on the door frame
- 3.0-3.5 s: Ioana lowers her right hand; Maria runs out of the frame on the right
- the whole time: Maria's pigtails bounce with every step

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Cu sKOOLplay, tot pe telefon aflați…” · 0:15,5 – 0:18,5 (continuă în cadrul 06)
- 🎵 **Muzică și efecte:** 0:15,0 ușa scârțâie moale; pași mici pe pavaj de la 0:15,8; 0:16,0 muzica urcă puțin (glockenspiel), rămâne sub narator.
- 🖼️ **Pe ecran / compoziție:** Tăietură simplă; fără text.
- 💬 **Subtitrare (varianta 9:16):** S05 (prima jumătate): „Cu sKOOLplay, tot pe telefon aflați…” · de la 0:15,5

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ioana seamănă cu fișa ei.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: Maria, care pornește în fugă (centru); Ioana în ușă, în marginea stângă a ferestrei verticale.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Ioana are ochelarii subțiri, cocul blond, cardiganul mov deschis și ecusonul fără scris.
- [ ] Ioana NU mișcă buzele (nu spune „la revedere”).

---
### Cadrul 06 · 0:18,5 – 0:22,0 (3,5 s) · „Îmbrățișarea și notificarea „a plecat””

**Pe scurt:** Maria sare în brațele mamei; pe telefonul din mâna Anei vine notificarea „a plecat”.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…când a ajuns, când a plecat și cu cine.” · 0:18,5 – 0:21,6

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** îmbrățișarea: fețele lor și telefonul din mâna Anei, în centru.

**Atașează la START:** `fisa-ana.png`, `fisa-maria.png`, `plan-gradinita.png`, `recuzita.png`  
**Atașează la FINAL:** `c06-start.png`, `fisa-ana.png`, `fisa-maria.png`, `plan-gradinita.png`, `recuzita.png`  
**Salvează ca:** `c06-start.png`, `c06-final.png`, apoi clipul `c06-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 06 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:18,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the hug: both faces and the phone in Ana's hand. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Camera on the paved path; the kindergarten door in the blurred background is now closed; Ioana is no longer visible.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: On the paved kindergarten path, Ana crouches in the centre (medium shot) with her arms opening, holding a smartphone with no brand and no logo in a plain light-blue case in her right hand, screen dark. Maria runs in from the left side of the frame towards her, arms open, pigtails flying.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed in a happy smile. Maria: a wide smile with lips pressed together. Neither is speaking.

CAMERA: medium shot, 50 mm lens, low camera at 0.9 m; START of a slow 10-degree arc to the left; focus on Ana.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). A warm golden rim light on both of them; no green light on skin.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: Ana centred in the 9:16 column; Maria entering at the left edge of the column.

MOOD: warmth, safety, reunion.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Ioana, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 06 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:22,0 in the ad.

Use the attached START image of this shot (c06-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Ana and Maria are now in a tight hug in the centre, both with eyes closed and closed-lip smiles; Ana's right hand on Maria's back holds the phone with its screen facing the camera, lit plain bright green; the camera has arced 10 degrees to the left. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the hug: both faces and the phone in Ana's hand. Nothing important outside that column.

SET: a small Romanian kindergarten in early autumn at 17:25: a cream-coloured two-storey building with a light-wood front door with no sign and no writing anywhere on the building; a low wooden fence painted in yellow, light-blue and mint sections with an open gate; a paved path from the gate to the door; a small wooden bench on the right of the path; two trees with orange and yellow leaves; a few yellow leaves on the path and slowly falling. No other people, no cars, no signs. Camera on the paved path; the kindergarten door in the blurred background is now closed; Ioana is no longer visible.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ana, crouching, hugs Maria tightly in the centre: Maria's arms around Ana's neck, her cheek on Ana's shoulder, her feet back on the ground; Ana's left hand on the back of Maria's head, her right hand on Maria's back holding the phone with its screen facing the camera: its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin. Both have their eyes closed with happy closed-lip smiles.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: closed-lip smile, eyes closed. Maria: wide closed-lip smile, eyes closed. Neither is speaking.

CAMERA: same 50 mm lens at 0.9 m, END of the 10-degree arc to the left; focus on their faces and the phone.

LIGHTING: key = low golden-hour sun from frame left, 3800 K, warm, soft-edged, long shadows falling to the right; fill = open sky, 6500 K, soft, from above; rim = warm golden backlight on the hair; time of day 17:25, early autumn. No blue light (Kooli is not here). A warm golden rim light on both of them; no green light on skin.

COLOUR GRADE: warm golden-hour grade, creamy highlights, lifted soft shadows, gentle orange-and-teal separation.

COMPOSITION: both faces and the phone inside the central 9:16 column.

MOOD: warmth, safety, reunion.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Ioana, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 06 (ad 01) - VIDEO, image-to-video. First frame: c06-start.png. Last frame: c06-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow arc of 10 degrees to the left.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-0.3 s: Ana crouches with open arms; Maria runs in from the left
- 0.3-0.7 s: Maria jumps into Ana's arms, her feet leaving the ground a little
- 0.7-1.5 s: they hug; Ana's right hand with the phone settles on Maria's back, screen towards the camera
- at 1.5 s: the phone screen lights up
- 1.9-2.3 s: Ana glances at the phone over Maria's shoulder, then closes her eyes happily
- 2.7-3.1 s: Ana rubs Maria's back once

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…când a ajuns, când a plecat și cu cine.” · 0:18,5 – 0:21,6
- 🎵 **Muzică și efecte:** 0:20,0 un „ding” moale de notificare; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde, de la 0:20,0: captura C3 (notificarea „👋 Maria a plecat de la grădiniță”, cu ora și cu cine, exact cum o arată demo-ul; nu se scrie de mână).
- 💬 **Subtitrare (varianta 9:16):** S05 (a doua jumătate): „…când a ajuns, când a plecat și cu cine.” · până la 0:21,6

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: îmbrățișarea: fețele lor și telefonul din mâna Anei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.

---
### Cadrul 07 · 0:22,0 – 0:27,0 (5,0 s) · „Pe drum: rățușca”

**Pe scurt:** Pe trotuar, Ana o „întreabă” din priviri ce a făcut; Maria mimează o rățușcă; Ana râde fără sunet.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Iar la «Ce ați făcut azi?», răspunsul nu mai e «nimic».” · 0:22,1 – 0:26,5

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** Ana și Maria împreună, în centru (Maria mai aproape de cameră).

**Atașează la START:** `fisa-ana.png`, `fisa-maria.png`, `plan-strada.png`, `recuzita.png`  
**Atașează la FINAL:** `c07-start.png`, `fisa-ana.png`, `fisa-maria.png`, `plan-strada.png`, `recuzita.png`  
**Salvează ca:** `c07-start.png`, `c07-final.png`, apoi clipul `c07-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 07 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:22,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana and Maria together, Maria in front. Nothing important outside that column.

SET: a quiet Romanian residential sidewalk at golden hour in early autumn: low apartment blocks painted cream and pastel colours, trees with orange leaves, fallen leaves on the pavement that rustle underfoot, no shop signs, no writing, no cars in focus, no other people.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Side tracking view: Ana and Maria walk hand in hand from left to right along the sidewalk, full body. Ana is on the left (further from the camera), Maria on the right and slightly closer to the camera. Ana's right hand holds Maria's left hand; Ana's left hand holds a smartphone with no brand and no logo in a plain light-blue case at waist height, screen not visible. Both walk relaxed, mid-step, looking ahead.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed, gentle smile. Maria: lips closed in a smile. Neither is speaking.

CAMERA: medium-wide side tracking shot, 50 mm lens on a rail parallel to the sidewalk, camera height 1.1 m; the camera moves at walking speed (about 1 m/s) and keeps them centred; focus on both.

LIGHTING: key = low golden-hour sun behind the characters, 3600 K, a strong warm golden rim around their hair and shoulders; fill = warm soft bounce from the front; long shadows towards the camera; time 17:35, early autumn.

COLOUR GRADE: warm golden-hour grade, glowing backlight, creamy highlights, soft lifted shadows.

COMPOSITION: both of them together inside the central 9:16 column, Maria in front.

MOOD: playful, tender and funny.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Maria quacking with an open mouth, puffed cheeks, cars, shop signs, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 07 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:27,0 in the ad.

Use the attached START image of this shot (c07-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria has let go of Ana's hand and crouches a little like a duckling, looking up at Ana with big eyes and a closed-lip smile; Ana laughs silently with squeezed eyes, raised shoulders and her left hand (with the phone) on her chest. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana and Maria together, Maria in front. Nothing important outside that column.

SET: a quiet Romanian residential sidewalk at golden hour in early autumn: low apartment blocks painted cream and pastel colours, trees with orange leaves, fallen leaves on the pavement that rustle underfoot, no shop signs, no writing, no cars in focus, no other people.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: On the same sidewalk, side view: Maria has let go of Ana's hand and crouches a little, knees bent, fists tucked under her armpits like little wings, making herself small like a duckling, looking up at Ana with big eyes, eyebrows up and a closed-lip smile. Ana laughs silently: eyes squeezed, shoulders raised, her left hand with the phone pressed to her chest, mouth closed.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: a silent laugh with lips closed, no teeth. Maria: closed-lip smile, cheeks NOT puffed, not quacking.

CAMERA: same 50 mm side tracking shot at 1.1 m; the camera has slowed with them.

LIGHTING: key = low golden-hour sun behind the characters, 3600 K, a strong warm golden rim around their hair and shoulders; fill = warm soft bounce from the front; long shadows towards the camera; time 17:35, early autumn.

COLOUR GRADE: warm golden-hour grade, glowing backlight, creamy highlights, soft lifted shadows.

COMPOSITION: both inside the central 9:16 column.

MOOD: playful, tender and funny.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Maria quacking with an open mouth, puffed cheeks, cars, shop signs, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 07 (ad 01) - VIDEO, image-to-video. First frame: c07-start.png. Last frame: c07-final.png.

CLIP LENGTH: 5 seconds; the action below fills the whole clip.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: tracking alongside them at walking speed (about 1 m/s), keeping them centred.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-0.6 s: they walk hand in hand from left to right
- 0.6-1.6 s: Ana glances at her phone, then looks down at Maria with raised eyebrows and a tilted head: a silent question
- 1.6-2.8 s: Maria lets go, tucks her fists under her armpits and flaps her elbows like duck wings (4 flaps), waddling three steps with her toes turned out
- 2.8-3.4 s: Maria crouches small like a duckling, looking up at Ana with big eyes
- 3.4-4.2 s: Ana laughs silently: shoulders up, eyes squeezed, left hand to her chest
- 4.2-5.0 s: Maria takes Ana's hand again and they walk on
- the whole time: pigtails swing; leaves rustle under their feet

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Iar la «Ce ați făcut azi?», răspunsul nu mai e «nimic».” · 0:22,1 – 0:26,5
- 🎵 **Muzică și efecte:** Pași și frunze care foșnesc; trei note pizzicato jucăușe pe pașii de rățușcă la 0:23,6 / 0:24,0 / 0:24,4; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Tăietură simplă; fără text.
- 💬 **Subtitrare (varianta 9:16):** S06: „Iar la «Ce ați făcut azi?», răspunsul nu mai e «nimic».” · 0:22,1 – 0:26,5 (în subtitrare cu ghilimele românești „…”)

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: Ana și Maria împreună, în centru (Maria mai aproape de cameră).
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Maria nu deschide gura și nu umflă obrajii când imită rățușca.

---
### Cadrul 08 · 0:27,0 – 0:30,5 (3,5 s) · „Acasă: zona părintelui”

**Pe scurt:** Acasă, pe canapea, Ana scrie PIN-ul pe tabletă; Maria apare curioasă de după spătar.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Acasă, dumneavoastră hotărâți: câte minute pe zi,” · 0:27,5 – 0:30,5 (continuă în cadrul 09)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** fața Anei, tableta și capul Mariei de după spătar, în centru.

**Atașează la START:** `fisa-ana.png`, `fisa-maria.png`, `plan-sufragerie.png`, `recuzita.png`  
**Atașează la FINAL:** `c08-start.png`, `fisa-ana.png`, `fisa-maria.png`, `plan-sufragerie.png`, `recuzita.png`  
**Salvează ca:** `c08-start.png`, `c08-final.png`, apoi clipul `c08-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 08 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:27,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face, the tablet and (later) Maria's head behind the sofa back. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ana sits in the centre of the light-grey sofa (medium shot, from the knees up), a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo resting on her knees, held with both hands, its screen turned slightly away from the camera (its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin). She looks down at the tablet, concentrated, a light smile, her right index finger raised over the screen. The sofa back on Ana's right side (the viewer's left) is empty: Maria is hidden behind the sofa and not visible yet. The folded yellow blanket on the armrest.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed, a light concentrated smile; she is not speaking.

CAMERA: medium shot, 35 mm lens, camera at 1.0 m, frontal to the sofa; START of a slow 10 cm dolly to the left; focus on Ana.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: Ana's face and the tablet in the centre of the 9:16 column, with free space above the sofa back on Ana's right (the viewer's left), still inside the column, where Maria will pop up.

MOOD: complicity: mum is in charge, Maria can't wait.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, readable numbers, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 08 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:30,5 in the ad.

Use the attached START image of this shot (c08-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria's head and hands have popped up above the sofa back on Ana's right side (the viewer's left), chin resting on her hands, big eyes, wide closed-lip smile; Ana has turned her head towards Maria and winks with her left eye, closed-lip smile; the camera has moved 10 cm to the left. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face, the tablet and (later) Maria's head behind the sofa back. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Ana sits on the sofa with the tablet on her knees, her head turned to her right towards Maria, winking with her left eye, a closed-lip smile. Maria, standing behind the sofa, shows only her head and hands above the sofa back on Ana's right side (the viewer's left), her chin resting on her hands, big eyes on the tablet, eyebrows up, a wide closed-lip smile.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: closed-lip smile while winking. Maria: a wide smile with lips pressed together. Neither is speaking.

CAMERA: same 35 mm lens at 1.0 m, end of the 10 cm dolly to the left.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: Ana's face, the tablet and Maria's head all inside the central 9:16 column.

MOOD: complicity: mum is in charge, Maria can't wait.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, readable numbers, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 08 (ad 01) - VIDEO, image-to-video. First frame: c08-start.png. Last frame: c08-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow dolly of 10 cm to the left.

ACTION TIMELINE (seconds from the start of the shot):
- 0.4-1.3 s: Ana taps the screen four times with her right index finger (at 0.4, 0.7, 1.0 and 1.3 s), entering a PIN
- 1.0-1.5 s: Maria pops up behind the sofa back, chin on her hands, big eyes
- 2.0-2.6 s: Maria bounces on her toes twice (her head rises and drops)
- 2.8-3.1 s: Ana turns her head towards Maria and smiles with closed lips
- 3.1-3.5 s: Ana winks with her left eye

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Acasă, dumneavoastră hotărâți: câte minute pe zi,” · 0:27,5 – 0:30,5 (continuă în cadrul 09)
- 🎵 **Muzică și efecte:** 4 atingeri moi pe sticlă (0:27,4 / 0:27,7 / 0:28,0 / 0:28,3); muzica trece pe pian cald, la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde (abia se vede): ecranul PIN-ului din aplicația de familie, fără cifre lizibile. Tăietură simplă.
- 💬 **Subtitrare (varianta 9:16):** S07 (prima jumătate): „Acasă, dumneavoastră hotărâți: câte minute pe zi,” · de la 0:27,5

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fața Anei, tableta și capul Mariei de după spătar, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.

---
### Cadrul 09 · 0:30,5 – 0:34,0 (3,5 s) · „Setările: minute, joacă liberă, ora de culcare”

**Pe scurt:** De sus, pe tabletă: Ana alege 10 minute, joaca liberă și ora de culcare 20:00.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…ce poate alege singură și ora de culcare.” · 0:30,5 – 0:34,0

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** ecranul tabletei, în centru.

**Atașează la START:** `fisa-ana.png`, `recuzita.png`, `plan-sufragerie.png`  
**Atașează la FINAL:** `c09-start.png`, `fisa-ana.png`, `recuzita.png`, `plan-sufragerie.png`  
**Salvează ca:** `c09-start.png`, `c09-final.png`, apoi clipul `c09-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 09 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:30,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing. Here only a small part of the set is visible from above: Ana's lap on the sofa and the edge of a yellow cushion.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Top-down insert at about 70 degrees onto a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying on Ana's knees: her blue jeans and the hem of her sage-green sweater around it, the edge of a yellow sofa cushion at the frame edge. its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin. Her left hand steadies the left edge of the tablet; her right index finger hovers above the upper part of the screen. No face visible.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible; if any part of Ana's face showed, her lips would be closed.

CAMERA: insert, 50 mm lens, camera above looking down at about 70 degrees, almost perpendicular to the screen; START of a slow 5 cm drift to the right; focus on the screen and the finger.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10. The warm lamp light from the right falls on her hand; no reflections on the screen.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: the tablet screen centred inside the 9:16 column.

MOOD: calm, deliberate parental control.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, visible face, readable screen content, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 09 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:34,0 in the ad.

Use the attached START image of this shot (c09-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: her right index finger now touches the lower right part of the green screen; the camera has drifted 5 cm to the right. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing. Here only a small part of the set is visible from above: Ana's lap on the sofa and the edge of a yellow cushion.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same top-down insert: her right index finger touches the lower right part of the plain bright green screen; her left hand still steadies the tablet edge. No face visible.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible; nobody is talking.

CAMERA: same 50 mm top-down insert, end of the 5 cm drift to the right.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10. The warm lamp light from the right falls on her hand; no reflections on the screen.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: the tablet screen centred inside the 9:16 column.

MOOD: calm, deliberate parental control.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, visible face, readable screen content, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 09 (ad 01) - VIDEO, image-to-video. First frame: c09-start.png. Last frame: c09-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow drift of 5 cm to the right.

ACTION TIMELINE (seconds from the start of the shot):
- at 0.3 s: the index finger taps the upper part of the screen
- 1.3-1.6 s: the finger scrolls up
- at 1.6 s: it taps the middle of the screen (a toggle)
- 2.5-2.8 s: it scrolls again
- at 2.8 s: it taps the lower right part
- the whole time: the left hand stays still on the tablet edge

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…ce poate alege singură și ora de culcare.” · 0:30,5 – 0:34,0
- 🎵 **Muzică și efecte:** 3 clicuri moi (0:30,8, 0:32,1, 0:33,3); muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde, pe rând: C4a „Minute pe zi” cu „10 min” ales, C4b „Joaca liberă” pornită, C4c „🌙 Ora de culcare” cu „de la 20:00” ales; schimbările se fac pe derularea degetului. Capturile sunt decupate: nu se vede nimic despre Premium (nici steluța ⭐ de la 15 și 20 de minute, nici rândul despre Premium).
- 💬 **Subtitrare (varianta 9:16):** S07 (a doua jumătate): „ce poate alege singură și ora de culcare.” · până la 0:34,0

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: ecranul tabletei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Fața Anei nu apare.

---
### Cadrul 10 · 0:34,0 – 0:36,5 (2,5 s) · „Tableta trece la Maria”

**Pe scurt:** Ana apasă „Deschideți pentru Maria” și îi dă tableta; Maria o pune pe suport și așteaptă.

**Cine vorbește și replica exactă:**
- — (nicio replică; doar muzica)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** mâinile și tableta, în centru; fața Mariei la sfârșit.

**Atașează la START:** `fisa-ana.png`, `fisa-maria.png`, `plan-sufragerie.png`, `recuzita.png`  
**Atașează la FINAL:** `c10-start.png`, `fisa-ana.png`, `fisa-maria.png`, `plan-sufragerie.png`, `recuzita.png`  
**Salvează ca:** `c10-start.png`, `c10-final.png`, apoi clipul `c10-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 10 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:34,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the hands and the tablet; Maria's face at the end. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing. On the low white coffee table: the mug of coloured pencils on its right side and a small empty light-wood tablet stand.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Medium shot in the living room: Ana sits on the left side of the sofa with a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo on her knees, its screen angled so the camera sees it (its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin); her right index finger is tapping it once. Maria kneels on the round cream rug on the right, next to the low white coffee table, looking at Ana and the tablet eagerly, hands on her knees.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: closed-lip smile. Maria: a wide smile with lips pressed together. Neither is speaking.

CAMERA: medium shot, 35 mm lens, camera at 0.8 m; START of a pan to the right following the tablet; focus on the hands and the tablet.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: Ana's hands and the tablet in the centre of the 9:16 column, Maria at its right edge.

MOOD: anticipation: now it is Maria's turn.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli before the sparks, readable screen, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 10 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:36,5 in the ad.

Use the attached START image of this shot (c10-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria now kneels at the coffee table with the tablet standing on the small wooden stand facing her, her hands on her knees, looking at it eagerly; Ana is in the soft background on the sofa; the camera has panned right. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the hands and the tablet; Maria's face at the end. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing. On the low white coffee table: the mug of coloured pencils on its right side and a small empty light-wood tablet stand.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Maria kneels on the rug at the low white coffee table, three-quarter view; the tablet stands on the small light-wood stand on the table with its screen facing her (the camera sees its plain light-grey back at an angle); her hands on her knees, eagerly looking at it, eyebrows up, a wide closed-lip smile. Ana sits on the sofa in the soft background on the left, smiling with closed lips.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Maria: wide closed-lip smile. Ana: closed-lip smile. Neither is speaking.

CAMERA: same 35 mm lens at 0.8 m, END of the pan to the right.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: Maria's face and the tablet inside the central 9:16 column.

MOOD: anticipation: now it is Maria's turn.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli before the sparks, readable screen, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 10 (ad 01) - VIDEO, image-to-video. First frame: c10-start.png. Last frame: c10-final.png.

CLIP LENGTH: the shot lasts 2.5 seconds. If the model cannot make a 2.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 2.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: pan to the right following the tablet.

ACTION TIMELINE (seconds from the start of the shot):
- at 0.0 s: Ana taps the screen once
- 0.4-0.8 s: Ana turns the tablet away from the camera and holds it out with both hands to the right
- 0.8-1.3 s: Maria reaches up with both hands and takes it
- 1.3-1.4 s: Ana withdraws her hands
- 1.6-2.0 s: Maria sets the tablet on the small wooden stand on the coffee table, screen facing her
- 2.0-2.5 s: Maria puts her hands on her knees and looks at the screen, eager

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** — (nicio replică; doar muzica)
- 🎵 **Muzică și efecte:** 0:34,0 clic moale; muzica urcă la −8 dB (nu e voce), apoi revine la −12 dB la 0:36,4.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde la 0:34,0: C5 (butonul „🧸 Deschideți pentru Maria”); când tableta se întoarce spre Maria, ecranul nu se mai vede.
- 💬 **Subtitrare (varianta 9:16):** — (fără subtitrare)

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: mâinile și tableta, în centru; fața Mariei la sfârșit.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Tableta stă pe suportul mic de lemn, cu ecranul spre Maria, la final.

---
### Cadrul 11 · 0:36,5 – 0:40,0 (3,5 s) · „Kooli iese din tabletă”

**Pe scurt:** Un vârtej de scântei iese din ecran și devine Kooli, care o salută pe Maria.

**Cine vorbește și replica exactă:**
- KOOLI (în cadru): „Bună seara! Bine ai venit!” · 0:37,5 – 0:39,6

**Buzele cui se mișcă:** Kooli. **Zona sigură 9:16:** Kooli și fața Mariei, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c11-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c11-start.png`, `c11-final.png`, apoi clipul `c11-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 11 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:36,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli and Maria's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Two-shot at child eye level: Maria kneels on the rug on the left at the low white coffee table, three-quarter towards the camera, hands on her knees, looking at the tablet that stands on the small light-wood stand in the centre of the table, its screen facing her (its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin; seen at an angle). A swirl of tiny blue and golden-yellow sparks is just starting to spiral out of the screen. Maria's eyes are wide and her eyebrows are rising. The mug of coloured pencils on the right side of the table. Kooli himself is NOT visible yet. Ana is not in this shot.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Maria's lips are closed (amazed, eyes wide). Kooli is not visible yet.

CAMERA: two-shot, 35 mm lens, camera at Maria's eye level (0.75 m); START of a slow 10 cm dolly-in; focus on Maria and the tablet; the sofa softly blurred behind.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. The sparks give a first hint of blue light on Maria's right cheek.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Maria's face and the tablet inside the central 9:16 column; the empty space to the right of the tablet, where Kooli will appear, also inside the column.

MOOD: wonder and delight: the magic moment.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli's body or face (he is not in this frame), Ana, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 11 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:40,0 in the ad.

Use the attached START image of this shot (c11-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Kooli now stands on the coffee table to the right of the tablet, facing Maria, both arms open wide in welcome, mouth open mid-word, floating 2 cm above the table; Maria has her hands clasped under her chin with a wide closed-lip smile; a soft blue rim light from Kooli on her right cheek; the sparks are gone; the camera is 10 cm closer. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli and Maria's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Kooli stands on the low white coffee table to the right of the tablet, facing Maria in three-quarter view to the camera (so his face, his glasses, the "Kooli" lettering and the gold badge on his left chest are visible), both arms open wide in welcome, his mouth open mid-word, floating 2 cm above the table, flame tips flickering. Maria kneels on the left, leaning back slightly, her hands clasped under her chin, eyes wide on Kooli, eyebrows up, a wide closed-lip smile with lifted cheeks; a soft blue rim light from Kooli on her right cheek.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is open mid-word; Maria's lips are closed in a wide smile.

CAMERA: same 35 mm lens at 0.75 m, end of the 10 cm dolly-in.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. Kooli's signature soft blue (#7FD3FF) rim light on Maria's right cheek.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Kooli and Maria's face inside the central 9:16 column.

MOOD: wonder and delight: the magic moment.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Ana, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 11 (ad 01) - VIDEO, image-to-video. First frame: c11-start.png. Last frame: c11-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: slow dolly-in of 10 cm.

ACTION TIMELINE (seconds from the start of the shot):
- 0.2-0.8 s: a 0.6-second swirl of blue and golden-yellow sparks spirals out of the green screen
- 0.4-0.8 s: Maria raises her eyebrows, her eyes widen, she leans back about 5 cm; mouth closed
- 0.8-1.0 s: the sparks become Kooli standing on the table to the right of the tablet, facing Maria; his flame flickers
- 1.0-2.1 s: Kooli raises his right glove and waves while talking
- 2.1-3.1 s: Kooli opens both arms wide, still talking
- 3.1-3.5 s: Kooli stops talking, closed-mouth smile, floats 2 cm above the table
- 3.2-3.5 s: Maria clasps her hands under her chin with a wide closed-lip smile, cheeks up
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Only Kooli's mouth moves, and only while he talks (1.0-3.1 s); outside those moments his mouth is closed in a smile. All humans keep their mouths closed the whole time; nobody else talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** KOOLI (în cadru): „Bună seara! Bine ai venit!” · 0:37,5 – 0:39,6
- 🎵 **Muzică și efecte:** 0:36,7 efect „sclipit”; muzica urcă +2 dB la 0:36,7, apoi revine la −12 dB sub Kooli.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C6 (ecranul celor mici), cu Kooli din aplicație mascat (el e acum pe masă). Lip-sync: doar Kooli, pe R07. Tăietură simplă.
- 💬 **Subtitrare (varianta 9:16):** S08: „● Bună seara! Bine ai venit!” · 0:37,5 – 0:39,6

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video se mișcă DOAR gura lui Kooli și doar cât vorbește; Maria (și orice om din cadru) are gura închisă tot timpul.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: Kooli și fața Mariei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Vârtejul de scântei durează cam 0,6 s și e albastru cu galben.

---
### Cadrul 12 · 0:40,0 – 0:43,5 (3,5 s) · „Nimic de citit”

**Pe scurt:** Peste umărul Mariei: Kooli îi arată ecranul, Maria alege cu degetul.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Nimic de citit: Kooli vorbește, iar Maria alege cu degetul.” · 0:40,1 – 0:44,4 (se termină în cadrul 13)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** ecranul tabletei, degetul Mariei și fața lui Kooli, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c12-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c12-start.png`, `c12-final.png`, apoi clipul `c12-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 12 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:40,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen, Maria's finger and Kooli's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Over-the-shoulder shot from behind Maria's left shoulder: in the soft foreground her chestnut pigtail with its yellow hair tie and the shoulder of her yellow polka-dot dress; beyond, the tablet on the light-wood stand on the low white table, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin; Kooli stands on the table to the right of the tablet, three-quarter towards the camera, starting a 'ta-da' gesture towards the screen with his open right glove, closed-mouth smile. Maria's right index finger is just entering above the screen.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Kooli: mouth closed in a smile (the narrator speaks over this shot, not Kooli). Maria: her face is not visible; her lips are closed.

CAMERA: over-the-shoulder, 40 mm lens, camera at 0.8 m behind Maria's left shoulder; START focus on the screen area where her finger is; Kooli slightly soft, ready for a rack focus to him.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen, Maria's finger and Kooli's face inside the central 9:16 column; Maria's shoulder at the left edge.

MOOD: gentle encouragement; the child is in control.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Kooli talking, Kooli's mouth open, Maria's face, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 12 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:43,5 in the ad.

Use the attached START image of this shot (c12-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria's right index finger is now near the top of the green screen; the focus has moved to Kooli, who nods with a closed-mouth smile, his gloves lowered. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen, Maria's finger and Kooli's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same over-the-shoulder shot: Maria's right index finger is near the top of the plain bright green screen, slightly soft; Kooli, now in sharp focus, nods encouragingly with a closed-mouth smile, eyes on her finger, eyebrows up, his gloves lowered.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Kooli: mouth closed in a smile, nodding, not talking. Maria: face not visible; lips closed.

CAMERA: same 40 mm over-the-shoulder; focus now on Kooli (rack focus completed); Maria's finger and shoulder soft.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen, Maria's finger and Kooli's face inside the central 9:16 column.

MOOD: gentle encouragement; the child is in control.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Kooli talking, Kooli's mouth open, Maria's face, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 12 (ad 01) - VIDEO, image-to-video. First frame: c12-start.png. Last frame: c12-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: locked, with a rack focus from Maria's finger to Kooli at 2.2 s.

ACTION TIMELINE (seconds from the start of the shot):
- 0.4-1.0 s: Kooli makes a wide 'ta-da' gesture towards the screen with his open right glove, then lowers it
- 1.2-2.2 s: Maria's index finger hovers across the screen from left to right, choosing
- 2.2-2.4 s: rack focus from her finger to Kooli
- 2.4-2.9 s: Kooli nods encouragingly, mouth closed
- 3.0-3.5 s: Maria's finger moves towards the top of the screen
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Nobody talks in this shot: Kooli's mouth stays closed in a smile, and all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Nimic de citit: Kooli vorbește, iar Maria alege cu degetul.” · 0:40,1 – 0:44,4 (se termină în cadrul 13)
- 🎵 **Muzică și efecte:** Muzica la −12 dB; un „plim” mic la gestul lui Kooli (0:40,4).
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C6 (soarele sus, ▶ drumul zilei cu 4 pietre, căsuțele, cardul „🌉 Azi la grădiniță” cu 🐄), cu Kooli din aplicație mascat.
- 💬 **Subtitrare (varianta 9:16):** S09: „Nimic de citit: Kooli vorbește, iar Maria alege cu degetul.” · 0:40,1 – 0:44,4

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video NIMENI nu mișcă buzele, nici Kooli (vorbește naratorul).
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: ecranul tabletei, degetul Mariei și fața lui Kooli, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Kooli NU mișcă gura (vorbește naratorul).

---
### Cadrul 13 · 0:43,5 – 0:47,0 (3,5 s) · „„Azi la grădiniță””

**Pe scurt:** Insert pe tabletă: Maria atinge cardul „Azi la grădiniță”; mănușa lui Kooli îi arată butonul 🐾.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…cu degetul.” · până la 0:44,4
- NARATOR (din afara cadrului): „Tema de azi de la grădiniță continuă acasă,” · 0:44,7 – 0:47,0 (continuă în cadrul 14)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** ecranul tabletei, în centru.

**Atașează la START:** `referinte/kooli.png`, `plan-masa.png`, `fisa-maria.png`  
**Atașează la FINAL:** `c13-start.png`, `referinte/kooli.png`, `plan-masa.png`, `fisa-maria.png`  
**Salvează ca:** `c13-start.png`, `c13-final.png`, apoi clipul `c13-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 13 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:43,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. Here only a close part of the set is visible: the tablet on its stand, the edge of the white table and the mug of coloured pencils blurred on the right.

CHARACTERS IN FRAME: MARIA'S HAND ONLY (match the attached Maria character sheet): only the small right hand and forearm of Maria, a 5-year-old girl, are in frame, with the edge of her yellow dress with white polka dots at most; her face is not in frame.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Insert close shot at a 20-degree angle onto the tablet on the light-wood stand, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin; the edge of the low white table in the foreground; the mug of coloured pencils blurred on the right. A small child's right index finger touches the top part of the screen.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible in this frame.

CAMERA: insert, 65 mm lens, 20-degree angle onto the screen, locked; focus on the screen surface.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. Warm lamp light; later a faint blue glint on the edge of Kooli's glove when it enters.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen centred in the 9:16 column.

MOOD: teamwork, simple and clear.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli's body or face (he is not in this frame), faces, Kooli's face or body, readable screen content.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 13 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:47,0 in the ad.

Use the attached START image of this shot (c13-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Kooli's blue glove with its yellow cuff now points from the right at the lower part of the screen, and the child's finger taps the spot he points to. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. Here only a close part of the set is visible: the tablet on its stand, the edge of the white table and the mug of coloured pencils blurred on the right.

CHARACTERS IN FRAME: MARIA'S HAND ONLY (match the attached Maria character sheet): only the small right hand and forearm of Maria, a 5-year-old girl, are in frame, with the edge of her yellow dress with white polka dots at most; her face is not in frame. KOOLI'S GLOVE ONLY (match the attached kooli.png): only Kooli's right hand is in frame: a blue cartoon glove with four fingers (three fingers and a thumb) and a golden-yellow cuff at the wrist, glossy, with a faint light-blue glow on its edge. Kooli's face and body are not in frame.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same insert: Kooli's right glove (blue, four fingers: three and a thumb, golden-yellow cuff, a faint light-blue glow on its edge) enters from the right and points with its index finger at the lower part of the plain bright green screen; the child's right index finger taps exactly that spot. No faces visible.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible in this frame.

CAMERA: same 65 mm insert, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. A faint blue glint on the edge of Kooli's glove.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen centred in the 9:16 column.

MOOD: teamwork, simple and clear.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, five-fingered glove, glove without a yellow cuff, Kooli's face or body, faces, Kooli's face or body, readable screen content.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 13 (ad 01) - VIDEO, image-to-video. First frame: c13-start.png. Last frame: c13-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI'S GLOVE: only his blue four-fingered glove with the yellow cuff enters the frame; keep it exactly as in kooli.png; no face, no body.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- at 0.3 s: the child's finger taps the top of the screen
- at 0.5 s: (the screen content changes: done in compositing)
- 1.5-2.0 s: Kooli's glove enters from the right and points at the lower part of the screen
- at 2.7 s: the child's finger taps where he points
- 2.9-3.5 s: the glove withdraws to the right

MOUTHS: No face is visible in this shot; nobody talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…cu degetul.” · până la 0:44,4 · NARATOR (din afara cadrului): „Tema de azi de la grădiniță continuă acasă,” · 0:44,7 – 0:47,0 (continuă în cadrul 14)
- 🎵 **Muzică și efecte:** Clicuri moi la 0:43,8 și 0:46,2; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C6 (până la 0:44,0), C7 (ecranul „Azi la grădiniță: Animalele de la fermă. Puii cresc și se fac mari ca părinții lor.”, cu butoanele 🐾 și 🃏), apoi la 0:46,2 C8 (grila 🐾 Animale).
- 💬 **Subtitrare (varianta 9:16):** S09 (sfârșit) până la 0:44,4; S10: „Tema de azi de la grădiniță continuă acasă, cu jocuri pe aceeași temă.” · 0:44,7 – 0:50,3

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Mâna e mică, de copil de 5 ani (a Mariei); fața nu apare.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: ecranul tabletei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Mănușa lui Kooli are 4 degete (trei + degetul mare) și manșetă galbenă.

---
### Cadrul 14 · 0:47,0 – 0:50,5 (3,5 s) · „Ferma, acasă”

**Pe scurt:** Din spatele tabletei: Kooli țopăie, Maria se apleacă și atinge ecranul.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…cu jocuri pe aceeași temă.” · 0:47,0 – 0:50,3

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** fețele Mariei și lui Kooli, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`, `recuzita.png`  
**Atașează la FINAL:** `c14-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`, `recuzita.png`  
**Salvează ca:** `c14-start.png`, `c14-final.png`, apoi clipul `c14-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 14 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:47,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's and Kooli's faces. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. The camera looks at Maria from behind the tablet, so the tablet's plain light-grey back (no logo) is blurred at the bottom of the frame; the mug of coloured pencils is on the table on Maria's left (the viewer's right), near Kooli; the sofa softly blurred behind Maria.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Frontal shot from behind the tablet: Maria kneels at the low white table centre-left, facing the camera, looking at the screen (which faces her, not us) with a closed-lip smile; Kooli stands on the table on the right, facing the screen too, knees slightly bent, about to hop.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Kooli: closed-mouth smile, not talking. Maria: closed-lip smile.

CAMERA: medium two-shot, 50 mm lens, camera at 0.75 m behind the tablet, locked; the tablet back blurred in the foreground; focus on Maria and Kooli.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. A soft warm glow on their faces, as if from the screen; Kooli's soft blue rim light on Maria's right cheek.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Maria's and Kooli's faces inside the central 9:16 column.

MOOD: cosy fun together.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, logo on the tablet back, Kooli talking, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 14 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:50,5 in the ad.

Use the attached START image of this shot (c14-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria leans in with her elbow on the table, her right hand reaching out to touch the screen, closed-lip smile; Kooli stands with his gloves on his hips like in the reference, closed-mouth smile. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's and Kooli's faces. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. The camera looks at Maria from behind the tablet, so the tablet's plain light-grey back (no logo) is blurred at the bottom of the frame; the mug of coloured pencils is on the table on Maria's left (the viewer's right), near Kooli; the sofa softly blurred behind Maria.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Maria leans in over the table, her left elbow on the table, her right hand reaching out to touch the screen (hidden behind the tablet), eyes on the screen, eyebrows up, a closed-lip smile. Kooli stands on the right with both gloves on his hips like in the reference pose, eyes on the screen, a closed-mouth smile, flame tips flickering.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Kooli: closed-mouth smile, not talking. Maria: closed-lip smile.

CAMERA: same 50 mm lens at 0.75 m, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. A soft warm glow on their faces, as if from the screen; Kooli's soft blue rim light on Maria's right cheek.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: both faces inside the central 9:16 column.

MOOD: cosy fun together.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, logo on the tablet back, Kooli talking, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 14 (ad 01) - VIDEO, image-to-video. First frame: c14-start.png. Last frame: c14-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- 0.4-1.4 s: Kooli hops on the spot and floats 3 cm, then lands
- 1.2-1.6 s: Maria leans in, elbows on the table, chin in her palms
- 1.6-1.9 s: Kooli puts his gloves on his hips like in the reference
- 2.4-3.0 s: Maria reaches out with her right hand and taps the screen
- 3.0-3.5 s: hold
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Nobody talks in this shot: Kooli's mouth stays closed in a smile, and all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…cu jocuri pe aceeași temă.” · 0:47,0 – 0:50,3
- 🎵 **Muzică și efecte:** 0:47,4 un „boing” mic, moale, la țopăitul lui Kooli; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Ecranul nu se vede; fără text.
- 💬 **Subtitrare (varianta 9:16):** S10 (continuare) până la 0:50,3

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video NIMENI nu mișcă buzele, nici Kooli (vorbește naratorul).
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fețele Mariei și lui Kooli, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Spatele tabletei e gri, simplu, fără nicio siglă.
- [ ] Kooli NU mișcă gura.

---
### Cadrul 15 · 0:50,5 – 0:54,0 (3,5 s) · „„Ascultă!” · „Ce animal este?””

**Pe scurt:** Din lateral: Kooli spune „Ascultă!”, tableta face „muu”, Kooli întreabă „Ce animal este?”.

**Cine vorbește și replica exactă:**
- KOOLI (în cadru): „Ascultă!” · 0:50,7 – 0:51,4
- TABLETA (sunet): „muu” · 0:51,6 – 0:52,8
- KOOLI (în cadru): „Ce animal este?” · 0:52,9 – 0:53,9

**Buzele cui se mișcă:** Kooli. **Zona sigură 9:16:** fețele lui Kooli și Mariei, tableta între ei.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c15-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c15-start.png`, `c15-final.png`, apoi clipul `c15-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 15 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:50,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli's and Maria's faces with the tablet between them. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Side two-shot at 90 degrees at the low white table: Maria kneels on the left in profile, her hands on the edge of the table; Kooli stands on the table on the right in profile, facing her; between them the tablet on its stand, its screen seen from the side (its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin). Kooli raises the index finger of his right glove upwards, mouth open mid-word. Maria listens, eyes on the screen.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is open mid-word; Maria's lips are closed.

CAMERA: side two-shot, 50 mm lens, camera at 0.7 m, exactly perpendicular (90 degrees) to the line between them; START of a slow 8 cm push-in; focus on both.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Kooli's face, the tablet and Maria's face all inside the central 9:16 column (they are close together).

MOOD: playful attention: a listening game.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Maria imitating the cow, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 15 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:54,0 in the ad.

Use the attached START image of this shot (c15-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Kooli has turned towards Maria with an open glove palm pointing at the screen, closed-mouth smile, eyebrows raised expectantly; Maria smiles with closed lips, eyes on the screen; the camera is 8 cm closer. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli's and Maria's faces with the tablet between them. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same side two-shot: Kooli is turned towards Maria, his open right glove palm pointing at the screen, a closed-mouth smile, eyebrows raised, waiting for her answer; Maria smiles with closed lips, eyes on the screen, eyebrows up, hands on the table edge.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is closed in an expectant smile; Maria's lips are closed.

CAMERA: same 50 mm side two-shot, end of the 8 cm push-in.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: both faces and the tablet inside the central 9:16 column.

MOOD: playful attention: a listening game.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Maria imitating the cow, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 15 (ad 01) - VIDEO, image-to-video. First frame: c15-start.png. Last frame: c15-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: slow push-in of 8 cm.

ACTION TIMELINE (seconds from the start of the shot):
- 0.2-0.9 s: Kooli raises his right index finger and talks (one short word)
- at 0.8 s: he lowers the finger
- 0.9-2.3 s: Kooli leans his flame towards the tablet, eyes up and sideways: listening; mouth closed
- at 1.1 s: (a cow sound plays, added later) Maria's eyes widen
- 1.3-1.8 s: Maria smiles with closed lips and raises her shoulders
- 2.4-3.4 s: Kooli turns to Maria with an open palm towards the screen and talks again (a short question)
- 3.4-3.5 s: Kooli smiles with his mouth closed, eyebrows raised
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Only Kooli's mouth moves, and only while he talks (0.2-0.9 s and 2.4-3.4 s); outside those moments his mouth is closed in a smile. All humans keep their mouths closed the whole time; nobody else talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** KOOLI (în cadru): „Ascultă!” · 0:50,7 – 0:51,4 · TABLETA (sunet): „muu” · 0:51,6 – 0:52,8 · KOOLI (în cadru): „Ce animal este?” · 0:52,9 – 0:53,9
- 🎵 **Muzică și efecte:** „muu” = sunetul real din aplicație (public/audio/sunete/animale/vaca.mp3), 0:51,6 – 0:52,8, la volumul vocii; muzica coboară la −16 dB în tot cadrul.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde (văzut din lateral): C9a (jocul 🎧 „Ce animal este?”: 🔊 sus și pozele animalelor, între ele vaca și rața). Lip-sync doar Kooli, pe R10 și R11.
- 💬 **Subtitrare (varianta 9:16):** S11: „● Ascultă!” · 0:50,7 – 0:51,4; S12: „● Ce animal este?” · 0:52,9 – 0:53,9

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video se mișcă DOAR gura lui Kooli și doar cât vorbește; Maria (și orice om din cadru) are gura închisă tot timpul.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fețele lui Kooli și Mariei, tableta între ei.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Gura lui Kooli e închisă în timpul lui „muu”.
- [ ] Maria nu imită vaca cu gura.

---
### Cadrul 16 · 0:54,0 – 0:56,5 (2,5 s) · „„Mai încearcă!””

**Pe scurt:** Maria atinge rața (greșit); Kooli o încurajează blând: „Mai încearcă!”.

**Cine vorbește și replica exactă:**
- KOOLI (în cadru): „Mai încearcă!” · 0:54,9 – 0:56,0 (cald, încurajator)

**Buzele cui se mișcă:** Kooli. **Zona sigură 9:16:** ecranul, mâna Mariei și fața lui Kooli, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c16-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c16-start.png`, `c16-final.png`, apoi clipul `c16-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 16 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:54,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the screen, Maria's hand and Kooli's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: High-angle shot at 45 degrees over the low white table: the tablet on its stand in the centre (its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin); Maria's small right hand enters from the left, index finger touching the screen; Kooli stands to the right of the tablet in three-quarter view, watching. Maria's face is partly visible in the top left corner, eyes on the screen. The mug of coloured pencils on the table.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is closed in a smile; Maria's lips are closed.

CAMERA: high angle, 40 mm lens, camera at 1.0 m looking down at 45 degrees, locked; focus on the screen, Maria's hand and Kooli.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. Kooli's soft blue rim light on Maria's finger; no reflections on the screen.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen, Maria's hand and Kooli's face inside the central 9:16 column; Maria's face in the top-left corner may fall outside it.

MOOD: kind, no pressure: a mistake is fine.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, red cross, red colour, sad or crying child, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 16 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 0:56,5 in the ad.

Use the attached START image of this shot (c16-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria's finger is lifted off the screen and her face is calm; Kooli leans towards her with both glove palms open upwards in a gentle, encouraging gesture, closed-mouth smile. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the screen, Maria's hand and Kooli's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same high angle: Maria's finger is lifted off the screen, her face in the top left corner calm, eyebrows relaxed; Kooli leans towards her with both glove palms open upwards in a gentle, encouraging gesture, a closed-mouth smile, soft eyebrows raised in the middle.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is closed in a gentle smile (he has just finished talking); Maria's lips are closed.

CAMERA: same 40 mm high angle, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. Kooli's soft blue rim light on Maria's finger; no reflections on the screen.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: as in START.

MOOD: kind, no pressure: a mistake is fine.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, red cross, red colour, sad or crying child, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 16 (ad 01) - VIDEO, image-to-video. First frame: c16-start.png. Last frame: c16-final.png.

CLIP LENGTH: the shot lasts 2.5 seconds. If the model cannot make a 2.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 2.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- at 0.4 s: Maria's index finger taps the screen
- at 0.6 s: she pulls her finger back and frowns slightly ('hmm')
- 0.9-2.0 s: Kooli leans towards her with both palms open upwards, nods kindly and talks (two short words)
- 2.0-2.5 s: Kooli smiles with his mouth closed and nods once more; Maria's eyebrows relax
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Only Kooli's mouth moves, and only while he talks (0.9-2.0 s); outside those moments his mouth is closed in a smile. All humans keep their mouths closed the whole time; nobody else talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** KOOLI (în cadru): „Mai încearcă!” · 0:54,9 – 0:56,0 (cald, încurajator)
- 🎵 **Muzică și efecte:** 0:54,4 „tic” neutru (NU sunet de greșeală); muzica la −16 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C9b (aceeași grilă după atingerea raței: nimic roșu, niciun X). Lip-sync doar Kooli, pe R12.
- 💬 **Subtitrare (varianta 9:16):** S13: „● Mai încearcă!” · 0:54,9 – 0:56,0

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video se mișcă DOAR gura lui Kooli și doar cât vorbește; Maria (și orice om din cadru) are gura închisă tot timpul.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: ecranul, mâna Mariei și fața lui Kooli, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Nimic roșu, niciun X, Maria nu e tristă.

---
### Cadrul 17 · 0:56,5 – 1:00,0 (3,5 s) · „„Bravo!””

**Pe scurt:** Maria alege vaca (corect); Kooli sare: „Bravo!”; Maria bate din palme și bat palma.

**Cine vorbește și replica exactă:**
- KOOLI (în cadru): „Bravo!” · 0:57,1 – 0:57,9
- NARATOR (din afara cadrului): „Fără cronometru, fără puncte, fără grabă.” · 0:58,2 – 1:00,8 (se termină în cadrul 18)

**Buzele cui se mișcă:** Kooli. **Zona sigură 9:16:** fețele Mariei și lui Kooli, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c17-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c17-start.png`, `c17-final.png`, apoi clipul `c17-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 17 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 0:56,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's and Kooli's faces. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Frontal two-shot from slightly above at the low white table: Maria kneels on the left, reaching her right hand down towards the tablet at the bottom of the frame (screen facing her, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin, barely visible); Kooli stands on the table on the right, facing her, watching.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is closed in a smile; Maria's lips are closed.

CAMERA: two-shot, 35 mm lens, camera at 1.0 m, frontal and slightly above, locked; focus on both faces.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: both faces inside the central 9:16 column; the tablet at the bottom of the column.

MOOD: joyful success, small and warm.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, points, stars, trophies, scoreboard, timer, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 17 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:00,0 in the ad.

Use the attached START image of this shot (c17-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria and Kooli are doing a gentle high five over the table; Maria has squeezed happy eyes and a wide closed-lip smile; Kooli smiles with his mouth closed. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's and Kooli's faces. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Maria and Kooli do a gentle high five over the table: Kooli's right blue glove with its yellow cuff touches Maria's small right palm; Maria's eyes are squeezed with joy, eyebrows up, a wide closed-lip smile; Kooli smiles with his mouth closed, eyes on her, flame tips flickering.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is closed in a smile; Maria's lips are closed in a wide smile.

CAMERA: same 35 mm lens, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: both faces and the high five inside the central 9:16 column.

MOOD: joyful success, small and warm.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, points, stars, trophies, scoreboard, timer, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 17 (ad 01) - VIDEO, image-to-video. First frame: c17-start.png. Last frame: c17-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- at 0.3 s: Maria taps the screen
- 0.4-0.6 s: a warm glow lights her face
- 0.6-1.4 s: Kooli jumps about 10 cm with both arms up and says one short word
- 1.4-1.5 s: he lands; his flame flickers big
- 1.5-2.1 s: Maria claps three times (at 1.5, 1.8 and 2.1 s), eyes squeezed, mouth closed
- 2.8-3.5 s: Kooli raises his right glove and Maria gives him a gentle high five
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Only Kooli's mouth moves, and only while he talks (0.6-1.4 s); outside those moments his mouth is closed in a smile. All humans keep their mouths closed the whole time; nobody else talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** KOOLI (în cadru): „Bravo!” · 0:57,1 – 0:57,9 · NARATOR (din afara cadrului): „Fără cronometru, fără puncte, fără grabă.” · 0:58,2 – 1:00,8 (se termină în cadrul 18)
- 🎵 **Muzică și efecte:** 0:56,9 clopoțel de răspuns corect; 3 bătăi din palme, moi; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde (abia vizibil jos): C9c (poza cu vaca strălucind, răspunsul bun). Luciul cald de pe fața Mariei la 0:56,9 se pune la montaj. Lip-sync doar Kooli, pe R13.
- 💬 **Subtitrare (varianta 9:16):** S14: „● Bravo!” · 0:57,1 – 0:57,9; S15: „Fără cronometru, fără puncte, fără grabă.” · 0:58,2 – 1:00,8

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video se mișcă DOAR gura lui Kooli și doar cât vorbește; Maria (și orice om din cadru) are gura închisă tot timpul.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fețele Mariei și lui Kooli, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Nicio stea, niciun punct, niciun cronometru în imagine.

---
### Cadrul 18 · 1:00,0 – 1:03,5 (3,5 s) · „Kooli citește povestea”

**Pe scurt:** Kooli stă pe marginea mesei și citește „Puiul de rață”; Maria ascultă cu obrazul în palmă.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…fără grabă.” · până la 1:00,8
- KOOLI (în cadru, citește): „Iese un pui mic și galben. Puiul face: mac, mac.” · 1:01,1 – 1:05,4 (continuă în cadrul 19)

**Buzele cui se mișcă:** Kooli. **Zona sigură 9:16:** fața lui Kooli, Maria și tableta, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c18-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c18-start.png`, `c18-final.png`, apoi clipul `c18-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 18 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:00,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli's face, Maria and the tablet. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. The window is darker now (deep dusk); the folded yellow blanket on the sofa visible in the blurred background.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Cosy medium shot at the low white table: Kooli sits on the edge of the table next to the tablet on its stand, his short legs dangling over the edge, looking at the screen (its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin, angled towards them); Maria kneels beside him on the left, close, looking at the screen.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is closed (he has not started reading yet); Maria's lips are closed.

CAMERA: medium two-shot, 40 mm lens, camera at 0.7 m; START of a slow 10 cm lateral move to the right; focus on both.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Kooli's face, Maria and the tablet inside the central 9:16 column.

MOOD: calm, intimate story time.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 18 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:03,5 in the ad.

Use the attached START image of this shot (c18-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Kooli, mouth open mid-word, makes a little beak with his glove fingers while looking at the screen; Maria listens with her cheek in her left palm and a calm closed-lip smile; the camera has moved 10 cm to the right. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli's face, Maria and the tablet. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. The window is darker now (deep dusk); the folded yellow blanket on the sofa visible in the blurred background.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same shot: Kooli, sitting on the table edge with his legs dangling, reads aloud from the screen, mouth open mid-word, making a little beak with the fingers of his right glove; Maria listens with her cheek resting in her left palm, eyes on the screen, eyebrows relaxed, a calm closed-lip smile.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is open mid-word; Maria's lips are closed.

CAMERA: same 40 mm lens, end of the 10 cm lateral move to the right.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Kooli's face, Maria and the tablet inside the central 9:16 column.

MOOD: calm, intimate story time.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 18 (ad 01) - VIDEO, image-to-video. First frame: c18-start.png. Last frame: c18-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: slow lateral move of 10 cm to the right.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-0.4 s: Kooli sits with his legs swinging slowly
- 0.4-0.8 s: Maria rests her cheek in her left palm and listens
- 1.1-3.5 s: Kooli starts reading aloud, looking at the screen, his right glove pointing at the picture
- 2.6-3.2 s: he makes a little beak with his glove fingers that opens and closes
- the whole time: Kooli's legs swing slowly; his flame tips flicker softly

MOUTHS: Only Kooli's mouth moves, and only while he talks (1.1-3.5 s); outside those moments his mouth is closed in a smile. All humans keep their mouths closed the whole time; nobody else talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…fără grabă.” · până la 1:00,8 · KOOLI (în cadru, citește): „Iese un pui mic și galben. Puiul face: mac, mac.” · 1:01,1 – 1:05,4 (continuă în cadrul 19)
- 🎵 **Muzică și efecte:** 1:00,2 foșnet moale de pagină; muzica coboară la −16 dB sub poveste.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C10 (📖 „Puiul de rață”, pagina a doua: 🐣 💛, „Iese un pui mic și galben. Puiul face: mac, mac.”). Lip-sync doar Kooli, pe R15 (prima parte).
- 💬 **Subtitrare (varianta 9:16):** S15 (sfârșit) până la 1:00,8; S16: „● Iese un pui mic și galben. Puiul face: mac, mac.” · 1:01,1 – 1:05,4

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video se mișcă DOAR gura lui Kooli și doar cât vorbește; Maria (și orice om din cadru) are gura închisă tot timpul.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fața lui Kooli, Maria și tableta, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.

---
### Cadrul 19 · 1:03,5 – 1:06,5 (3,0 s) · „„Mac, mac” · „Uite!””

**Pe scurt:** Kooli face „mac, mac” din aripioare, Maria râde fără sunet; Kooli vede ceva nou: „Uite!”.

**Cine vorbește și replica exactă:**
- KOOLI (în cadru): „…Puiul face: mac, mac.” · până la 1:05,4
- KOOLI (în cadru): „Uite!” · 1:05,8 – 1:06,4

**Buzele cui se mișcă:** Kooli. **Zona sigură 9:16:** fețele Mariei și lui Kooli, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c19-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c19-start.png`, `c19-final.png`, apoi clipul `c19-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 19 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:03,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's and Kooli's faces. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. The window is in deep dusk.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Medium close two-shot at the low white table: Maria on the left, Kooli on the right, flapping his gloves at his sides like little wings, mouth open mid-word. Maria laughs silently: shoulders raised, eyes squeezed, mouth closed.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is open mid-word; Maria is laughing silently with her lips closed.

CAMERA: medium close two-shot, 50 mm lens, camera at 0.7 m, locked; focus on both faces.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: both faces inside the central 9:16 column.

MOOD: giggles, then curiosity: something new.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Maria quacking, Maria's mouth open, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 19 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:06,5 in the ad.

Use the attached START image of this shot (c19-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Kooli now points with his right index finger at the tablet just off-frame, eyes wide, mouth open in a small round shape; Maria has turned her head towards the tablet with raised eyebrows, mouth closed. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's and Kooli's faces. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. The window is in deep dusk.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same two-shot: Kooli points with his right index finger at the tablet (just off-frame), eyes wide, mouth open in a small round 'oh' shape; Maria has turned her head towards the tablet, eyebrows raised, eyes wide, mouth closed.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is open in a small round shape mid-word; Maria's lips are closed.

CAMERA: same 50 mm lens, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: both faces inside the central 9:16 column.

MOOD: giggles, then curiosity: something new.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Maria quacking, Maria's mouth open, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 19 (ad 01) - VIDEO, image-to-video. First frame: c19-start.png. Last frame: c19-final.png.

CLIP LENGTH: the shot lasts 3.0 seconds. If the model cannot make a 3.0-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.0 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-0.9 s: Kooli keeps reading
- 0.9-1.3 s: Kooli flaps his gloves twice at his sides like little wings (at 0.9 and 1.3 s)
- 1.1-1.9 s: Maria laughs silently: shoulders up, eyes squeezed, mouth closed
- 1.9-2.1 s: Kooli finishes reading, mouth closed
- 2.1-2.3 s: Kooli turns towards the tablet and notices something new
- 2.3-2.9 s: Kooli points at the screen with his right index finger and says one short word, eyes wide
- 2.8-3.0 s: Maria turns her head towards the screen, eyebrows up
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Only Kooli's mouth moves, and only while he talks (0.0-1.9 s and 2.3-2.9 s); outside those moments his mouth is closed in a smile. All humans keep their mouths closed the whole time; nobody else talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** KOOLI (în cadru): „…Puiul face: mac, mac.” · până la 1:05,4 · KOOLI (în cadru): „Uite!” · 1:05,8 – 1:06,4
- 🎵 **Muzică și efecte:** 1:06,0 clinchet moale de clopoței de vânt (poienița); muzica la −16 dB.
- 🖼️ **Pe ecran / compoziție:** Ecranul nu se vede; tăietură pe gestul lui Kooli spre ecran. Lip-sync doar Kooli, pe finalul lui R15 și pe R16.
- 💬 **Subtitrare (varianta 9:16):** S16 (sfârșit) până la 1:05,4; S17: „● Uite!” · 1:05,8 – 1:06,4

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video se mișcă DOAR gura lui Kooli și doar cât vorbește; Maria (și orice om din cadru) are gura închisă tot timpul.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fețele Mariei și lui Kooli, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Maria NU spune „mac, mac”: gura ei rămâne închisă când râde.

---
### Cadrul 20 · 1:06,5 – 1:10,0 (3,5 s) · „Poienița lui Kooli”

**Pe scurt:** Insert pe tabletă: în poieniță a apărut iazul cu rața; Maria o atinge.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Și uneori, o mică surpriză în poienița lui Kooli:” · 1:06,7 – 1:10,0 (continuă în cadrul 21)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** ecranul tabletei, în centru.

**Atașează la START:** `plan-masa.png`, `fisa-maria.png`  
**Atașează la FINAL:** `c20-start.png`, `plan-masa.png`, `fisa-maria.png`  
**Salvează ca:** `c20-start.png`, `c20-final.png`, apoi clipul `c20-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 20 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:06,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. Here only a close part of the set is visible: the tablet on its stand and the edge of the white table.

CHARACTERS IN FRAME: MARIA'S HAND ONLY (match the attached Maria character sheet): only the small right hand and forearm of Maria, a 5-year-old girl, are in frame, with the edge of her yellow dress with white polka dots at most; her face is not in frame.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Insert close shot at a 20-degree angle onto the tablet on its light-wood stand, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin; the edge of the low white table in the foreground; warm lamp light. A small child's right index finger approaches the screen. No faces. Kooli does not appear in this shot.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible.

CAMERA: insert, 65 mm lens, 20-degree angle; START of a 5 cm push-in; focus on the screen.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen centred in the 9:16 column.

MOOD: a small happy surprise.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, faces, readable screen content.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 20 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:10,0 in the ad.

Use the attached START image of this shot (c20-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: the camera is slightly closer; the child's finger lifts off the screen. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. Here only a close part of the set is visible: the tablet on its stand and the edge of the white table.

CHARACTERS IN FRAME: MARIA'S HAND ONLY (match the attached Maria character sheet): only the small right hand and forearm of Maria, a 5-year-old girl, are in frame, with the edge of her yellow dress with white polka dots at most; her face is not in frame.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same insert, slightly closer: the child's index finger lifts off the plain bright green screen. No faces. Kooli does not appear.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible.

CAMERA: same 65 mm insert, end of the 5 cm push-in.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen centred in the 9:16 column.

MOOD: a small happy surprise.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, faces, readable screen content.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 20 (ad 01) - VIDEO, image-to-video. First frame: c20-start.png. Last frame: c20-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow push-in of 5 cm.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-1.3 s: the finger approaches the screen slowly
- 1.3-2.7 s: it touches the screen gently and holds
- 2.7-3.5 s: the finger lifts away

MOUTHS: No face is visible in this shot; nobody talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Și uneori, o mică surpriză în poienița lui Kooli:” · 1:06,7 – 1:10,0 (continuă în cadrul 21)
- 🎵 **Muzică și efecte:** 1:08,0 rața din aplicație (sunetul real al poieniței, moale); muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C11 (înregistrare de ecran: poienița se deschide singură, iazul cu rața și puii ei crește încet la locul lui, apoi degetul atinge rața). Kooli din aplicație nu apare în captură (sau e mascat): el e pe masă.
- 💬 **Subtitrare (varianta 9:16):** S18 (prima jumătate): „Și uneori, o mică surpriză în poienița lui Kooli:” · de la 1:06,7

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Mâna e mică, de copil de 5 ani (a Mariei); fața nu apare.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: ecranul tabletei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.

---
### Cadrul 21 · 1:10,0 – 1:13,0 (3,0 s) · „Seara în sufragerie”

**Pe scurt:** Plan larg: Maria și Kooli la măsuță; în fundal, Ana împăturește rufe și zâmbește.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…fără bănuți, fără reclame.” · până la 1:12,3
- NARATOR (din afara cadrului): „După minutele alese…” · de la 1:12,5 (continuă în cadrul 22)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** Maria și Kooli în centru; Ana în fundal, deasupra capului Mariei, tot în fereastra verticală.

**Atașează la START:** `referinte/kooli.png`, `plan-sufragerie.png`, `fisa-maria.png`, `fisa-ana.png`  
**Atașează la FINAL:** `c21-start.png`, `referinte/kooli.png`, `plan-sufragerie.png`, `fisa-maria.png`, `fisa-ana.png`  
**Salvează ca:** `c21-start.png`, `c21-final.png`, apoi clipul `c21-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 21 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:10,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria and Kooli in the centre, Ana in the background above Maria's head. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing. A small laundry basket next to Ana on the sofa; deep dusk in the window.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos. ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Wide shot: in the foreground, Maria kneels at the low white coffee table in three-quarter back view, and Kooli stands on the table to her right, also in three-quarter back view (his smooth glossy blue back and flame tips visible, no lettering on the back), both looking at the tablet on its stand (the screen is hidden by their bodies). In the soft background, Ana sits on the sofa folding a small yellow towel, the small laundry basket beside her, her eyes on the towel.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed. Maria: lips closed. Kooli: mouth closed in a smile.

CAMERA: wide shot, 28 mm lens, camera at 1.2 m behind Maria and Kooli; START of a slow 20 cm dolly-back; focus on Maria and Kooli, Ana slightly soft.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10. Window 7500 K deep dusk from the left; Kooli's soft blue rim light on Maria.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: Maria and Kooli in the centre of the 9:16 column; Ana in the background above Maria's head, also inside the column.

MOOD: a peaceful evening at home; mum relaxed.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Ana talking, lettering or badge on Kooli's back, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 21 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:13,0 in the ad.

Use the attached START image of this shot (c21-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: the camera is 20 cm further back; Maria points at the tablet for Kooli and Kooli nods; Ana in the background folds the towel with a gentle closed-lip smile. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria and Kooli in the centre, Ana in the background above Maria's head. Nothing important outside that column.

SET: a warm Romanian living room in the early evening (18:10): a light-grey fabric sofa with yellow cushions and a folded yellow blanket on its armrest; a round cream rug; a low white coffee table in front of the sofa with a mug of coloured pencils on its right side; a floor lamp with a warm fabric shade glowing on the right; green potted plants; a window on the left showing deep blue dusk; light-wood floor; cream walls with no pictures, posters or writing. A small laundry basket next to Ana on the sofa; deep dusk in the window.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos. ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same wide shot slightly further back: Maria points at the tablet screen with her right index finger, head turned towards Kooli; Kooli nods with a closed-mouth smile; in the background Ana keeps folding the yellow towel with a gentle closed-lip smile.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: closed-lip smile. Maria: lips closed. Kooli: mouth closed in a smile.

CAMERA: same 28 mm lens, end of the 20 cm dolly-back.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm, soft and wrapping; fill = weak cool dusk light from the window on the left, 7000 K; practical = the glowing lamp shade; no green light from screens on any face; time 18:10. Window 7500 K deep dusk from the left; Kooli's soft blue rim light on Maria.

COLOUR GRADE: warm amber interior against the cool deep-blue window, soft contrast, cosy evening feeling.

COMPOSITION: as in START, slightly wider; all three inside the central 9:16 column.

MOOD: a peaceful evening at home; mum relaxed.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, Ana talking, lettering or badge on Kooli's back, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 21 (ad 01) - VIDEO, image-to-video. First frame: c21-start.png. Last frame: c21-final.png.

CLIP LENGTH: the shot lasts 3.0 seconds. If the model cannot make a 3.0-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.0 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: slow dolly-back of 20 cm.

ACTION TIMELINE (seconds from the start of the shot):
- 0.6-1.6 s: Ana looks up from folding, smiles with closed lips at Maria and Kooli and tilts her head
- 1.6-3.0 s: Ana goes back to folding
- 2.4-3.0 s: Maria points at the screen with her right index finger, head towards Kooli
- 2.6-3.0 s: Kooli nods
- the whole time: Kooli's flame tips flicker softly

MOUTHS: Nobody talks in this shot: Kooli's mouth stays closed in a smile, and all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…fără bănuți, fără reclame.” · până la 1:12,3 · NARATOR (din afara cadrului): „După minutele alese…” · de la 1:12,5 (continuă în cadrul 22)
- 🎵 **Muzică și efecte:** Muzica la −12 dB; foșnet de material moale.
- 🖼️ **Pe ecran / compoziție:** Ecranul nu se vede; fără text.
- 💬 **Subtitrare (varianta 9:16):** S18 (a doua jumătate): „fără bănuți, fără reclame.” · până la 1:12,3

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video NIMENI nu mișcă buzele, nici Kooli (vorbește naratorul).
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: Maria și Kooli în centru; Ana în fundal, deasupra capului Mariei, tot în fereastra verticală.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Spatele lui Kooli e albastru, neted, fără scris și fără insignă.

---
### Cadrul 22 · 1:13,0 – 1:16,5 (3,5 s) · „Soarele apune pe ecran”

**Pe scurt:** Insert: pe ecran soarele apune („Gata pe azi!”); mâinile Mariei stau liniștite.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „După minutele alese de dumneavoastră, soarele de pe ecran apune.” · 1:12,5 – 1:16,9

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** ecranul tabletei, în centru.

**Atașează la START:** `plan-masa.png`, `fisa-maria.png`  
**Atașează la FINAL:** `c22-start.png`, `plan-masa.png`, `fisa-maria.png`  
**Salvează ca:** `c22-start.png`, `c22-final.png`, apoi clipul `c22-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 22 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:13,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. Here only a close part of the set is visible: the tablet on its stand, the white table and the mug of coloured pencils at the side.

CHARACTERS IN FRAME: MARIA'S HANDS ONLY (match the attached Maria character sheet): only the two small hands and forearms of Maria, a 5-year-old girl, are in frame; her face is not in frame.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Frontal insert from slightly above: the tablet on its light-wood stand on the low white table, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin; a small child's two hands rest calmly flat on the table on both sides of the tablet. No faces. Kooli does not appear in this shot.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible.

CAMERA: insert, 50 mm lens, frontal and slightly above, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: the screen centred in the 9:16 column, the hands on both sides.

MOOD: a calm ending, no tantrum.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, faces, grabbing hands, readable screen.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 22 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:16,5 in the ad.

Use the attached START image of this shot (c22-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: a soft warm orange sunset-like glow now lies on the hands; the hands still rest calmly. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet screen. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left. Here only a close part of the set is visible: the tablet on its stand, the white table and the mug of coloured pencils at the side.

CHARACTERS IN FRAME: MARIA'S HANDS ONLY (match the attached Maria character sheet): only the two small hands and forearms of Maria, a 5-year-old girl, are in frame; her face is not in frame.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same insert: the child's hands still rest calmly on the table, not grabbing the tablet, with a soft warm orange sunset-like glow on them from the screen (the screen itself stays plain bright green). No faces. Kooli does not appear.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. No face is visible.

CAMERA: same 50 mm insert, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: as in START.

MOOD: a calm ending, no tantrum.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, faces, grabbing hands, readable screen.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 22 (ad 01) - VIDEO, image-to-video. First frame: c22-start.png. Last frame: c22-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- 0.0-3.5 s: the hands rest calmly
- 1.5-3.5 s: a warm orange glow slowly grows on the hands
- at 2.0 s: the fingers move once, gently

MOUTHS: No face is visible in this shot; nobody talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „După minutele alese de dumneavoastră, soarele de pe ecran apune.” · 1:12,5 – 1:16,9
- 🎵 **Muzică și efecte:** 1:13,0 – 1:16,0 motivul apusului: xilofon care coboară, moale; muzica la −12 dB.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C12 (înregistrare: soarele de sus coboară, apoi ecranul „Gata pe azi!” cu soarele care apune; accelerată la montaj). Kooli din aplicație e mascat până la 1:19,7 (atunci se întoarce în tabletă).
- 💬 **Subtitrare (varianta 9:16):** S19: „După minutele alese de dumneavoastră, soarele de pe ecran apune.” · 1:12,5 – 1:16,9

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Mâinile sunt mici, de copil de 5 ani (ale Mariei); fața nu apare.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: ecranul tabletei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Mâinile nu trag de tabletă.

---
### Cadrul 23 · 1:16,5 – 1:20,0 (3,5 s) · „„Gata! La revedere!””

**Pe scurt:** Kooli își ia la revedere și intră înapoi în tabletă într-un vârtej de scântei; Maria îi face liniștită cu mâna.

**Cine vorbește și replica exactă:**
- KOOLI (în cadru): „Gata! La revedere!” · 1:17,2 – 1:19,0

**Buzele cui se mișcă:** Kooli. **Zona sigură 9:16:** Kooli și fața Mariei, în centru.

**Atașează la START:** `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Atașează la FINAL:** `c23-start.png`, `referinte/kooli.png`, `fisa-maria.png`, `plan-masa.png`  
**Salvează ca:** `c23-start.png`, `c23-final.png`, apoi clipul `c23-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 23 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:16,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli and Maria's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Two-shot at the low white table: Kooli stands on the table to the right of the tablet (on its stand, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin), facing Maria, his palms open; Maria kneels on the left, calm, looking at him.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame: Kooli's mouth is open mid-word; Maria's lips are closed in a calm smile.

CAMERA: two-shot, 35 mm lens, camera at 0.75 m, locked; focus on both.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Kooli and Maria's face inside the central 9:16 column.

MOOD: a gentle, happy goodbye, no drama.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, crying child, sad face, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 23 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:20,0 in the ad.

Use the attached START image of this shot (c23-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Kooli is gone: the table next to the tablet is empty and the last few blue and yellow sparks disappear into the green screen; Maria lowers her hand with a calm closed-lip smile; the blue rim light on Maria is gone. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli and Maria's face. Nothing important outside that column.

SET: the low white coffee table in a warm Romanian living room in the early evening: on it a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo standing on a small light-wood stand, and a mug of coloured pencils; a round cream rug below; the light-grey sofa with yellow cushions, the warm floor lamp and green plants softly blurred in the background; deep blue dusk in the window on the left.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same two-shot: the table to the right of the tablet is empty; the last few tiny blue and golden-yellow sparks are disappearing into the plain bright green screen; Maria, kneeling on the left, lowers her right hand after waving, with a calm, content closed-lip smile (not sad); only warm lamp light on her face now. Kooli is no longer in the frame.

MOUTH RULE: only Kooli's mouth ever moves. All humans keep their mouths closed and still; nobody else is talking. In this frame Kooli is gone; Maria's lips are closed in a calm smile.

CAMERA: same 35 mm lens, locked.

LIGHTING: key = the floor lamp from frame right, 3200 K, warm and soft; fill = weak cool dusk light from the window on the left, 7000 K; when Kooli is present, his signature soft blue (#7FD3FF) rim light touches the side of Maria's face nearest to him; no green light from the screen on any skin; time 18:15. The blue rim light on Maria is gone; only warm lamp light.

COLOUR GRADE: warm amber interior against the cool deep-blue window; Kooli's royal blue is the only strong cool accent.

COMPOSITION: Maria's face and the tablet inside the central 9:16 column.

MOOD: a gentle, happy goodbye, no drama.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli's body or face (he is not in this frame), crying child, sad face, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 23 (ad 01) - VIDEO, image-to-video. First frame: c23-start.png. Last frame: c23-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- 0.7-1.4 s: Kooli opens his palms and talks
- 1.4-2.5 s: Kooli waves slowly with his right glove, still talking
- 1.9-3.2 s: Maria waves back with her right hand, calm closed-lip smile
- 2.6-3.2 s: Kooli turns into a 0.6-second swirl of blue and golden-yellow sparks that flows back into the screen
- 3.2-3.5 s: the table is empty; Maria lowers her hand; the blue light on her face fades

MOUTHS: Only Kooli's mouth moves, and only while he talks (0.7-2.5 s); outside those moments his mouth is closed in a smile. All humans keep their mouths closed the whole time; nobody else talks.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** KOOLI (în cadru): „Gata! La revedere!” · 1:17,2 – 1:19,0
- 🎵 **Muzică și efecte:** 1:19,1 „sclipit” invers; muzica se rezolvă pe acordul de bază și se oprește la 1:20,0; trece în liniștea de noapte.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde (abia vizibil): C12 („Gata pe azi!”); Kooli din aplicație apare pe captură la 1:19,7, când se întoarce. Lip-sync doar Kooli, pe R19.
- 💬 **Subtitrare (varianta 9:16):** S20: „● Gata! La revedere!” · 1:17,2 – 1:19,0

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video se mișcă DOAR gura lui Kooli și doar cât vorbește; Maria (și orice om din cadru) are gura închisă tot timpul.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: Kooli și fața Mariei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Maria nu e tristă și nu spune „pa”.
- [ ] Kooli intră în tabletă prin același vârtej de scântei ca la cadrul 11.

---
### Cadrul 24 · 1:20,0 – 1:23,5 (3,5 s) · „Noapte bună”

**Pe scurt:** 20:00, Maria în pat; din tabletă se aude „Noapte bună!”; Ana pornește povestea de noapte.

**Cine vorbește și replica exactă:**
- KOOLI (din afara cadrului: vocea vine din tabletă, în șoaptă; Kooli NU se vede): „Noapte bună!” · 1:21,0 – 1:22,0
- NARATOR (din afara cadrului): „Seara, povestea de noapte…” · de la 1:22,4 (continuă în cadrul 25)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** fața Mariei pe pernă și tableta de pe noptieră, în centru.

**Atașează la START:** `fisa-maria.png`, `fisa-ana.png`, `plan-dormitor.png`, `recuzita.png`  
**Atașează la FINAL:** `c24-start.png`, `fisa-maria.png`, `fisa-ana.png`, `plan-dormitor.png`, `recuzita.png`  
**Salvează ca:** `c24-start.png`, `c24-final.png`, apoi clipul `c24-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 24 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:20,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's face on the pillow and the tablet on the nightstand. Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos. ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Medium shot of the bedroom: Maria lies in bed under the light-blue blanket pulled up to her chin, only her face and pigtails visible (her dress is hidden), the plush calf next to her pillow. Ana sits on the left edge of the bed, turned towards Maria. The tablet lies flat on the nightstand on the right, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin. Both have gentle smiles.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. A whispered voice will come from the tablet later, but nobody in the frame moves their lips. Maria: lips closed, sleepy smile. Ana: lips closed, gentle smile.

CAMERA: medium shot, 35 mm lens, camera at 0.9 m; START of a slow 15 cm push-in; focus on Maria's face and Ana.

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: Maria's face on the pillow and the tablet on the nightstand inside the central 9:16 column; Ana at the left edge.

MOOD: a tender bedtime ritual.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, pyjamas with logos, scary shadows, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 24 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:23,5 in the ad.

Use the attached START image of this shot (c24-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: the camera is 15 cm closer; Ana strokes Maria's hair; Maria's eyes are half closed with a sleepy closed-lip smile. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's face on the pillow and the tablet on the nightstand. Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos. ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same bedroom, slightly closer: Ana, sitting on the edge of the bed, strokes Maria's hair once with her right hand, a gentle closed-lip smile; Maria's eyes are half closed with a sleepy closed-lip smile; the tablet lies flat on the nightstand with its plain bright green screen.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: closed-lip smile. Maria: sleepy closed-lip smile.

CAMERA: same 35 mm lens, end of the 15 cm push-in.

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: Maria's face and the tablet inside the central 9:16 column.

MOOD: a tender bedtime ritual.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, pyjamas with logos, scary shadows, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 24 (ad 01) - VIDEO, image-to-video. First frame: c24-start.png. Last frame: c24-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow push-in of 15 cm.

ACTION TIMELINE (seconds from the start of the shot):
- 0.6-0.9 s: Ana reaches over and taps the tablet on the nightstand once
- 1.0-2.0 s: (a whispered voice comes from the tablet, added later) Maria smiles sleepily, eyes half closed
- 2.2-2.5 s: Ana taps the tablet again
- 3.0-3.5 s: Ana strokes Maria's hair once

MOUTHS: The whispered voice comes from the tablet; Kooli is NOT visible. Nobody in the frame moves their lips: Ana and Maria keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** KOOLI (din afara cadrului: vocea vine din tabletă, în șoaptă; Kooli NU se vede): „Noapte bună!” · 1:21,0 – 1:22,0 · NARATOR (din afara cadrului): „Seara, povestea de noapte…” · de la 1:22,4 (continuă în cadrul 25)
- 🎵 **Muzică și efecte:** Liniște de noapte (un ceas mic, foarte încet); muzica: varianta de cântec de leagăn a temei (pian + cutie muzicală, 88 BPM), −14 dB; vocea lui Kooli în șoaptă, din tabletă.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C13 (ecranul de seară al celor mici: 🌙 mare, Kooli din aplicație, butonul 🌙▶). Fără lip-sync: Kooli nu se vede.
- 💬 **Subtitrare (varianta 9:16):** S21: „● Noapte bună!” · 1:21,0 – 1:22,0; S22 începe la 1:22,4

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fața Mariei pe pernă și tableta de pe noptieră, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Kooli NU apare; nimeni nu mișcă buzele pe „Noapte bună!”.
- [ ] Pătura e trasă până la bărbie: rochița nu se vede.

---
### Cadrul 25 · 1:23,5 – 1:28,0 (4,5 s) · „Ecranul se întunecă”

**Pe scurt:** Tableta de pe noptieră se întunecă încet; focusul trece pe Maria, care adoarme.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Seara, povestea de noapte are doar sunet, iar ecranul se întunecă încet.” · 1:22,4 – 1:27,6

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** tableta (prim-plan) și fața Mariei (fundal), pe axa centrală.

**Atașează la START:** `fisa-maria.png`, `plan-dormitor.png`, `recuzita.png`  
**Atașează la FINAL:** `c25-start.png`, `fisa-maria.png`, `plan-dormitor.png`, `recuzita.png`  
**Salvează ca:** `c25-start.png`, `c25-final.png`, apoi clipul `c25-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 25 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:23,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet in the foreground and Maria's face behind it, on the centre line. Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Close shot at nightstand height: the tablet lying flat on the light-wood nightstand in sharp focus in the foreground, its screen is a plain, flat, evenly lit bright chroma-key green (#00B140) for compositing: no text, no interface, no reflections, and no green light spilling onto skin; the small warm night lamp beside it. In the blurred background, Maria's face on the white pillow under the light-blue blanket, eyes half closed, the plush calf beside her.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Maria: lips closed, drowsy.

CAMERA: close shot, 50 mm lens, camera at nightstand height, locked; START focus on the tablet, Maria soft; ready for a rack focus to Maria.

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00. The night lamp slightly dimmer than in the previous shot.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: the tablet (low) and Maria's face (higher) both on the vertical centre line inside the 9:16 column.

MOOD: peace: the day closes.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli, Ana, open eyes at the end, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 25 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:28,0 in the ad.

Use the attached START image of this shot (c25-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: the focus is now on Maria's sleeping face, eyes closed, peaceful; the tablet in the foreground is soft; the night lamp a little dimmer. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: the tablet in the foreground and Maria's face behind it, on the centre line. Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same shot with the focus now on Maria's sleeping face: eyes closed, peaceful, the blanket rising slowly with her breath; the tablet in the foreground is soft and out of focus, its screen still plain bright green (it is darkened later in compositing); the night lamp slightly dimmer.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Maria: asleep, lips closed.

CAMERA: same 50 mm lens, locked; focus on Maria (rack focus completed).

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00. The night lamp slightly dimmer than in the previous shot.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: as in START.

MOOD: peace: the day closes.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli, Ana, open eyes at the end, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 25 (ad 01) - VIDEO, image-to-video. First frame: c25-start.png. Last frame: c25-final.png.

CLIP LENGTH: the shot lasts 4.5 seconds. If the model cannot make a 4.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 4.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: locked camera, rack focus from the tablet to Maria at 1.5 s.

ACTION TIMELINE (seconds from the start of the shot):
- 0.3-4.1 s: the warm light in the room dims very slightly
- 1.5-1.8 s: rack focus from the tablet to Maria
- 1.5-3.0 s: Maria's eyelids slowly close
- 3.0-4.5 s: she is asleep, breathing slowly, the blanket rising gently

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Seara, povestea de noapte are doar sunet, iar ecranul se întunecă încet.” · 1:22,4 – 1:27,6
- 🎵 **Muzică și efecte:** Din tabletă, foarte încet (−28 dB): o voce caldă de femeie care citește (Povestitoarea), neinteligibilă, doar ca murmur; scade la −40 dB până la 1:28,0. Cutia muzicală continuă.
- 🖼️ **Pe ecran / compoziție:** Pe ecranul verde: C14 (înregistrarea poveștii de noapte: ecranul se întunecă treptat, 🌙). Fără text.
- 💬 **Subtitrare (varianta 9:16):** S22: „Seara, povestea de noapte are doar sunet, iar ecranul se întunecă încet.” · 1:22,4 – 1:27,6

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Ecranul e verde plat, fără text și fără interfață; nu aruncă lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: tableta (prim-plan) și fața Mariei (fundal), pe axa centrală.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] La final Maria are ochii închiși.

---
### Cadrul 26 · 1:28,0 – 1:31,5 (3,5 s) · „Ana la ușă”

**Pe scurt:** Ana, în prag, se uită la Maria care doarme, respiră ușurată și trage ușa.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „Ce a învățat la grădiniță continuă acasă,” · 1:28,2 – 1:31,5 (continuă în cadrul 27)

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** fața Anei în ușă (sus, în centru) și Maria în pat (jos).

**Atașează la START:** `fisa-ana.png`, `fisa-maria.png`, `plan-dormitor.png`  
**Atașează la FINAL:** `c26-start.png`, `fisa-ana.png`, `fisa-maria.png`, `plan-dormitor.png`  
**Salvează ca:** `c26-start.png`, `c26-final.png`, apoi clipul `c26-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 26 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:28,0 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face in the doorway (upper centre) and Maria in bed (lower centre). Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects. The white bedroom door is open; the warm hallway is visible behind it.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Night shot from beside the bed towards the door: Ana stands in the open bedroom doorway (centre, upper part of the frame), the warm hallway light behind her outlining her, her face softly lit by the night lamp, looking at the sleeping Maria; her right hand on the door handle. Maria sleeps in the foreground at the bottom of the frame, softly out of focus, under the light-blue blanket.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: lips closed. Maria: asleep, lips closed.

CAMERA: 35 mm lens, camera beside the bed at 1.0 m, locked; focus on Ana; Maria soft in the foreground.

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00. Hallway 3000 K behind Ana (warm outline); night lamp 2700 K on her face; blue moonlight on the bed.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: Ana's face upper centre and Maria lower centre, both inside the central 9:16 column.

MOOD: relief, love, quiet.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 26 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:31,5 in the ad.

Use the attached START image of this shot (c26-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Ana, with a relieved closed-lip smile, has pulled the door almost closed, leaving a narrow stripe of warm light across the floor and the blanket. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Ana's face in the doorway (upper centre) and Maria in bed (lower centre). Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects. The white bedroom door is open; the warm hallway is visible behind it.

CHARACTERS IN FRAME: ANA (match the attached Ana character sheet exactly): a 34-year-old Romanian mother, warm and ordinary, not a model; shoulder-length wavy chestnut-brown hair, brown eyes, natural look with no strong makeup, soft friendly face; a loose sage-green knitted sweater, mid-blue jeans, simple white sneakers with no logos; no jewellery, no visible brands. MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same shot: Ana has pulled the white door almost closed; her face and shoulder still show in the gap, with a relieved closed-lip smile; a narrow stripe of warm hallway light falls across the floor and the blanket; Maria sleeps.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Ana: relieved closed-lip smile. Maria: asleep, lips closed.

CAMERA: same 35 mm lens, locked.

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00. Hallway 3000 K behind Ana (warm outline); night lamp 2700 K on her face; blue moonlight on the bed.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: as in START.

MOOD: relief, love, quiet.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 26 (ad 01) - VIDEO, image-to-video. First frame: c26-start.png. Last frame: c26-final.png.

CLIP LENGTH: the shot lasts 3.5 seconds. If the model cannot make a 3.5-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.5 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- 0.6-1.6 s: Ana leans her temple against the door frame, looking at Maria
- 1.6-2.4 s: she exhales; her shoulders drop
- 2.4-3.0 s: a soft closed-lip smile
- 3.0-3.5 s: she slowly pulls the door, leaving a stripe of light

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „Ce a învățat la grădiniță continuă acasă,” · 1:28,2 – 1:31,5 (continuă în cadrul 27)
- 🎵 **Muzică și efecte:** Cutia muzicală; un scârțâit foarte moale al ușii la 1:31,0.
- 🖼️ **Pe ecran / compoziție:** Fără text.
- 💬 **Subtitrare (varianta 9:16):** S23 (prima jumătate): „Ce a învățat la grădiniță continuă acasă,” · de la 1:28,2

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Ana seamănă cu fișa ei: păr castaniu ondulat până la umeri, ochi căprui, fără machiaj strident, pulover verde-salvie, blugi.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fața Anei în ușă (sus, în centru) și Maria în pat (jos).
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.

---
### Cadrul 27 · 1:31,5 – 1:34,5 (3,0 s) · „Maria doarme”

**Pe scurt:** Prim-plan: Maria doarme strângând vițelul de pluș; fâșia de lumină se îngustează.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „…în zece minute bune pe zi.” · 1:31,5 – 1:33,8

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** fața Mariei, în centru.

**Atașează la START:** `fisa-maria.png`, `plan-dormitor.png`, `recuzita.png`  
**Atașează la FINAL:** `c27-start.png`, `fisa-maria.png`, `plan-dormitor.png`, `recuzita.png`  
**Salvează ca:** `c27-start.png`, `c27-final.png`, apoi clipul `c27-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 27 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:31,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's face. Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects. Here only a close part of the set is visible: the white pillow, the light-blue blanket and the plush calf.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Close-up at pillow height: Maria sleeps with her eyes closed, her cheek on the white pillow, hugging the brown-and-white plush calf under her arm, the light-blue blanket up to her chin (her dress not visible); a stripe of warm light from the door lies across the blanket.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Maria: asleep, lips closed.

CAMERA: close-up, 85 mm lens, camera at pillow height; START of a 5 cm push-in; focus on her face.

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00. A warm 3000 K stripe of light from the door across the blanket; soft blue moonlight elsewhere.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: Maria's face centred in the 9:16 column.

MOOD: deep peace.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli, Ana, open eyes, other people.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 27 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:34,5 in the ad.

Use the attached START image of this shot (c27-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Maria hugs the plush calf closer with a tiny closed-lip smile; the warm light stripe is narrower; the camera is 5 cm closer. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Maria's face. Nothing important outside that column.

SET: a cosy child's bedroom at night (20:00): a small light-wood bed with a light-blue blanket and a white pillow, a brown-and-white plush toy calf on the pillow, a light-wood nightstand on the right with a small warm night lamp and a simple tablet with no brand, a thin light-grey frame and a plain light-grey back with no logo lying flat, a window with cream curtains on the left letting in soft blue moonlight, a white door to a warmly lit hallway; no posters, no writing, no religious objects. Here only a close part of the set is visible: the white pillow, the light-blue blanket and the plush calf.

CHARACTERS IN FRAME: MARIA (match the attached Maria character sheet exactly): a 5-year-old Romanian girl, about 110 cm tall; two chestnut-brown pigtails with small plain yellow hair ties, straight bangs, round rosy cheeks, big brown eyes; a knee-length yellow dress with white polka dots, blue tights, simple white shoes with no logos.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same close-up: Maria, still asleep with her eyes closed, hugs the plush calf closer with a tiny closed-lip smile; the warm stripe of light across the blanket is narrower.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Maria: asleep, a tiny closed-lip smile.

CAMERA: same 85 mm close-up, end of the 5 cm push-in.

LIGHTING: key = the small night lamp on the nightstand on the right, 2700 K, warm and soft; fill = weak blue moonlight, 6500 K, through the cream curtains from the left; the hallway beyond the door is warm 3000 K; any screen glow is added later, not here; time 20:00. A warm 3000 K stripe of light from the door across the blanket; soft blue moonlight elsewhere.

COLOUR GRADE: soft night grade, muted blue moonlight with small warm amber pockets from the lamp, low contrast, cosy and safe, never dark or scary.

COMPOSITION: Maria's face centred in the 9:16 column.

MOOD: deep peace.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, Kooli or any mascot or cartoon character, blue sparks, Kooli, Ana, open eyes, other people.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 27 (ad 01) - VIDEO, image-to-video. First frame: c27-start.png. Last frame: c27-final.png.

CLIP LENGTH: the shot lasts 3.0 seconds. If the model cannot make a 3.0-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 3.0 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

CAMERA: slow push-in of 5 cm.

ACTION TIMELINE (seconds from the start of the shot):
- 1.0-1.6 s: Maria, asleep, hugs the plush calf closer
- 1.6-2.3 s: a tiny closed-lip smile
- 2.5-3.0 s: the warm stripe of light narrows as the door closes

MOUTHS: Nobody talks in this shot: all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „…în zece minute bune pe zi.” · 1:31,5 – 1:33,8
- 🎵 **Muzică și efecte:** Cutia muzicală; liniște.
- 🖼️ **Pe ecran / compoziție:** Topire 1:34,3 – 1:34,8 în cadrul final.
- 💬 **Subtitrare (varianta 9:16):** S23 (a doua jumătate): „în zece minute bune pe zi.” · până la 1:33,8

**Verifică înainte să mergi mai departe:**
- [ ] În video NIMENI nu mișcă buzele.
- [ ] Maria seamănă cu fișa ei: două codițe castanii cu breton, obraji rotunzi, rochiță galbenă cu buline albe, colanți albaștri.
- [ ] Niciun text, nicio siglă, nicio marcă în imagine.
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: fața Mariei, în centru.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Ochii Mariei rămân închiși tot timpul.

---
### Cadrul 28 · 1:34,5 – 1:38,5 (4,0 s) · „Cadrul final”

**Pe scurt:** Kooli salută pe un fundal crem; deasupra lui, la montaj: sigla sKOOLplay și „Fără reclame, fără străini”.

**Cine vorbește și replica exactă:**
- NARATOR (din afara cadrului): „sKOOLplay. Fără reclame, fără străini.” · 1:34,8 – 1:37,6

**Buzele cui se mișcă:** nimeni. **Zona sigură 9:16:** coloana centrală: sigla sKOOLplay (sus), promisiunea, Kooli (jos). Totul în 608×1080.

**Atașează la START:** `referinte/kooli.png`  
**Atașează la FINAL:** `c28-start.png`, `referinte/kooli.png`  
**Salvează ca:** `c28-start.png`, `c28-final.png`, apoi clipul `c28-video.mp4`.

**START** (copiază tot blocul în Nano Banana):
```text
SHOT 28 (ad 01, "Seara cu Maria") - START FRAME: the first frame of the shot, at 1:34,5 in the ad.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli in the lower half; the empty upper half reserved for the logo and one line of text. Nothing important outside that column.

SET: no room. A clean end-card plate: a soft cream (#F4EBDD) background with a gentle light-blue gradient towards the edges and slow floating golden sparkles; the upper half of the frame is completely empty for graphics added later in editing.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Kooli stands full body in the lower centre of the frame facing the camera, waving with his right glove, mouth closed in a smile, flame tips flickering; slow floating golden sparkles around him. The upper half of the frame is empty. There are no humans.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Kooli: mouth closed in a smile (the narrator speaks, not Kooli). There are no humans in this frame.

CAMERA: 35 mm lens, frontal, camera at Kooli's chest height, locked; everything in focus; clean background for graphics.

LIGHTING: soft, even, warm studio light from the front, no harsh shadows; the thin light-blue outline of Kooli's flame glows gently; a soft contact shadow under his sneakers.

COLOUR GRADE: clean, bright, airy cream grade.

COMPOSITION: Kooli centred horizontally, his full body in the lower part of the frame (from about y=580 down to y=1040); the upper part (y=0 to 560) completely empty for the logo and the line of text added in editing; everything inside the central 9:16 column.

MOOD: a friendly, confident sign-off.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, humans, any lettering other than "Kooli" on his belly, logos generated in the image, text.

Reply with the image only, 16:9, no text.
```

**FINAL** (în aceeași conversație, cu imaginea START atașată):
```text
SHOT 28 (ad 01, "Seara cu Maria") - FINAL FRAME: the last frame of the shot, at 1:38,5 in the ad.

Use the attached START image of this shot (c28-start.png) as the base. Keep everything identical to it - the same set with the props in the same places, the same characters with the same faces, hair and clothes, the same light direction and colour temperature, the same lens and the same colour grade - except: Kooli now stands with his gloves on his hips like in the reference, winking with his left eye, mouth closed in a smile. Here is the full description of this final frame:

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality (high-end animation studio look, but do not copy any existing film or character). Soft rounded shapes, stylised family-film proportions (slightly larger heads, big expressive eyes), clearly animated and NOT photorealistic. Physically based rendering with soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft fabric and wood textures, warm cinematic lighting, gentle film-like depth of field, very light film grain. Palette: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A, over warm light-wood #D8B48A, cream #F4EBDD and soft greys; no neon, no aggressive red. All humans are ordinary, warm Romanian people animated in the same 3D style as Kooli.

FORMAT: 16:9 landscape, 1920x1080. A vertical 9:16 safe area (608x1080, the central column from x=656 to x=1264) will be cropped later for phones; inside it: Kooli in the lower half; the empty upper half reserved for the logo and one line of text. Nothing important outside that column.

SET: no room. A clean end-card plate: a soft cream (#F4EBDD) background with a gentle light-blue gradient towards the edges and slow floating golden sparkles; the upper half of the frame is completely empty for graphics added later in editing.

CHARACTERS IN FRAME: KOOLI (match the attached kooli.png reference exactly; identical in every shot): a friendly cartoon flame character exactly 45 cm tall (he reaches the waist of a five-year-old and the knee of an adult; he never changes size). His body is a rounded, slightly egg-shaped royal-blue (#1E4FD8) flame, glossy like soft rubber, with gentle darker-blue shading. The top of his head rises into three curved flame tips that sweep up and back towards the upper LEFT of the image when he faces the camera (one big main tip and two smaller tips below it on the left side), edged with a thin glowing light-blue (#7FD3FF) outline; the tips always flicker softly like a calm flame. Round, thick golden-yellow (#FFC21A) glasses whose arms disappear into the sides of his head. Big blue eyes with black pupils and two white highlight dots each, small dark-blue eyebrows. A wide friendly smile with a pink tongue; when he is not speaking his mouth is closed in a smile. On his belly the word "Kooli" in golden-yellow hand-lettered script with a swoosh underline (the only lettering allowed in the image, taken from the reference). A small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces us, just above the "Kooli" lettering. Blue cartoon gloves with four fingers (three fingers and a thumb) and golden-yellow cuffs at the wrists. Short blue legs, blue sneakers with yellow soles and yellow laces. From behind he is a smooth glossy blue back with no lettering and no badge. NO hair, NO ears, NO nose, NO clothes, no sharp teeth. He is not real fire: nothing burns, no smoke, no heat haze; he gives off a soft blue glow that lights nearby faces.

ACTION, POSES, HANDS, GAZE AND EXPRESSIONS: Same plate: Kooli stands in the lower centre with both gloves on his hips like in the reference pose, winking with his left eye, mouth closed in a smile; golden sparkles floating; the upper half empty.

MOUTH RULE: nobody in the frame is talking; all mouths are closed. Kooli: mouth closed in a smile while winking. No humans.

CAMERA: same 35 mm lens, locked.

LIGHTING: soft, even, warm studio light from the front, no harsh shadows; the thin light-blue outline of Kooli's flame glows gently; a soft contact shadow under his sneakers.

COLOUR GRADE: clean, bright, airy cream grade.

COMPOSITION: as in START.

MOOD: a friendly, confident sign-off.

Do not include: humans talking, open human mouths, human lip movement, visible human teeth, extra or missing fingers, deformed hands, text, letters, numbers, subtitles, logos, watermarks, brand names, user interface or readable content on screens, green light on skin, religious symbols, rankings or scoreboards, blood, danger, crying, scary mood, real fire, smoke, burning, photorealism, likeness of real people, hair on Kooli, ears on Kooli, nose on Kooli, clothes on Kooli, five-fingered gloves on Kooli, Kooli's badge on the viewer's left or missing, Kooli without glasses, flame tips pointing to the right, Kooli bigger or smaller than 45 cm, extra lettering on Kooli, humans, any lettering other than "Kooli" on his belly, logos generated in the image, text.

Reply with the image only, 16:9, no text.
```

**MIȘCARE (video)** (în Veo sau Kling, cu START ca primul cadru și FINAL ca ultimul):
```text
SHOT 28 (ad 01) - VIDEO, image-to-video. First frame: c28-start.png. Last frame: c28-final.png.

CLIP LENGTH: the shot lasts 4.0 seconds. If the model cannot make a 4.0-second clip, generate its shortest length (usually 5 s); the editor will speed it up or cut it to 4.0 s. Keep the timing proportional.

LOOK: the same 3D animated family-film look as the two frames. Keep every face, hairstyle, outfit, prop, light direction and colour exactly as in the frames; no morphing, no new objects, no new people, no cuts.

KOOLI: keep his design exactly as in the frames and in kooli.png: glossy royal-blue flame body, three flame tips sweeping to the upper left that flicker softly the whole time, thick round golden-yellow glasses, "Kooli" in yellow script on his belly, the small gold shield badge on his left chest (the viewer's right), four-fingered blue gloves with yellow cuffs, blue sneakers with yellow soles and laces; he stays 45 cm tall; he is not real fire, no smoke.

CAMERA: locked camera.

ACTION TIMELINE (seconds from the start of the shot):
- 0.3-1.1 s: Kooli waves twice with his right glove, mouth closed
- 1.5-1.9 s: he puts his gloves on his hips like in the reference
- 2.3-2.6 s: he winks with his left eye
- 3.7-4.0 s: (fade to black: done in editing)
- the whole time: his flame tips flicker gently; golden sparkles drift upwards

MOUTHS: Nobody talks in this shot: Kooli's mouth stays closed in a smile, and all humans keep their mouths closed the whole time.

SOUND: none needed; generate the clip silent or mute it. Voices, music and effects are added later in editing. No text or subtitles on screen.
```

**Note pentru montaj:**
- 🎙️ **Voce:** NARATOR (din afara cadrului): „sKOOLplay. Fără reclame, fără străini.” · 1:34,8 – 1:37,6
- 🎵 **Muzică și efecte:** Muzica: strum de ukulele + glockenspiel final la 1:37,8; se oprește la 1:38,5.
- 🖼️ **Pe ecran / compoziție:** Vezi capitolul 5 (cadrul final): doar sigla sKOOLplay + „Fără reclame, fără străini”. Stingere în negru 1:38,2 – 1:38,5.
- 💬 **Subtitrare (varianta 9:16):** — (fără subtitrare: textul e chiar pe cadrul final)

**Verifică înainte să mergi mai departe:**
- [ ] Insigna-scut aurie e pe pieptul STÂNG al lui Kooli, adică în DREAPTA ta când te privește, deasupra scrisului „Kooli”.
- [ ] Vârfurile flăcării merg spre stânga-sus (3 limbi), cu contur subțire albastru-deschis luminos.
- [ ] Ochelarii lui Kooli: rotunzi, aurii, cu ramă groasă; ochii albaștri.
- [ ] Mănuși cu 4 degete (trei + degetul mare) și manșete galbene; teniși albaștri cu talpă și șireturi galbene.
- [ ] Kooli nu are păr, urechi, nas sau haine; are 45 cm (cam până la mijlocul Mariei).
- [ ] În video NIMENI nu mișcă buzele, nici Kooli (vorbește naratorul).
- [ ] Niciun text, nicio siglă, nicio marcă în imagine (singurul scris permis: „Kooli” pe burta lui).
- [ ] Zona sigură 9:16 (treimea din mijloc a lățimii) conține: coloana centrală: sigla sKOOLplay (sus), promisiunea, Kooli (jos). Totul în 608×1080.
- [ ] START și FINAL au același loc, aceeași lumină, aceleași haine și aceleași fețe.
- [ ] Partea de sus a cadrului e goală (acolo vin sigla și textul la montaj).
- [ ] Nicio siglă și niciun text generate în imagine.

---

## 4. Vocea și sunetul

### 4.1 Scriptul audio complet, cu timpi

Ritmul: cam 2,3 cuvinte pe secundă; Kooli vorbește puțin mai rar. Pronunție: **„sKOOLplay” = „scul-plei”**.

| # | Timp | Cine | Replica exactă | Cadrul |
|---|---|---|---|---|
| R01 | 0:00,6 – 0:03,4 | NARATOR (din afara cadrului; voce de femeie) | „Ce a făcut azi copilul meu la grădiniță?” | 01 |
| R02 | 0:03,7 – 0:05,9 | NARATOR | „Orice părinte vrea să știe.” | 02 |
| R03 | 0:06,7 – 0:15,0 | NARATOR | „Educatoarea vă trimite raportul zilei: ce au făcut, două întrebări pentru drumul spre casă și un joc de cinci minute.” | 03–04 |
| R04 | 0:15,5 – 0:21,6 | NARATOR | „Cu sKOOLplay, tot pe telefon aflați când a ajuns, când a plecat și cu cine.” | 05–06 |
| R05 | 0:22,1 – 0:26,5 | NARATOR | „Iar la «Ce ați făcut azi?», răspunsul nu mai e «nimic».” | 07 |
| R06 | 0:27,5 – 0:34,0 | NARATOR | „Acasă, dumneavoastră hotărâți: câte minute pe zi, ce poate alege singură și ora de culcare.” | 08–09 |
| R07 | 0:37,5 – 0:39,6 | KOOLI (în cadru) | „Bună seara! Bine ai venit!” | 11 |
| R08 | 0:40,1 – 0:44,4 | NARATOR | „Nimic de citit: Kooli vorbește, iar Maria alege cu degetul.” | 12–13 |
| R09 | 0:44,7 – 0:50,3 | NARATOR | „Tema de azi de la grădiniță continuă acasă, cu jocuri pe aceeași temă.” | 13–14 |
| R10 | 0:50,7 – 0:51,4 | KOOLI (în cadru) | „Ascultă!” | 15 |
| — | 0:51,6 – 0:52,8 | sunet din tabletă | „muu” (sunetul real al vacii din aplicație, `public/audio/sunete/animale/vaca.mp3`) | 15 |
| R11 | 0:52,9 – 0:53,9 | KOOLI (în cadru) | „Ce animal este?” | 15 |
| R12 | 0:54,9 – 0:56,0 | KOOLI (în cadru) | „Mai încearcă!” | 16 |
| R13 | 0:57,1 – 0:57,9 | KOOLI (în cadru) | „Bravo!” | 17 |
| R14 | 0:58,2 – 1:00,8 | NARATOR | „Fără cronometru, fără puncte, fără grabă.” | 17–18 |
| R15 | 1:01,1 – 1:05,4 | KOOLI (în cadru, citește) | „Iese un pui mic și galben. Puiul face: mac, mac.” | 18–19 |
| R16 | 1:05,8 – 1:06,4 | KOOLI (în cadru) | „Uite!” | 19 |
| R17 | 1:06,7 – 1:12,3 | NARATOR | „Și uneori, o mică surpriză în poienița lui Kooli: fără bănuți, fără reclame.” | 20–21 |
| R18 | 1:12,5 – 1:16,9 | NARATOR | „După minutele alese de dumneavoastră, soarele de pe ecran apune.” | 21–22 |
| R19 | 1:17,2 – 1:19,0 | KOOLI (în cadru) | „Gata! La revedere!” | 23 |
| R20 | 1:21,0 – 1:22,0 | KOOLI (din afara cadrului: din tabletă, în șoaptă) | „Noapte bună!” | 24 |
| R21 | 1:22,4 – 1:27,6 | NARATOR | „Seara, povestea de noapte are doar sunet, iar ecranul se întunecă încet.” | 24–25 |
| R22 | 1:28,2 – 1:33,8 | NARATOR | „Ce a învățat la grădiniță continuă acasă, în zece minute bune pe zi.” | 26–27 |
| R23 | 1:34,8 – 1:37,6 | NARATOR | „sKOOLplay. Fără reclame, fără străini.” | 28 |

Numărătoarea: naratorul 155 de cuvinte, Kooli 28 de cuvinte. Prima voce la 0:00,6, ultima se termină la 1:37,6.

### 4.2 Regia vocilor

- **Naratoarea:** femeie, 35–40 de ani, caldă, calmă, de încredere, ca o prietenă care e și ea mamă; zâmbetul se aude în
  voce; vorbește părintelui cu „dumneavoastră”. Nu apare niciodată în imagine. O generezi în ElevenLabs, replică cu
  replică (R01, R02…), ca să le poți potrivi exact pe timpi.
- **Kooli:** vocea **masculină** a lui Kooli din aplicație: caldă, jucăușă, de băiat mare, rar și clar. Toate replicile
  lui din reclamă sunt propoziții care **există deja, înregistrate, în aplicația celor mici** („Bună seara!”, „Bine ai
  venit!”, „Ascultă!”, „Ce animal este?”, „Mai încearcă!”, „Bravo!”, „Uite!”, „Gata!”, „La revedere!”, „Noapte bună!” și
  pagina din „Puiul de rață”). Cel mai bine le iei direct din aplicație (`public/audio/kooli/texte/M/`; echipa îți
  scoate fișierele exacte), ca să fie identice cu ce aude copilul acasă. Kooli nu îi spune Mariei pe nume.
- „Noapte bună!” (R20) e **în șoaptă**, ca venind din difuzorul tabletei (un filtru ușor de difuzor mic).
- **Nicio altă voce.** Singura excepție: murmurul **neinteligibil** al poveștii de noapte (o voce caldă de femeie, la
  −28 dB, scade la −40 dB), în cadrul 25.

### 4.3 Muzica și efectele

- **Muzica (toată reclama):** temă originală, caldă, **92 BPM** (ukulele, xilofon, pian, bătăi din palme discrete), la
  **−12 dB** sub voce; **−16 dB** în jocul cu sunete și în poveste (cadrele 15–20); la **1:20,0** trece într-un **cântec
  de leagăn** pe aceeași temă (pian + cutie muzicală, 88 BPM, −14 dB); final cu ukulele și glockenspiel la **1:37,8**,
  oprire la 1:38,5.
- **Efecte, în ordine:** păsărele și frunze (01) · vibrație dublă (0:04,0) · clic (0:07,0) · clanță și pași mici
  (0:14,4) · ușă care scârțâie, pași pe pavaj, glockenspiel (0:15,0–0:16,0) · „ding” de notificare (0:20,0) · pași în
  frunze și trei note pizzicato (0:23,6 / 0:24,0 / 0:24,4) · patru atingeri pe sticlă (0:27,4–0:28,3) · trei clicuri
  (0:30,8 / 0:32,1 / 0:33,3) · clic (0:34,0) · „sclipit” (0:36,7) · „plim” (0:40,4) · clicuri (0:43,8 / 0:46,2) ·
  „boing” (0:47,4) · „muu” (0:51,6) · „tic” neutru, NU sunet de greșeală (0:54,4) · clopoțel de răspuns corect și trei
  bătăi din palme (0:56,9–0:58,6) · foșnet de pagină (1:00,2) · clopoței de vânt (1:06,0) · „mac” al raței din aplicație
  (1:08,0) · foșnet de material (cadrul 21) · xilofon care coboară (1:13,0–1:16,0) · „sclipit” invers (1:19,1) · ceas
  mic, foarte încet (cadrul 24) · ușă foarte moale (1:31,0).
- Râsete de copii foarte discrete, fără cuvinte, doar dacă e nevoie.

---

## 5. Montajul și cadrul final

### 5.1 Ordinea de asamblare

1. Pune clipurile `c01-video.mp4` … `c28-video.mp4` pe linia de timp, în ordine, fiecare tăiat (sau accelerat) exact la
   durata lui: timpii sunt continui, fără goluri, de la 0:00,0 la 1:38,5.
2. Pune vocea (R01–R23) exact pe timpii din tabelul de la 4.1.
3. Fă **lip-sync doar pe Kooli** (cadrele 11, 15, 16, 17, 18, 19, 23). Pe oameni, niciodată.
4. Pune **capturile reale** pe ecranele verzi (tabelul de mai jos), cu urmărire (tracking) unde ecranul se mișcă. Unde
   Kooli e „ieșit” din tabletă (cadrele 11–22), **Kooli din aplicație se maschează** pe captură; reapare la 1:19,7.
5. Adaugă luciul cald al ecranelor pe fețe și pe mâini (02, 04, 14, 17, 22, 24, 25), discret.
6. Pune muzica și efectele (capitolul 4.3). Tranziții: intrare din negru 0:00,0 – 0:00,4; topire 1:34,3 – 1:34,8 (cadrul
   27 → 28); stingere în negru 1:38,2 – 1:38,5; în rest, tăieturi simple.
7. Pune subtitrările (doar în varianta 9:16; în 16:9 doar dacă hotărăști tu).
8. Exportă **16:9 (1920×1080)** și **9:16 (1080×1920)**, decupând coloana din mijloc (x 656–1264) și mărind-o.

### 5.2 Capturile din aplicație (pentru ecranele verzi)

Se fac pe **serverul de test**, cu comutatoarele `GRADINITA` și `ACASA_MICI` pornite: grădinița demo → grupa mijlocie
„Fluturașii” → copilul **Maria** → „Părinții” → pagina părintelui. Acasă: un cont de familie de test, copilul **Maria, 5
ani**, legat de pagina ei de la grădinița demo (⚙️ Setări → „🌉 Azi la grădiniță” → 🔎 Verificați linkul → 🌉 Legați). În
„🗓️ Anul grupei”, săptămâna „Animalele de la fermă”; capturile de acasă **luni, după ora 18:00**. Nicio captură cu date
reale ale vreunui copil.

| Cod | Ecranul | Ce se vede | Cadre |
|---|---|---|---|
| C1 | pagina părintelui → „🔔 Notificări” | „🌙 Ziua lui Maria la grădiniță” (necitit) | 02, 03 |
| C2 | „🌙 Ziua de azi la grădiniță” | ce a făcut Maria, cele 2 întrebări pentru drum, jocul de 5 minute (textul de mai jos) | 03 |
| C3 | „🔔 Notificări” | „👋 Maria a plecat de la grădiniță”, „La ora 17:30, cu …” (cum îl scrie demo-ul) | 06 |
| C4a | 👪 Zona părintelui → Maria → ⚙️ Setări → „Minute pe zi” | „10 min” ales; decupat fără „15 min ⭐”, „20 min ⭐” și rândul despre Premium | 09 |
| C4b | aceeași pagină → „Joaca liberă” | comutatorul pornit | 09 |
| C4c | aceeași pagină → „🌙 Ora de culcare” | „de la 20:00” ales | 09 |
| C5 | aceeași pagină, sus | butonul „🧸 Deschideți pentru Maria” | 10 |
| C6 | ecranul celor mici | soarele, ▶ drumul zilei, cardul „🌉 Azi la grădiniță · 🐄 Animalele de la fermă…”, căsuțele, 🌼; Kooli mascat | 11–13 |
| C7 | cardul „Azi la grădiniță” deschis | tema zilei, butoanele 🐾 și 🃏 | 13 |
| C8 | 🐾 Animale | grila cu animale, filele 🐾 🦕 🎧 | 13 |
| C9a | 🎧 „Ce animal este?” | 🔊 sus, pozele (vaca și rața printre ele) | 15 |
| C9b | aceeași rundă | după atingerea raței: nimic roșu, niciun X | 16 |
| C9c | aceeași rundă | vaca strălucind | 17 |
| C10 | 📖 „Puiul de rață”, pagina a doua | 🐣 💛 „Iese un pui mic și galben. Puiul face: mac, mac.” | 18 |
| C11 | 🌼 Poienița lui Kooli (înregistrare) | iazul cu rața și puii ei apare; degetul atinge rața | 20 |
| C12 | finalul minutelor (înregistrare) | soarele coboară, „Gata pe azi!” | 22, 23 |
| C13 | după ora de culcare | 🌙 mare, Kooli, butonul 🌙▶ | 24 |
| C14 | 🌙 povestea de noapte (înregistrare) | ecranul se întunecă încet | 25 |

Textul raportului pentru C2 (se scrie în demo, în raportul Mariei): Ce am făcut: „Azi am vorbit despre puii animalelor
de la fermă: vițelul, mielul, puiul de rață. Maria a ascultat povestea cu mare atenție și a imitat rățușca. A mâncat tot
și a dormit liniștită.” · Întrebări pentru drumul spre casă: „Cine e puiul vacii?” · „Cum merge rățușca?” · Jocul de 5
minute pentru acasă: „Cine e puiul cui? Spuneți un animal, iar Maria spune cum se numește puiul lui.”

### 5.3 Subtitrările (varianta 9:16)

Alb cu contur albastru (#1E4FD8), cel mult 2 rânduri × 24 de caractere, centrate, în coloana din mijloc, jos (y 880–980
din 1080 în cadrul 16:9), cu fontul rotunjit al aplicației și diacritice corecte (ș, ț cu virgulă). Apar și dispar
odată cu replica; replicile lui Kooli au un mic cerc albastru ● în față. Textul exact și timpii sunt la fiecare cadru
(„Subtitrare”) și sunt aceleași ca în tabelul 4.1. Nicio subtitrare peste ecranul tabletei sau peste o față. Pe cadrul
final nu e subtitrare.

### 5.4 Verificarea zonei sigure 9:16

Înainte de export, pune peste tot filmul un dreptunghi de 608×1080 în centru (x 656–1264) și treci prin toate cadrele:
fața lui Kooli, fața și mâinile Mariei și ecranul trebuie să fie înăuntru. Excepții acceptate de script: Ioana în
marginea stângă (05), fața Mariei în colț (16), Ana la marginea stângă (24). Dacă ceva important iese, mută decupajul
9:16 în acel cadru (stânga/dreapta), nu imaginea 16:9.

### 5.5 Cadrul final (cadrul 28, 1:34,5 – 1:38,5)

- **Fundal:** placa generată în cadrul 28 (crem → albastru moale, scântei aurii), cu Kooli în jumătatea de jos.
- **Sigla sKOOLplay** (`docs/reclame/referinte/sigla-skoolplay.png`, sau `public/img/logo/skoolplay.webp`): sus, centrată
  (y 200–360), apare la **1:35,0** cu un „pop” moale (90 % → 100 %, 0,3 s).
- **Promisiunea „Fără reclame, fără străini”:** albastru (#1E4FD8) pe crem, cu fontul aplicației, apare la **1:35,6**,
  odată cu vorbele naratoarei. Scriptul o punea la y 470–530, sub sigla sKOOLvers; fără sKOOLvers, o poți urca la
  y 400–460, ca să stea imediat sub sigla sKOOLplay.
- **Naratoarea:** „sKOOLplay. Fără reclame, fără străini.” (1:34,8 – 1:37,6).
- **Nu apar:** sigla sKOOLvers, adresa web, „45 de zile gratuit” (oferta e doar pentru școli), prețuri, Premium.
- În varianta 9:16, sigla, textul și Kooli stau deja în coloana din mijloc; nimic nu se mută.
- Stingere în negru 1:38,2 – 1:38,5.

---

## 6. Lista de verificare finală

**Înainte de cadre:**
- [ ] Conversație nouă, doar pentru reclama 1; promptul de început lipit, cu `kooli.png`.
- [ ] Fișele Anei, Mariei și Ioanei: aceeași față în toate vederile, gura închisă, hainele exacte, fără scris.
- [ ] Fișa recuzitei: telefon și tabletă fără marcă, ecrane verzi.
- [ ] Cele 5 planuri de decor: fără oameni, fără firme, fără scris.

**La fiecare cadru (01–28):**
- [ ] START și FINAL au aceleași fețe, haine, lumină și decor.
- [ ] Insigna lui Kooli e pe pieptul lui stâng (în dreapta ta), deasupra scrisului „Kooli”; flacăra spre stânga-sus;
      ochelarii aurii; mănuși cu 4 degete; are 45 cm.
- [ ] Doar Kooli mișcă gura, doar în 11, 15, 16, 17, 18, 19, 23 și doar pe replicile lui. În 24, „Noapte bună!” vine din
      tabletă: nimeni nu mișcă buzele.
- [ ] Niciun om nu vorbește, nu cântă, nu strigă și nu face gesturi de vorbire (inclusiv Ioana în 05 și Maria când imită
      rățușca, vaca sau „mac, mac”).
- [ ] Toate ecranele sunt verzi și fără text; nicio lumină verde pe piele.
- [ ] Niciun text, nicio siglă, nicio marcă generate; niciun simbol religios; nimic înfricoșător.
- [ ] Ce contează e în coloana 9:16 din mijloc.

**La montaj:**
- [ ] Timpii cadrelor și ai replicilor exact ca în document (de la 0:00,0 la 1:38,5, fără goluri).
- [ ] Capturile C1–C14 la locul lor; Kooli din aplicație mascat cât e pe masă; nimic despre Premium; nicio dată reală.
- [ ] Lip-sync doar pe Kooli.
- [ ] Muzica sub voce (−12 dB; −16 dB în 15–20; cântec de leagăn de la 1:20,0).
- [ ] Subtitrările în 9:16, cu diacritice corecte.
- [ ] Cadrul final: doar sigla sKOOLplay + „Fără reclame, fără străini”; fără sKOOLvers, fără adresă, fără „45 de zile”.
- [ ] Export 16:9 și 9:16; verificat pe telefon, cu sunet și fără sunet.
- [ ] Reclama nu se difuzează până nu sunt pornite pe live grădinița și „Acasă 3–6 ani” (comutatoarele `GRADINITA` și
      `ACASA_MICI`).

---

## De verificat de Flavian

Am păstrat intenția scriptului peste tot. Unde scriptul se contrazice sau unde am completat ceva, scriu aici:

1. **Fără sKOOLvers (hotărârea ta din 30.12.2026).** Documentul acesta nu mai are sigla sKOOLvers nicăieri: nici în
   referințe, nici la cadrul final, nici în ce ai de adus. Vocea nu spunea „sKOOLvers”, deci nu s-a schimbat. **Scriptul
   `01-parinti-gradinita.md` încă o pomenește** (cadrul 28, capitolele 6, 7 și 8) și trebuie actualizat.
2. **Cadrul 10, START-ul.** În script, promptul START arăta tableta deja întinsă spre Maria, dar secundă cu secundă
   începe cu Ana care apasă „🧸 Deschideți pentru Maria” (iar captura C5 trebuie pusă pe ecran la 0:34,0). Am făcut START-ul
   după secundă cu secundă: tableta pe genunchii Anei, ecranul vizibil, Ana apasă o dată.
3. **Cadrul 05, FINAL-ul.** FINAL-ul din script o arată pe Maria încă în cadru, la margine, și pe Ioana cu mâna sus;
   secundă cu secundă spune că la 0:18,0 Ioana coboară mâna și Maria iese din cadru. Am păstrat FINAL-ul din script; la
   montaj tai înainte ca Maria să iasă sau lași clipul să continue.
4. **Cadrul 07, FINAL-ul.** FINAL-ul din script (Maria ghemuită ca o rățușcă, Ana râzând) e momentul de la 0:25,4, nu de la
   0:27,0; ultima bătaie (Maria o ia iar de mână, 0:26,2) nu e în imaginea finală. Am păstrat FINAL-ul; dacă vrei și
   bătaia de la final, faci clipul doar din START, fără imagine finală.
5. **Așezarea în sufragerie.** În cadrele 11 și 14, canapeaua e în spatele Mariei; în cadrul 21, Maria stă cu spatele la
   cameră și o vedem pe Ana pe canapea în fața ei, deci Maria privește spre canapea. Fundalul e neclar și nu se observă
   ușor, dar e o contradicție de geometrie. Am păstrat scriptul.
6. **Cadrul 25.** FINAL-ul din script spunea că ecranul tabletei e „aproape negru”. L-am lăsat **verde**, ca să se poată pune
   captura C14 (întunecarea se vede din captură); doar veioza scade puțin.
7. **`kooli.png` doar la cadrele cu Kooli.** Scriptul atașa referința lui Kooli la toate cadrele, „pentru stil”. Am pus-o doar
   unde apare Kooli (inclusiv la mănușa din 13), pentru că, atașată, Nano Banana tinde să-l pună în imagine. Stilul îl ține
   promptul de început. Dacă stilul fuge în cadrele fără Kooli, o adaugi înapoi, cu propoziția „Kooli does NOT appear”.
8. **Ușa grădiniței în dreapta.** În cadrul 01 scriptul nu spunea pe ce parte e ușa; cadrele 02 și 04 o pun în dreapta
   cadrului. Am pus-o în dreapta și în 01, ca privirile să se potrivească.
9. **Cadrul 08, „în dreapta Anei”.** Am înțeles: partea dreaptă a Anei, adică **stânga ta**. Dacă ai vrut „în dreapta
   cadrului”, schimbi în START și FINAL „on Ana's right side (the viewer's left)” cu „on the viewer's right”.
10. **Detalii completate de mine (nu erau în script), ca să fie aceleași în toate cadrele:** codițele Mariei au elastice
    galbene simple; Ana are teniși albi (din fișa ei); Ioana are pantofi fără toc și o bluză albă sub cardigan (din fișa ei);
    culorile cu cod hex în afară de cele trei din biblie (#1E4FD8, #7FD3FF, #FFC21A) sunt valori de lucru; verdele
    ecranelor e #00B140; pe planul dormitorului, ușa e în spatele camerei.
11. **Greșeli mici de scriere în script:** la cadrul 17 scrie „0:58,2 – 0:60,0” (adică 0:58,2 – 1:00,0), iar la cadrul 18
    „0:60,2” (adică 1:00,2). Am folosit timpii corecți.
12. **Căile spre referințe.** Scriptul și biblia trimit la `public/img/mascote/kooli-512.webp` și
    `public/img/logo/skoolplay.webp`; aici folosesc exporturile din `docs/reclame/referinte/` (`kooli.png`,
    `sigla-skoolplay.png`), care sunt aceleași personaje.
13. **Ce nu se poate verifica din document (din scriptul original):** iazul cu rața nu e neapărat prima surpriză din
    poieniță (pentru C11, profilul de test trebuie adus până acolo); textul exact al notificării de plecare se ia din
    captură; grădinița și „Acasă 3–6 ani” sunt oprite pe live, iar capturile se fac pe serverul de test.
