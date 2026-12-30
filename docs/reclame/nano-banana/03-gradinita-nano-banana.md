# 🍌 Reclama 3 pentru Nano Banana: „O zi cu Ioana, fără hârtii” (grădinița)

Documentul complet de producție, de copiat bucată cu bucată. Sursa: scriptul `docs/reclame/03-educatoare-directori-gradinita.md`
și biblia `docs/reclame/00-biblia-regizorului.md`. Reclama nu s-a schimbat: aceleași **32 de cadre**, aceiași timpi
(**1:39,0 = 99 s**), aceleași replici. Singura schimbare cerută de Flavian: **fără sigla și fără numele sKOOLvers**
(vezi capitolele 4 și 5).

Pentru cine: educatoarele și directoarele de grădiniță (de stat și private). Format: 16:9 (1920×1080), cu varianta
9:16 decupată din centru. **Doar Kooli vorbește în cadru**; restul îl spune naratorul (bărbat, ~45 de ani), din afara cadrului.

Cum citești documentul: titlurile și explicațiile sunt în română; **tot ce e în casetele gri e în engleză și se copiază
întreg** (Nano Banana și modelele video înțeleg cel mai bine engleza). Fiecare casetă merge singură: nu trimite la alte
casete, nu are bucăți de completat.

---

## 0. Cum lucrezi (pe scurt)

1. **Nano Banana face poze, nu filme.** Pentru fiecare cadru faci două poze: **START** (prima imagine a cadrului) și
   **FINAL** (ultima imagine). La FINAL atașezi START-ul aprobat, ca oamenii, decorul și lumina să rămână la fel.
2. **Filmul îl face alt model**, de tip „imagine → video” (de exemplu **Veo**, în Flow, la „Frames to Video”, sau **Kling**,
   cu „start frame” și „end frame”). Îi dai START-ul ca prim cadru, FINAL-ul ca ultim cadru și caseta **MIȘCARE**.
   Dacă modelul generează și sunet, îl oprești sau îl ștergi: sunetul îl punem noi.
3. **Durata:** cadrele au 2–4,4 s. Modelele video fac de obicei minimum 4–5 s. Generezi clipul cel mai scurt și îl tai
   la montaj la durata exactă din titlul cadrului (poți accelera ușor, până la 110%).
4. **Vocile se înregistrează separat**, în ElevenLabs (naratorul și Kooli; capitolul 4). Apoi faci **lip-sync DOAR pe Kooli**,
   doar în cadrele 13, 16 și 30. Pe oameni nu faci niciodată lip-sync: ei au gura închisă tot timpul.
5. **Textele, siglele și ecranele aplicației se pun la montaj**, niciodată generate. În imagini, ecranele (tabletă,
   telefon, laptop, peretele proiectat) sunt **verde plin**; peste ele montajul pune capturile reale din aplicație.
6. **Ordinea de lucru:**
   1. caseta de început (capitolul 2), lipită o dată, la începutul conversației;
   2. referințele (capitolul 1): foaia de rotație a lui Kooli, foile personajelor, decorurile goale;
   3. cadrele, în ordine, de la 01 la 32: START → FINAL → clip; bifezi lista „Verifică” la fiecare.
7. **O singură conversație pentru reclama asta**, de la referințe până la cadrul 32. Nu amesteci reclamele (școala,
   familia, grădinița) în aceeași conversație. Dacă conversația devine foarte lungă și Nano Banana începe să „uite”
   (schimbă fețe sau haine), deschizi una nouă, lipești din nou caseta de început și atașezi foile de personaj.
8. **Formatul:** dacă interfața are opțiunea de format, alege 16:9. Dacă imaginea iese pătrată, scrii:
   `Make it 16:9 landscape: extend the scene to the left and right, keep everything else identical.`
9. **Câte variante:** cere 2–4 variante la START, alege una, apoi FINAL-ul. Dacă un detaliu iese greșit (insigna pe partea
   cealaltă, gura deschisă), nu reface tot: scrie `Keep this image identical, change only: …` și spui doar greșeala.
10. **Calitatea pentru 9:16:** fereastra 9:16 e o fâșie de 608 px din mijlocul cadrului; mărită la 1080×1920 se vede mai
    moale. Dacă ai opțiunea de rezoluție mare (2K/4K) la Nano Banana sau la modelul video, folosește-o; altfel mărește
    clipurile (upscale) înainte să decupezi varianta verticală.
11. **Casetele sunt lungi intenționat**: fiecare repetă tot (stilul, Kooli, oamenii, decorul, lumina), ca să meargă singură,
    chiar și într-o conversație nouă. Le copiezi întregi, fără să tai din ele.

---

## 1. Ce încarci înainte (referințe)

Pregătești referințele **o singură dată**, la începutul conversației (după caseta de început din capitolul 2). Le salvezi cu numele din tabel, într-un dosar „reclama-03”, și le atașezi la cadre exact cum scrie la fiecare cadru. Ordinea atașării contează: întâi Kooli, apoi oamenii, apoi decorul. Dacă interfața primește doar câteva imagini, păstrezi ordinea și renunți la ultimele (decorul).

| Fișier | Ce este | Când îl atașezi |
|---|---|---|
| `docs/reclame/referinte/kooli.png` | referința oficială a lui Kooli (descrierea la 1.1) | **la FIECARE cadru cu Kooli:** 13, 14, 15, 16, 18, 30, 31, 32 (la START-ul cadrelor 13, 30 și 31 nu, pentru că acolo Kooli încă nu se vede); și la generarea foii de rotație (1.3) |
| `kooli-360.png` | foaia de rotație a lui Kooli (față, 3/4, profil, spate), generată o dată din `kooli.png` | aceleași cadre ca `kooli.png`: 13, 14, 15, 16, 18, 30, 31, 32; ajută mai ales la 14 (Kooli de spate) și 15 (din profil) |
| `ioana.png` | foaia Ioanei (educatoarea) (o generezi tu, pasul 1.4) | cadrele 01, 02, 03, 04, 05, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 26, 29, 30 |
| `doina.png` | foaia Doinei (directoarea) (o generezi tu, pasul 1.4) | cadrele 23, 24, 25, 29 |
| `ana.png` | foaia Anei (mama Mariei) (o generezi tu, pasul 1.4) | cadrele 06, 26, 27, 28 |
| `maria.png` | foaia Mariei (fetița de 5 ani) (o generezi tu, pasul 1.4) | cadrele 03, 05, 12, 13, 14, 15, 16, 17, 26, 27, 28, 29, 30 |
| `luca.png` | foaia lui Luca (băiatul de 5 ani) (o generezi tu, pasul 1.4) | cadrele 03, 05, 08, 18 |
| `grupa.png` | foaia grupei: cei 16 copii, cu Maria, Luca, băiatul în hanorac roșu și fetița în pulover verde (o generezi tu, pasul 1.4) | cadrele 03, 04, 05, 08, 10, 12, 13, 14, 15, 16, 17, 18, 19, 22, 29, 30 |
| `decor-sala-perete.png` | decor gol: sala grupei, spre peretele de proiecție (îl generezi tu, pasul 1.5) | cadrele 04, 09, 10, 11, 12, 13, 15, 16, 18, 30 |
| `decor-sala-contraplan.png` | decor gol: sala grupei, contraplan dinspre perete spre covor (îl generezi tu, pasul 1.5) | cadrele 14 |
| `decor-sala-usa-birou.png` | decor gol: sala grupei, spre ușă și biroul Ioanei (cu variantele de după-amiază și de a doua zi) (îl generezi tu, pasul 1.5) | cadrele 01, 02, 03, 07, 19, 20, 21, 22, 29 |
| `decor-sala-ferestre.png` | decor gol: sala grupei, partea cu ferestrele și măsuțele (îl generezi tu, pasul 1.5) | cadrele 05, 08, 17 |
| `decor-birou-doina.png` | decor gol: biroul Doinei (îl generezi tu, pasul 1.5) | cadrele 23, 24, 25 |
| `decor-birou-ana.png` | decor gol: biroul Anei, la serviciu (îl generezi tu, pasul 1.5) | cadrele 06 |
| `decor-hol.png` | decor gol: holul grădiniței (îl generezi tu, pasul 1.5) | cadrele 26 |
| `decor-sufragerie.png` | decor gol: sufrageria Anei, seara (îl generezi tu, pasul 1.5) | cadrele 27, 28 |
| `decor-fundal-final.png` | decor gol: fundalul cadrului final (îl generezi tu, pasul 1.5) | cadrele 31, 32 |
| `docs/reclame/referinte/sigla-skoolplay.png` | sigla sKOOLplay (Kooli în triunghiul galben + scrisul „sKOOLplay”) | **nu o dai lui Nano Banana.** O pune montajul în cadrele 31–32 |
| `semn-skoolplay.png`, `cifo.png`, `labo.png`, `poni.png` | alte personaje și semnul fără scris | **nu se folosesc** în reclama asta: nu le atașa |

### 1.1 Cum arată Kooli în `kooli.png` (verificat pe imagine)

Kooli e o flacără rotundă, albastru regal, lucioasă ca o jucărie de cauciuc moale. Din creștetul lui pornesc **trei limbi de flacără curbate**, care se ridică spre **stânga imaginii** (adică spre partea lui dreaptă), cea mai înaltă răsucită la vârf, toate cu un **contur subțire albastru-deschis care strălucește**. Poartă **ochelari rotunzi, groși, galben-aurii**; ochii sunt mari, albaștri, cu pupile negre și puncte albe de lumină; sprâncene mici, albastru închis. Zâmbește larg, cu gura deschisă și limba roz (în reclamă, gura e închisă într-un zâmbet când nu vorbește). Pe burtă scrie **„Kooli”** cu litere de mână galbene, cu o linie sub nume. **Insigna aurie în formă de scut** e pe **pieptul lui stâng**, adică **în dreapta ta** când te privește, deasupra scrisului. Mâinile sunt **mănuși albastre cu patru degete** (trei + degetul mare) și **manșete galbene**; în referință, mâna dreaptă (în stânga ta) stă în șold, iar cu stânga (în dreapta ta) arată spre dreapta. Picioarele sunt scurte, cu **teniși albaștri cu talpă și șireturi galbene**. Nu are păr, urechi, nas sau haine.

### 1.2 Ce trebuie să ne dai tu (nu sunt în proiect)

- **Capturile din aplicație**, după lista din script (§5, C04a – C28), făcute pe tabletă orizontal (2×), pe telefon vertical sau pe tot ecranul 1920×1080, cum scrie acolo. Grădinița și aplicația pentru 3–6 ani sunt oprite pe live: capturile se fac pe serverul de test (sau pe live, după ce pornești comutatoarele). Unde se pun: pe ecranele verzi, la montaj, în cadrele 04, 06, 07, 09, 10, 11, 12, 13, 15, 16, 17 (opțional), 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28.
- **Fontul aplicației** (rotunjit) pentru textele de pe ecran și **muzica** (bibliotecă fără drepturi, 92 BPM).
- **Vocile** înregistrate în ElevenLabs (capitolul 4).
- Sigla sKOOLvers **nu** e nevoie: reclama nu o mai folosește (cerința ta).

### 1.3 Foaia de rotație a lui Kooli (`kooli-360.png`)

Atașezi `kooli.png` și lipești caseta. Verifici: insigna pe pieptul lui stâng (în dreapta ta, în vederea din față), patru degete, ochelarii, flacăra. Dacă ceva diferă de referință, ceri corectura (`Keep this image identical, change only: …`).

```text
KOOLI TURNAROUND SHEET. Use the attached kooli.png as the exact design: copy it, do not redesign anything. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

LAYOUT: one wide 16:9 image on a plain light-grey seamless background (#E6E6E6) showing the SAME Kooli five times side by side, all at the same scale, standing in a relaxed neutral pose, arms slightly away from the body: 1) front view, 2) three-quarter view facing left, 3) three-quarter view facing right, 4) side profile, 5) back view. In the front and three-quarter views the gold shield badge is on his left chest (the viewer's right in the front view) above the "Kooli" lettering; in the back view the badge and lettering are not visible. The flame tips keep the same shape and direction as in the reference in every view (rotated naturally with the body).

LIGHTING: soft, even studio light, 5000 K, soft key from front-left, soft fill, gentle rim; the light-blue outline of the flame glows softly.

MOUTH RULE: Kooli's mouth is closed in a gentle smile in every view.

AVOID: Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, text other than the "Kooli" lettering, logos, other characters, photorealism, 2D style.
```

### 1.4 Foile personajelor (o dată, apoi le atașezi la fiecare cadru cu persoana respectivă)

Hainele sunt exact cele din reclamă (nu se schimbă în reclamă). Generezi, alegi varianta cea mai caldă și firească, o salvezi cu numele din titlu.

**Ioana, educatoarea (`ioana.png`)**
```text
CHARACTER SHEET for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

CHARACTER: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

LAYOUT: one wide 16:9 image on a plain light-grey seamless background (#E6E6E6) showing the SAME person five times side by side, full body, all at the same scale, standing relaxed with the arms slightly away from the body: 1) front view, 2) three-quarter view facing left, 3) side profile facing left, 4) back view, 5) a larger head-and-shoulders close-up, front view, with a neutral friendly expression. Identical face, hair, glasses, clothes, shoes and proportions in every view.

SCALE: an adult woman about 1.68 m tall.

LIGHTING: soft, even studio light, 5000 K: soft key from front-left, soft fill from the right, gentle rim light from behind; no harsh shadows; true colours.

MOUTH RULE: the mouth is closed in every view (lips together, at most a gentle closed-lip smile). Nobody is talking.

AVOID: text, labels, letters, numbers, logos, brand names, prints or writing on clothes, jewellery not described, different outfits between views, extra fingers, photorealism, 2D cartoon style, Kooli or any mascot.
```

**Doina, directoarea (`doina.png`)**
```text
CHARACTER SHEET for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

CHARACTER: DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos.

LAYOUT: one wide 16:9 image on a plain light-grey seamless background (#E6E6E6) showing the SAME person five times side by side, full body, all at the same scale, standing relaxed with the arms slightly away from the body: 1) front view, 2) three-quarter view facing left, 3) side profile facing left, 4) back view, 5) a larger head-and-shoulders close-up, front view, with a neutral friendly expression. Identical face, hair, glasses, clothes, shoes and proportions in every view.

SCALE: an adult woman about 1.65 m tall.

LIGHTING: soft, even studio light, 5000 K: soft key from front-left, soft fill from the right, gentle rim light from behind; no harsh shadows; true colours.

MOUTH RULE: the mouth is closed in every view (lips together, at most a gentle closed-lip smile). Nobody is talking.

AVOID: text, labels, letters, numbers, logos, brand names, prints or writing on clothes, jewellery not described, different outfits between views, extra fingers, photorealism, 2D cartoon style, Kooli or any mascot.
```

**Ana, mama Mariei (`ana.png`)**
```text
CHARACTER SHEET for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

CHARACTER: ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos.

LAYOUT: one wide 16:9 image on a plain light-grey seamless background (#E6E6E6) showing the SAME person five times side by side, full body, all at the same scale, standing relaxed with the arms slightly away from the body: 1) front view, 2) three-quarter view facing left, 3) side profile facing left, 4) back view, 5) a larger head-and-shoulders close-up, front view, with a neutral friendly expression. Identical face, hair, glasses, clothes, shoes and proportions in every view.

SCALE: an adult woman about 1.66 m tall.

LIGHTING: soft, even studio light, 5000 K: soft key from front-left, soft fill from the right, gentle rim light from behind; no harsh shadows; true colours.

MOUTH RULE: the mouth is closed in every view (lips together, at most a gentle closed-lip smile). Nobody is talking.

AVOID: text, labels, letters, numbers, logos, brand names, prints or writing on clothes, jewellery not described, different outfits between views, extra fingers, photorealism, 2D cartoon style, Kooli or any mascot.
```

**Maria, 5 ani (`maria.png`)**
```text
CHARACTER SHEET for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

CHARACTER: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes.

LAYOUT: one wide 16:9 image on a plain light-grey seamless background (#E6E6E6) showing the SAME person five times side by side, full body, all at the same scale, standing relaxed with the arms slightly away from the body: 1) front view, 2) three-quarter view facing left, 3) side profile facing left, 4) back view, 5) a larger head-and-shoulders close-up, front view, with a neutral friendly expression. Identical face, hair, glasses, clothes, shoes and proportions in every view.

SCALE: a 5-year-old child about 110 cm tall.

LIGHTING: soft, even studio light, 5000 K: soft key from front-left, soft fill from the right, gentle rim light from behind; no harsh shadows; true colours.

MOUTH RULE: the mouth is closed in every view (lips together, at most a gentle closed-lip smile). Nobody is talking.

AVOID: text, labels, letters, numbers, logos, brand names, prints or writing on clothes, jewellery not described, different outfits between views, extra fingers, photorealism, 2D cartoon style, Kooli or any mascot.
```

**Luca, 5 ani (`luca.png`)**
```text
CHARACTER SHEET for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

CHARACTER: LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes.

LAYOUT: one wide 16:9 image on a plain light-grey seamless background (#E6E6E6) showing the SAME person five times side by side, full body, all at the same scale, standing relaxed with the arms slightly away from the body: 1) front view, 2) three-quarter view facing left, 3) side profile facing left, 4) back view, 5) a larger head-and-shoulders close-up, front view, with a neutral friendly expression. Identical face, hair, glasses, clothes, shoes and proportions in every view.

SCALE: a 5-year-old child about 112 cm tall.

LIGHTING: soft, even studio light, 5000 K: soft key from front-left, soft fill from the right, gentle rim light from behind; no harsh shadows; true colours.

MOUTH RULE: the mouth is closed in every view (lips together, at most a gentle closed-lip smile). Nobody is talking.

AVOID: text, labels, letters, numbers, logos, brand names, prints or writing on clothes, jewellery not described, different outfits between views, extra fingers, photorealism, 2D cartoon style, Kooli or any mascot.
```

**Grupa: cei 16 copii (`grupa.png`)** — atașezi `maria.png` și `luca.png` când o generezi. Ceilalți 14 copii nu au nume în script; i-am fixat aici (haine simple, fără scris), ca să arate la fel în toate cadrele.
```text
GROUP LINEUP SHEET for a 3D animated family feature film: sixteen kindergarten children. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

CHARACTERS: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

LAYOUT: one wide 16:9 image on a plain light-grey seamless background (#E6E6E6): the sixteen children stand in two rows of eight, full body, front view, all at the same scale (5-6 year olds, about 110-115 cm tall), clearly separated so every face and outfit is readable. Front row, left to right: Maria, Luca, the boy in the red hoodie, the girl in the green sweater, then the first four of the others; back row: the remaining eight.

LIGHTING: soft, even studio light, 5000 K, no harsh shadows, true colours.

MOUTH RULE: every child's mouth is closed (closed-lip smiles). Nobody is talking.

AVOID: text, labels, numbers, logos, prints on clothes, identical faces, adults, extra fingers, photorealism, Kooli or any mascot.
```

### 1.5 Decorurile goale (o dată, apoi le atașezi ca să rămână aceeași sală)

Harta sălii grupei (aceeași în toate cadrele): privind spre **peretele de proiecție** (în fund), ferestrele sunt pe **peretele din stânga** (cu măsuțele de gustare lângă ele), **ușa** spre hol e pe **peretele din dreapta**, spre fund, cu ceasul deasupra, iar **biroul Ioanei** e în **colțul din dreapta-fund**, lângă ușă; **covorul** ocru/crem e în mijloc.

**Sala grupei, spre perete (`decor-sala-perete.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 24 mm lens, camera height 1.2 m, standing behind the carpet and looking at the projection wall, the carpet in the foreground with its ochre half on the left and cream half on the right, windows on the left wall, the door and the desk corner at the right edge; deep focus.

LIGHTING: bright winter morning: daylight from the left windows (6000 K), warm ceiling lights (4000 K) on; the projector is off and the wall is plain white.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Sala grupei, contraplan (`decor-sala-contraplan.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 35 mm lens, camera height 70 cm, standing next to the projection wall and looking back at the carpet and the rest of the room (the low shelves with wooden blocks behind the carpet); in this reverse view the windows are on the RIGHT side of the frame, the cream half of the carpet on the left and the ochre half on the right.

LIGHTING: ceiling lights at 40% (4000 K), soft daylight from the windows (now on the right of the frame), a soft warm light from behind the camera (the projection).

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Sala grupei, spre ușă și birou (`decor-sala-usa-birou.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the teacher's desk: three tall, comically wobbly stacks (40-50 cm) of coloured folders without labels, a thick blank register, loose sheets with only empty ruled lines, blank sticky notes, the desk lamp and the plant.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 28 mm lens, camera height 1.3 m, from the middle of the room aimed at the right wall and the back-right corner: the door (closed) on the right with the round clock above it, the teacher's desk in the corner beside it; the edge of the projection wall on the left of the frame.

LIGHTING: early winter morning, lights off: weak cold bluish window light (7000 K) from the left; the clock shows 7:45 (minute hand at the 9 o'clock position, hour hand three quarters of the way from 7 to 8).

COLOUR GRADE: warm and friendly overall but starting cool: bluish dawn tones in the shadows, warm light-oak and cream highlights, accents of royal blue and golden yellow; gentle saturation; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Sala grupei, partea cu ferestrele (`decor-sala-ferestre.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 35 mm lens, camera height 1 m, from the corner by the windows looking along the low snack tables with tiny chairs toward the carpet.

LIGHTING: bright morning daylight through the left windows (6000 K), warm ceiling fill (4000 K).

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Biroul Doinei (`decor-birou-doina.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the director's office (match the attached office plate): a tidy, warm small office in the kindergarten; a light-oak desk; an unbranded silver laptop; a row of colourful folders without labels; a white mug; a green potted plant; a window on the left with soft winter daylight and a hint of snow outside; pale cream walls and a light-oak cabinet. No certificates with text, no flags, no portraits, no religious items.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 40 mm lens, camera height 1.2 m, frontal toward the desk with the chair empty, the window on the left.

LIGHTING: soft winter daylight from the left window (5600 K), warm ceiling fill (4000 K).

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Biroul Anei (`decor-birou-ana.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's workplace (match the attached office plate): a simple modern open-plan office desk, white top with a light-oak edge, a closed unbranded laptop, a mug, a small plant, a window on the left with daylight; the background is a softly blurred empty office with plants and shelves and no people, no screens with text.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 50 mm lens, camera height 1.2 m, three-quarter view of the desk with the chair empty.

LIGHTING: office daylight from the left window (5600 K), soft.

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Holul grădiniței (`decor-hol.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten hallway (match the attached hallway plate): a warm hallway with low wooden coat hooks holding colourful plain children's coats and hats, small boots below, a low light-wood bench, the open door of the group room on one side, a glass entrance door at the end letting in golden late-afternoon light, warm ceiling lights, a light wood floor. No signs with text.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 35 mm lens, camera height 1.1 m, side view along the hallway: the coat hooks and bench in the middle, the open group-room door on one side, the glass entrance door on the right.

LIGHTING: late afternoon (3500 K) golden backlight through the glass entrance door, warm ceiling lights.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Sufrageria Anei (`decor-sufragerie.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's living room in the evening (match the attached living-room plate): a warm, cosy Romanian apartment living room; a light grey sofa with yellow cushions; a round soft rug; a low light-oak coffee table; a floor lamp with a warm fabric shade on the right; green plants; a window with a dark blue evening sky. No television, no framed photos with faces, no text.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 35 mm lens, camera height 80 cm, from beyond the low coffee table looking at the sofa.

LIGHTING: evening: warm floor lamp (3200 K) from the right, soft warm fill, deep blue window.

COLOUR GRADE: cosy evening: warm amber lamp tones (3200 K) against a deep blue window, cream and light grey, yellow cushion accents; soft contrast; no neon, no aggressive red.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Fundalul cadrului final (`decor-fundal-final.png`)**
```text
ESTABLISHING PLATE (empty set) for a 3D animated family feature film. Reply only with the image, no text.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, end-card background (match the attached end-card plate): a warm cream (#F4EBDD) seamless background with a soft light-blue (#7FD3FF) gradient toward the edges and a few white paper snowflakes floating slowly; no floor line, no objects, no text, no logos.

PEOPLE: no people, no children, no characters, no mascot in this image; the set is empty and ready for the scene.

CAMERA: 50 mm lens, frontal, static.

LIGHTING: soft frontal studio light (5000 K), even.

COLOUR GRADE: clean, bright and warm; cream background, royal blue and golden yellow of Kooli; soft contrast; no neon.

COMPOSITION: 16:9 frame; keep the main area of action inside the central vertical strip (the middle 608 px of a 1920 px wide frame), so the 9:16 crop also works.

AVOID: people, characters, Kooli, text, letters, numbers, posters with writing, logos, brand names, religious items, Christmas tree, flags, clutter, photorealism.
```

**Variantele aceleiași săli** (atașezi `decor-sala-usa-birou.png` și lipești caseta; le folosești ca ajutor pentru lumină; dacă interfața primește puține imagini, nu le atașa în plus la cadre):

Dimineața cu lumina aprinsă (cadrele 02–03):
```text
Keep this image completely identical (same room, same furniture, same camera, same style); change only: the warm ceiling lights are now on (4000 K) and the window light is brighter morning daylight (6000 K). No people, no text, no logos. Reply only with the image.
```
După-amiaza, biroul aproape gol (cadrele 19–22):
```text
Keep this image completely identical (same room, same furniture, same camera, same style); change only: it is now late afternoon: low golden sun (3800 K) from the left windows with long rays on the floor, the desk lamp is on, and the desk holds only one thin folder, a white mug, the lamp, the plant and a tablet on a small stand; the paper stacks are gone. No people, no text, no logos. Reply only with the image.
```
A doua zi, biroul gol (cadrul 29):
```text
Keep this image completely identical (same room, same furniture, same camera, same style); change only: it is a bright winter morning (5600 K), the ceiling lights are on, and the desk is completely empty except a white mug and a tablet lying face down; the paper stacks are gone; the clock still shows 7:45. No people, no text, no logos. Reply only with the image.
```

---

## 2. Promptul de început (lipește-l o dată, la începutul conversației)

Îl lipești ca prim mesaj, fără imagini, înainte de referințe. Nano Banana va răspunde scurt; din acel moment, fiecare casetă din document produce o imagine. Dacă deschizi o conversație nouă, îl lipești din nou.

```text
SESSION BRIEF. You are the image department of a 3D animated advertisement (99 seconds, 32 shots) for sKOOLplay, an educational app used by Romanian kindergartens and families. The ad is called "A day with Ioana, without paper": one day in the life of a kindergarten teacher whose paperwork disappears thanks to the app. In this conversation I will send you reference requests and then, shot by shot, a START frame and a FINAL frame. For every request: reply ONLY with the image, no text, no explanations, no captions.

ART STYLE AND RENDERING: every image is a still from a modern 3D animated family feature film, feature-film quality. Soft rounded appealing shapes; stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands); humans are stylised 3D animated ordinary Romanian people, warm and natural, not glamorous, in the same style as the mascot. Physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Never photorealistic, never 2D, no outlines, no cel shading.

PALETTE: Kooli royal blue #1E4FD8, glowing light blue #7FD3FF, golden yellow #FFC21A; warm light-oak wood #D9B98C; cream #F4EBDD; ochre-honey #E0A84A (left half of the carpet); Ioana's lilac #C8B6E2; Ana's sage green #9CAF88; Doina's navy #1F2A44. Warm wood and cream base tones with blue and yellow accents. No neon, no aggressive red, no teal-orange grading.

CAMERA LANGUAGE: real lenses are named in every request (24, 28, 35, 40, 50, 65, 85 mm) with camera height in metres or centimetres, angle and depth of field; respect them. Children's scenes are often shot at children's eye level (70-90 cm). Moves (dolly, push-in, arc, pan) are described as start and end positions: the START frame is the start position, the FINAL frame the end position.

LIGHTING PHILOSOPHY: motivated, soft and warm. Morning: cold bluish window light (6000-7000 K) from the left windows plus warm ceiling lights (4000 K). Afternoon: low golden sun (3800 K) and a warm desk lamp (3200 K). Evening at home: warm floor lamp (3200 K) against a deep blue window. Offices: soft daylight (5600 K). Projection scenes: ceiling lights dimmed to 40%. Kooli's signature: when he is present, a soft blue rim light from him touches the cheeks of the children near him. Soft shadows, no harsh contrast.

KOOLI CONTINUITY (identical in every shot; whenever I attach kooli.png, copy it exactly): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently. Kooli enters and leaves through a 0.6-second swirl of blue and yellow sparkles coming out of a screen or the projection wall. He is the only character who ever speaks on camera.

THE PEOPLE (identical in every shot; once I attach their character sheets, copy them exactly): IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos. ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos. MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

THE SETS: (1) the kindergarten group room: bright, small light-oak furniture, a big carpet with pastel circles and triangles split into an ochre-honey left half and a cream right half (as seen facing the back wall), shelves with wooden blocks, paper snowflakes without writing, three windows on the left wall onto a snowy garden, a plain white projection wall at the back with a small white ceiling projector without logo (projected area 2.4 x 1.35 m, bottom edge 40 cm above the floor), the door on the right wall near the back with a round numberless clock above it, Ioana's light-oak desk in the back-right corner; (2) Doina's tidy office; (3) Ana's simple office desk; (4) the kindergarten hallway with low coat hooks; (5) Ana's cosy living room in the evening; (6) a cream end-card background. Winter, snow outside, no holidays.

THE ABSOLUTE MOUTH RULE: only Kooli's mouth ever moves, and only while he says his line. Every human, adult or child, in every image keeps the mouth closed: lips together, a closed-lip smile or a still smile; no talking, no singing, no shouting, no open-mouthed laughing or gasping, no speaking gestures. Joy is shown with raised arms, jumps, clapping, raised cheeks and squinting eyes; surprise with wide eyes and raised eyebrows. When Kooli is not speaking, his mouth is a closed smile too.

SCREENS: every tablet, phone, laptop screen and the projected rectangle on the wall is a plain bright green screen for compositing (#00B140): flat, no text, no UI, no icons, no reflections. Real app screenshots are added later in editing.

NEVER IN ANY IMAGE: text, letters, numbers, words, subtitles, logos, watermarks, brand names or brand marks on devices, clothes, toys or food packaging (the only lettering allowed anywhere is the word "Kooli" on his belly); writing on paper or folders; real people or celebrities; religious symbols, religious holidays, Christmas trees; flags; rankings, podiums, trophies, scoreboards, winners and losers; money, banknotes, card terminals; blood, injury, danger; crying children; scary faces; real fire, burning or smoke; strangers with the children; any mascot other than Kooli (no other cartoon characters).

FORMAT: landscape 16:9 (1920x1080). Every frame must also work as a vertical 9:16 crop: the central strip 608 px wide (x = 656 to 1264) is the safe area; faces, hands, screens and Kooli stay inside it; the outer bands only carry atmosphere.

CONSISTENCY: always copy the attached references (Kooli, character sheets, set plates); never redesign a character, never change clothes or hair, never change the room layout. When I attach a START image and ask for the FINAL frame, keep everything identical except the changes I list.

Reply to this message with a short OK only. From the next message on, reply only with images.
```

---

## 3. Cadrele (32, în ordine)

Pentru fiecare cadru: întâi START, apoi FINAL (cu START-ul atașat), apoi clipul video. Nu treci la cadrul următor până nu bifezi lista „Verifică”.


### CADRUL 01 · 0:00,0 – 0:03,2 (3,2 s) · „7:45, Ioana intră în sala goală”

**Pe scurt:** Dimineață devreme, sala e goală și în penumbră; Ioana intră cu tableta și cana, se uită la ceas (7:45), aprinde lumina și pornește spre biroul ei.  
**Zona sigură 9:16:** Ioana, de la genunchi în sus, și ceasul de deasupra ușii (sus). La început Ioana e pe treimea din dreapta: în varianta 9:16, decupajul o urmărește (panoramare la montaj).  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Șapte și patruzeci și cinci. Optsprezece copii, un registru, un meniu, o planificare… și doar două mâini.” (0:00,8 – 0:08,2; continuă peste cadrele 02–03)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 01** (copiază tot blocul)
```text
START FRAME · SHOT 01 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the teacher's desk: three tall, comically wobbly stacks (40-50 cm) of coloured folders without labels, a thick blank register, loose sheets with only empty ruled lines, blank sticky notes, the desk lamp and the plant. Early morning: the chairs are still upside down on the little tables, the carpet is empty, the paper snowflakes hang still.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): The room is empty and dim, ceiling lights off. The door on the right wall has just swung inwards and Ioana is stepping in from the hallway, one step past the threshold, in the right third of the frame. She holds a tablet flat against her chest with her left arm (screen facing her body, switched off) and a plain white mug in her right hand. Upright posture, confident step. Her head is lifting toward the wall clock above the door; eyebrows just starting to rise; calm early-morning expression. The round wall clock with no numbers (only dots) shows 7:45: the long minute hand points exactly to the left (the 9 o'clock position) and the short hour hand sits three quarters of the way from 7 to 8.

CAMERA: 28 mm lens, camera height 1.3 m, placed in the middle of the room and aimed at the door and the back-right corner with the teacher's desk; eye level, straight-on, static (start position of a slow 15 cm dolly-in that begins later); deep focus around f/4, everything readable.

LIGHTING: before the lights are switched on: only weak, cold bluish window light (7000 K) entering from the left side of the frame, soft and low; ceiling lights OFF; a warm 3200 K backlight from the lit hallway through the open door rims Ioana's hair and shoulders. Winter dawn, about 7:45 am, snow outside.

COLOUR GRADE: warm and friendly overall but starting cool: bluish dawn tones in the shadows, warm light-oak and cream highlights, accents of royal blue and golden yellow; gentle saturation; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the door, Ioana (from the knees up) and the clock above the door; Ioana starts in the right third, the clock is at the top of the frame inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: quiet, slightly sleepy winter morning before the day starts; gentle and a little comic because of the paper mountains on the desk in the corner.

MOUTHS: Ioana: mouth closed, lips together, calm; she is not talking and not singing.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, coat, scarf, hat, numbers on the clock, digital clock, people other than Ioana.
```

**FINAL · cadrul 01** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 01 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the ceiling lights are now ON (warm 4000 K), the camera is 15 cm closer, and Ioana has walked two steps into the room toward her desk on the right; she is now in the centre of the frame.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the teacher's desk: three tall, comically wobbly stacks (40-50 cm) of coloured folders without labels, a thick blank register, loose sheets with only empty ruled lines, blank sticky notes, the desk lamp and the plant. Early morning: the chairs are still upside down on the little tables, the carpet is empty, the paper snowflakes hang still.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana has taken a deep breath and now walks toward her desk on the right, the tablet still held against her chest with her left arm, the white mug in her right hand; a calm closed-lip smile; eyes looking toward the desk. The clock still shows 7:45 (minute hand at the 9 o'clock position, hour hand three quarters of the way from 7 to 8).

CAMERA: 28 mm, height 1.3 m, end position of the 15 cm dolly-in toward the door; eye level; deep focus around f/4.

LIGHTING: warm ceiling lights ON (4000 K), soft and even, filling the room; cold bluish window light (now 6500-7000 K) still coming softly from the left; warm hallway backlight on her hair. Winter morning, snow outside.

COLOUR GRADE: warm and friendly overall but starting cool: bluish dawn tones in the shadows, warm light-oak and cream highlights, accents of royal blue and golden yellow; gentle saturation; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana (from the knees up) in the centre, the clock above at the top of the safe strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: quiet, slightly sleepy winter morning before the day starts; gentle and a little comic because of the paper mountains on the desk in the corner.

MOUTHS: Ioana: mouth closed, a calm closed-lip smile; not talking.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, coat, scarf, hat, numbers on the clock, digital clock, people other than Ioana.
```

**MIȘCARE (video) · cadrul 01** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 01 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.2 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.2 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static from 0.0 to 1.8 s, then a slow, smooth 15 cm dolly-in until the end.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: the door swings inwards; Ioana steps in from the hallway with the tablet held against her chest (left arm) and the white mug in her right hand
- 1.2 s: she stops one step past the threshold; her eyes go up to the wall clock; eyebrows rise slightly; mouth closed
- 1.8 s: with her right elbow (mug still in hand) she presses the light switch next to the door; the warm ceiling lights switch on in a wave from the door toward the back of the room
- 2.4 s: she breathes in deeply (shoulders rise a little, mouth closed), smiles with closed lips and starts walking toward her desk on the right; eyebrows relax

TALKING: Nobody talks in this shot (the narrator is added later). All humans keep their mouths closed the whole time.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R01 începe la 0:00,8 („Șapte și patruzeci și cinci…”) și continuă peste cadrele 02–03 (se termină la 0:08,2).
- 🎵 Muzică și efecte: 0:00,0 pornește muzica (pian + ukulele, foarte încet); ticăitul ceasului; 0:00,4 clanța ușii; 0:01,8 clic de întrerupător și un bâzâit scurt, cald, de lampă.
- ✂️ Pe ecran / capturi: Text T01 „7:45”, sus-centru, mare, 0:00,6 – 0:03,0. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] acele ceasului arată 7:45 și cadranul nu are cifre
- [ ] Ioana nu are haină, fular sau căciulă
- [ ] luminile se aprind abia după apăsarea întrerupătorului

---

### CADRUL 02 · 0:03,2 – 0:06,2 (3,0 s) · „Munții de hârtii”

**Pe scurt:** Biroul Ioanei e plin de teancuri; o foaie cade; Ioana umflă obrajii comic, își împinge ochelarii și se uită la tabletă cu o idee de zâmbet.  
**Zona sigură 9:16:** fața Ioanei și vârful teancului de dosare, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** (continuă R01) „…un registru, un meniu, o planificare…”  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 02** (copiază tot blocul)
```text
START FRAME · SHOT 02 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the teacher's desk: three tall, comically wobbly stacks (40-50 cm) of coloured folders without labels, a thick blank register, loose sheets with only empty ruled lines, blank sticky notes, the desk lamp and the plant.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Close on the teacher's desk in the back-right corner. Ioana has just entered the frame from the left and stands behind the desk, slightly bent forward, placing the white mug on the only free corner of the desk with her right hand; the tablet (screen off) is in her left hand. The paper stacks tower in the foreground. Calm, neutral expression.

CAMERA: 50 mm lens, frontal across the desk, camera height 1.5 m (her standing eye level), static start of a slow 10 cm dolly-in; the stacks in the foreground are soft at the frame edges, Ioana's face sharp (f/2.8).

LIGHTING: warm desk lamp (3200 K) from the right lighting her face softly; cold window light (7000 K) from the left grazing the paper stacks; warm ceiling lights (4000 K) as low fill. Early winter morning.

COLOUR GRADE: warm and friendly overall but starting cool: bluish dawn tones in the shadows, warm light-oak and cream highlights, accents of royal blue and golden yellow; gentle saturation; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana's face and the tops of the paper stacks inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: comic overload: friendly, not stressful.

MOUTHS: Ioana: mouth closed, lips together, calm.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, blowing air through open lips, writing on paper, readable documents.
```

**FINAL · cadrul 02** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 02 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the tablet now lies on top of one of the stacks, one loose sheet lies on the floor, the camera is 10 cm closer, and Ioana's expression and hands have changed as described.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the teacher's desk: three tall, comically wobbly stacks (40-50 cm) of coloured folders without labels, a thick blank register, loose sheets with only empty ruled lines, blank sticky notes, the desk lamp and the plant.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana looks down at the tablet lying on top of a stack (screen still off); the corner of her mouth lifts in the hint of a smile, lips closed; her right index finger has just left the bridge of her glasses after pushing them up; shoulders slightly dropped. One blank sheet lies on the floor in front of the desk.

CAMERA: 50 mm, frontal across the desk, height 1.5 m, end of the 10 cm dolly-in; stacks soft at the edges, her face sharp.

LIGHTING: warm desk lamp (3200 K) from the right lighting her face softly; cold window light (7000 K) from the left grazing the paper stacks; warm ceiling lights (4000 K) as low fill. Early winter morning.

COLOUR GRADE: warm and friendly overall but starting cool: bluish dawn tones in the shadows, warm light-oak and cream highlights, accents of royal blue and golden yellow; gentle saturation; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana's face and the tops of the paper stacks inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: comic overload: friendly, not stressful.

MOUTHS: Ioana: mouth closed, a tiny closed-lip smile; cheeks relaxed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, blowing air through open lips, writing on paper, readable documents.
```

**MIȘCARE (video) · cadrul 02** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 02 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow, steady 10 cm dolly-in over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: she puts the white mug on the only free corner of the desk
- 0.6 s: she puts the tablet on top of one stack; the stack wobbles and one sheet slides off and floats down to the floor
- 1.2 s: she looks up the stacks from bottom to top; eyebrows rise; she rolls her eyes comically and puffs her cheeks with her lips pressed together (no air comes out)
- 2.0 s: her cheeks deflate, shoulders drop; she pushes her glasses up her nose with her right index finger
- 2.6 s: her gaze goes down to the tablet; the corner of her mouth lifts slightly, mouth still closed

TALKING: Nobody talks. All humans keep their mouths closed the whole time; the puffed cheeks happen with sealed lips.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (continuă R01): „…un registru, un meniu, o planificare…”.
- 🎵 Muzică și efecte: 0:03,8 foșnet de hârtie; 0:04,0 foaia care cade (fâșâit moale); muzica continuă la −12 dB.
- ✂️ Pe ecran / capturi: Fără text pe ecran. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] foile au doar linii, fără litere
- [ ] teancurile sunt comice dar credibile (40–50 cm)
- [ ] obrajii umflați, cu buzele lipite

---

### CADRUL 03 · 0:06,2 – 0:08,6 (2,4 s) · „Copiii vin, Ioana ia tableta”

**Pe scurt:** În fundal intră primii copii (Maria, Luca, băiatul în hanorac roșu); Ioana dă teancul la o parte și ridică tableta cu ambele mâini, hotărâtă.  
**Zona sigură 9:16:** Ioana cu tableta ridicată, în centru; copiii se văd în fundal, în zona sigură.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** (sfârșitul R01) „…și doar două mâini.” (se termină la 0:08,2)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `maria.png`, `luca.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `maria.png`, `luca.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 03** (copiază tot blocul)
```text
START FRAME · SHOT 03 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the Maria character sheet; 3) the Luca character sheet; 4) the group lineup sheet (sixteen children); 5) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the teacher's desk: three tall, comically wobbly stacks (40-50 cm) of coloured folders without labels, a thick blank register, loose sheets with only empty ruled lines, blank sticky notes, the desk lamp and the plant. The door to the hallway is open; through it, low coat hooks with children's coats are visible.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Medium close-up of Ioana standing at her paper-covered desk, seen three-quarter from her right. In the soft-focus background, through the open door, three children walk briskly in toward the carpet with small plain backpacks and no coats (they left them in the hallway): Maria, Luca and the boy in the red hoodie; arms swinging, looking at the carpet. Ioana's left forearm is resting against the nearest paper stack, about to push it aside; the tablet lies on the desk in front of her.

CAMERA: 35 mm lens, at Ioana's eye level (about 1.55 m), slightly from her right (three-quarter view); static; shallow depth of field f/2.0 with the children softly blurred in the background.

LIGHTING: warm ceiling lights (4000 K); the window light from the left is brightening toward 6000 K as the morning grows lighter; soft and even.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana's head, shoulders and hands; the children walking in the background inside the central strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: the day is starting; energetic, warm.

MOUTHS: Ioana: mouth closed. Maria (background, blurred): mouth closed, smiling. Luca (background, blurred): mouth closed. Boy in the red hoodie (background, blurred): mouth closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children shouting, winter coats on the children.
```

**FINAL · cadrul 03** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 03 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the Maria character sheet; 4) the Luca character sheet; 5) the group lineup sheet (sixteen children); 6) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the paper stack has been pushed toward the frame edge, Ioana holds the tablet up with both hands and the screen glows, the camera is 5 cm higher, and the children have walked further toward the carpet.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the teacher's desk: three tall, comically wobbly stacks (40-50 cm) of coloured folders without labels, a thick blank register, loose sheets with only empty ruled lines, blank sticky notes, the desk lamp and the plant. The door to the hallway is open; through it, low coat hooks with children's coats are visible.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana holds the tablet up in front of her chest with both hands, both hands clearly visible on its edges, the screen facing her and glowing (plain bright green, casting a soft white-green light on her face); her right eyebrow is raised; a determined closed-lip smile. The paper stack has slid to the edge of the frame (it did not fall). The three children, blurred, are reaching the carpet.

CAMERA: 35 mm, eye level plus 5 cm (end of a tiny camera rise), three-quarter from her right; f/2.0, children blurred.

LIGHTING: warm ceiling lights (4000 K), window light from the left at about 6000 K, plus the soft glow of the tablet screen on her face.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana's head, shoulders and hands; the children walking in the background inside the central strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: the day is starting; energetic, warm.

MOUTHS: Ioana: mouth closed, determined closed-lip smile. The three children (blurred): mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children shouting, winter coats on the children.
```

**MIȘCARE (video) · cadrul 03** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 03 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.4 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.4 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static, with a tiny 5 cm camera rise at 1.2 s (when she lifts the tablet).

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: in the background the three children walk in through the open door toward the carpet
- 0.6 s: Ioana pushes the paper stack aside with her left forearm; it slides to the edge of the frame without falling
- 1.2 s: she takes the tablet with both hands and lifts it in front of her chest, screen toward her; her hands stay clearly visible on its edges
- 1.8 s: she raises her right eyebrow and smiles with her lips pressed together; the tablet screen lights up and glows on her face

TALKING: Nobody talks. All humans keep their mouths closed the whole time; the children walk quietly.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (sfârșitul R01): „…și doar două mâini.” — pe „două mâini” (0:07,6 – 0:08,2) mâinile ei se văd bine pe marginile tabletei.
- 🎵 Muzică și efecte: 0:06,4 pași mici de copii pe parchet, foarte încet; 0:06,8 foșnet de dosare care alunecă; 0:08,0 clic moale de pornire a tabletei.
- ✂️ Pe ecran / capturi: Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, Maria, Luca, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] mâinile Ioanei se văd pe marginile tabletei pe „două mâini”
- [ ] copiii fără haine groase, cu ghiozdănele mici

---

### CADRUL 04 · 0:08,6 – 0:11,6 (3,0 s) · „✓ Toți prezenți”

**Pe scurt:** Peste umărul Ioanei: degetul atinge ecranul de patru ori (Toți prezenți, doi absenți, Salvează).  
**Zona sigură 9:16:** ecranul tabletei și degetul Ioanei, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Prezența: «Toți prezenți», două atingeri, salvat.” (0:08,8 – 0:11,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 04** (copiază tot blocul)
```text
START FRAME · SHOT 04 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group lineup sheet (sixteen children); 3) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | four children from the group, very blurred in the background (a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with auburn hair and a plain headband in a purple sweater)

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Over-the-shoulder close shot from behind Ioana's right shoulder: only her right shoulder, the lilac cardigan sleeve, the edge of her blond bun and her hands are visible; her face is out of frame. She holds the tablet in her left hand, tilted 20 degrees toward camera; her right index finger hovers just above the top area of the screen, about to tap. In the very blurred background, four children sit on the carpet stacking wooden blocks.

CAMERA: 85 mm lens, over the right shoulder, camera height 1.3 m, start of a very slow 5 cm lateral move to the left; very shallow depth of field f/1.8, focus on the screen and fingertip, background melted into soft bokeh.

LIGHTING: warm ceiling lights (4000 K); daylight from the left windows (6000 K) on her hand; the screen angled 20 degrees so there are no reflections.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the tablet screen and her fingertip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm, efficient, effortless.

MOUTHS: Ioana: face out of frame (if a sliver of cheek shows, the mouth is closed). The four blurred children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face of the woman.
```

**FINAL · cadrul 04** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 04 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: her right index finger now touches the bottom part of the screen and the camera has moved 5 cm to the left.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | four children from the group, very blurred in the background (a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with auburn hair and a plain headband in a purple sweater)

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Same hold of the tablet in her left hand; her right index finger presses the bottom part of the plain green screen; a tiny soft glow under the fingertip.

CAMERA: 85 mm, over the right shoulder, height 1.3 m, end of the 5 cm lateral move to the left; f/1.8.

LIGHTING: warm ceiling lights (4000 K); daylight from the left windows (6000 K) on her hand; the screen angled 20 degrees so there are no reflections.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the tablet screen and her fingertip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm, efficient, effortless.

MOUTHS: Ioana: face out of frame. The four blurred children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face of the woman.
```

**MIȘCARE (video) · cadrul 04** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 04 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Very slow 5 cm lateral move to the left over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: the right index finger taps the top area of the screen; a small soft pulse of light under the finger
- 1.2 s: it taps a row in the middle of the screen
- 1.8 s: it taps another row a little lower
- 2.4 s: it taps the bottom of the screen; short confident movements with a small lift of the finger between taps; the left hand holds the tablet still

TALKING: Nobody talks. All humans keep their mouths closed the whole time. The screen stays plain green.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R02 începe: „Prezența: «Toți prezenți», două atingeri, salvat.” (0:08,8 – 0:11,4).
- 🎵 Muzică și efecte: 4 clicuri moi la 0:09,0 / 0:09,8 / 0:10,4 / 0:11,0; la 0:11,0 un „tic” mai luminos de salvare.
- ✂️ Pe ecran / capturi: Pe ecranul verde, capturile C04a–C04c în ordine: „📋 Prezența” cu „✓ Toți prezenți” apăsat (0:09,0), două nume trecute absent ✗ (0:09,8 și 0:10,4), „💾 Salvează prezența” (0:11,0). Eticheta T02 „📋 Prezența”, pastilă jos-centru, 0:09,0 – 0:11,4. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] degetul se potrivește cu butoanele din captură (ajustează captura la montaj)
- [ ] ecranul fără reflexii

---

### CADRUL 05 · 0:11,6 – 0:13,6 (2,0 s) · „Salvat. Grupa e aici”

**Pe scurt:** Plan larg: Ioana la marginea covorului, mulțumită; cei 16 copii se joacă liniștit; Maria îi face cu mâna, Ioana îi face cu ochiul.  
**Zona sigură 9:16:** Ioana (bust) și un grup de 5 copii de lângă ea, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Părinții primesc vestea…” (0:11,8 – 0:13,6; R02 continuă în cadrul 06)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `maria.png`, `luca.png`, `grupa.png`, `decor-sala-ferestre.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `maria.png`, `luca.png`, `grupa.png`, `decor-sala-ferestre.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 05** (copiază tot blocul)
```text
START FRAME · SHOT 05 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the Maria character sheet; 3) the Luca character sheet; 4) the group lineup sheet (sixteen children); 5) the group-room plate (window side with the low snack tables). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the carpet: wooden blocks, three picture books with no titles, a big floor puzzle.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Medium-wide shot from the window corner toward the carpet. Ioana stands at the edge of the carpet holding the tablet (screen toward her) against her left hip, looking over the children. The sixteen children play quietly in small groups on the two-coloured carpet: blocks, picture books, the big puzzle. Maria sits cross-legged at the front of the carpet, looking at a block in her hands; Luca is placing a block on a tower; the others make small quiet play movements.

CAMERA: 35 mm lens, camera height 1.1 m, from the corner by the windows looking at the carpet; start of a slow 5-degree pan to the right; focus on Ioana and the front children (f/4).

LIGHTING: bright morning daylight from the left windows (6000 K), the sun is up and soft; warm ceiling lights (4000 K) as fill; soft shadows.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana (waist up) and the five children closest to her, including Maria inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: peaceful, everything under control.

MOUTHS: Ioana: mouth closed, content closed-lip smile. Maria: mouth closed, still smile. Luca: mouth closed. All other children: mouths closed, playing silently.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children laughing with open mouths, children shouting, book titles.
```

**FINAL · cadrul 05** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 05 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the Maria character sheet; 4) the Luca character sheet; 5) the group lineup sheet (sixteen children); 6) the group-room plate (window side with the low snack tables). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Maria now looks up and waves at Ioana with her right hand, Ioana winks at her, and the camera has panned 5 degrees to the right.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. On the carpet: wooden blocks, three picture books with no titles, a big floor puzzle.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Maria, still cross-legged, looks up at Ioana and waves with her right hand, a closed-lip smile; Ioana winks at her with a closed-lip smile, tablet still against her left hip; Luca's tower is one block taller; the other children keep playing.

CAMERA: 35 mm, height 1.1 m, end of the 5-degree pan to the right; f/4.

LIGHTING: bright morning daylight from the left windows (6000 K), the sun is up and soft; warm ceiling lights (4000 K) as fill; soft shadows.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana (waist up) and the five children closest to her, including Maria inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: peaceful, everything under control.

MOUTHS: Ioana: mouth closed, winking with a closed-lip smile. Maria: mouth closed, smiling. Luca and all other children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children laughing with open mouths, children shouting, book titles.
```

**MIȘCARE (video) · cadrul 05** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 05 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 5-degree pan to the right over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: Ioana nods once, content; her eyes sweep over the children from left to right as if counting them
- 1.2 s: Maria looks up at Ioana and waves her right hand; Ioana winks at her; Luca puts a block on his tower; the others play quietly

TALKING: Nobody talks. All humans keep their mouths closed the whole time; no shouting, no laughing with open mouths.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R02): „Părinții primesc vestea…” (0:11,8 – 0:13,6).
- 🎵 Muzică și efecte: clinchet discret de cuburi de lemn; muzica continuă. Fără voci și fără râsete de copii.
- ✂️ Pe ecran / capturi: Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, Maria, Luca, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] sunt 16 copii (Maria și Luca printre ei)
- [ ] copiii au aceleași haine ca în foaia grupei

---

### CADRUL 06 · 0:13,6 – 0:15,6 (2,0 s) · „Ana primește vestea”

**Pe scurt:** La serviciu, Ana primește pe telefon vestea că Maria a ajuns la grădiniță și se liniștește.  
**Zona sigură 9:16:** fața Anei și telefonul, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** (sfârșitul R02) „…că cei mici au ajuns.” (se termină la 0:15,0)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ana.png`, `decor-birou-ana.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ana.png`, `decor-birou-ana.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 06** (copiază tot blocul)
```text
START FRAME · SHOT 06 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ana character sheet; 2) Ana's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's workplace (match the attached office plate): a simple modern open-plan office desk, white top with a light-oak edge, a closed unbranded laptop, a mug, a small plant, a window on the left with daylight; the background is a softly blurred empty office with plants and shelves and no people, no screens with text.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Ana sits upright at her office desk, holding a mug in her left hand, looking toward her closed laptop with a neutral working expression; her smartphone lies face up on the desk in front of her, its screen dark green.

CAMERA: 50 mm lens, at Ana's seated eye level (1.2 m), three-quarter view from her right; static; f/2.8, background softly blurred.

LIGHTING: office window daylight (5600 K) from the left, soft; warm low fill from the room; daytime.

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ana's face and the phone on the desk inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: ordinary workday, a small worry about to be relieved.

MOUTHS: Ana: mouth closed, lips together; she is not talking.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, phone call, phone at the ear, phone brand, other people.
```

**FINAL · cadrul 06** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 06 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ana character sheet; 3) Ana's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the phone is now in Ana's right hand at chest height with its screen lit, the mug is on the desk, her left hand rests on her chest and her expression is relieved.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's workplace (match the attached office plate): a simple modern open-plan office desk, white top with a light-oak edge, a closed unbranded laptop, a mug, a small plant, a window on the left with daylight; the background is a softly blurred empty office with plants and shelves and no people, no screens with text.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ana holds the smartphone at chest height with her right hand, screen lit (plain bright green, softly lighting her chin); her left hand rests on her chest; shoulders relaxed and lowered; a relieved closed-lip smile; the mug stands on the desk.

CAMERA: 50 mm, seated eye level 1.2 m, three-quarter from her right; static.

LIGHTING: window daylight (5600 K) from the left; the phone screen softly lights her chin.

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ana's face and the phone on the desk inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: ordinary workday, a small worry about to be relieved.

MOUTHS: Ana: mouth closed, relieved closed-lip smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, phone call, phone at the ear, phone brand, other people.
```

**MIȘCARE (video) · cadrul 06** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 06 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.2 s: the phone screen on the desk lights up and the phone buzzes briefly
- 0.6 s: Ana puts the mug down, picks up the phone with her right hand, lifts it to her chest and reads; her eyes move briefly left to right; eyebrows slightly raised
- 1.3 s: her shoulders drop with relief; her left hand rests for a moment on her chest; closed-lip smile; eyebrows relax

TALKING: Nobody talks. Ana keeps her mouth closed the whole time; no phone call.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (sfârșitul R02): „…că cei mici au ajuns.” (până la 0:15,0).
- 🎵 Muzică și efecte: 0:13,8 vibrație scurtă de telefon (fără ton de apel de marcă); murmur de birou foarte încet, fără cuvinte.
- ✂️ Pe ecran / capturi: Pe telefon, captura C06 (verticală): notificarea „🚪 Maria a ajuns la grădiniță” / „Maria este azi la grădiniță.” Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ana) sunt aceleași ca în foile lor de personaj
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] telefonul fără marcă
- [ ] Ana poartă puloverul verde-salvie, ca în foaia ei

---

### CADRUL 07 · 0:15,6 – 0:18,4 (2,8 s) · „⚠️ Alergii la meniul de azi”

**Pe scurt:** Tableta pe birou, de sus: degetul Ioanei arată și atinge rândul de sub banda „Alergii la meniul de azi”.  
**Zona sigură 9:16:** ecranul tabletei, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Dacă un copil e alergic la meniul de azi…” (0:15,8 – 0:18,2)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 07** (copiază tot blocul)
```text
START FRAME · SHOT 07 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Close detail of the teacher's light-oak desk: the tablet lies on it next to the corner of a stack of blank folders without labels (there is still some paper).

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's right hand and the cuff of her light lilac cardigan (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.) enter the frame; her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Top-down close shot of the tablet lying on the desk, screen on (plain bright green). No hands in frame yet.

CAMERA: 65 mm lens, from above at 25 degrees to the screen, start of a slow 8 cm push-in toward the screen; focus on the screen (f/4).

LIGHTING: daylight from the left windows (6000 K), soft; no reflections on the screen.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the whole tablet screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm and reassuring: a gentle warning, not an alarm.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**FINAL · cadrul 07** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 07 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Ioana's right hand has entered from the right and her index finger touches the row just below the top of the screen; the camera is 8 cm closer.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Close detail of the teacher's light-oak desk: the tablet lies on it next to the corner of a stack of blank folders without labels (there is still some paper).

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's right hand and the cuff of her light lilac cardigan (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.) enter the frame; her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana's right index finger, with the lilac cardigan cuff visible, lightly touches the upper part of the plain green screen just below the top edge.

CAMERA: 65 mm, from above at 25 degrees, end of the 8 cm push-in.

LIGHTING: daylight from the left windows (6000 K), soft; no reflections on the screen.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the whole tablet screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm and reassuring: a gentle warning, not an alarm.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**MIȘCARE (video) · cadrul 07** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 07 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.8 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.8 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 8 cm push-in toward the screen over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: nothing changes in the picture (the warning band is added in editing); the screen stays plain green
- 1.2 s: a hand enters calmly from the right; the index finger stops just below the top of the screen without touching
- 2.0 s: the finger lightly touches the row just below the top of the screen, once

TALKING: Nobody talks; no face is visible.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R03: „Dacă un copil e alergic la meniul de azi…” (0:15,8 – 0:18,2).
- 🎵 Muzică și efecte: 0:16,2 un „ding” moale, de atenționare blândă (nu alarmă); 0:17,6 clic moale.
- ✂️ Pe ecran / capturi: Captura C07: pagina grupei cu banda „⚠️ Alergii la meniul de azi” și rândul copilului (Luca, laptele). Eticheta T03 „⚠️ Alergii la meniul de azi”, pastilă jos-centru, 0:16,2 – 0:18,2. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] degetul cade pe rândul copilului din captură
- [ ] manșeta cardiganului e mov deschis

---

### CADRUL 08 · 0:18,4 – 0:21,4 (3,0 s) · „Cana albastră a lui Luca”

**Pe scurt:** La măsuța de gustare, Ioana îi înlocuiește lui Luca cana albă cu cana albastră (fără lapte); degetul mare, Luca răspunde la fel.  
**Zona sigură 9:16:** Ioana aplecată și Luca, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „…aplicația vă atenționează.” (0:18,4 – 0:21,0)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `luca.png`, `grupa.png`, `decor-sala-ferestre.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `luca.png`, `grupa.png`, `decor-sala-ferestre.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 08** (copiază tot blocul)
```text
START FRAME · SHOT 08 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the Luca character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (window side with the low snack tables). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. A low light-oak snack table by the window, set for the morning snack: white cups and small plates with apple slices; one single plain blue cup with no drawing.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | three other children from the group at the same table: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Luca and three other children sit on tiny chairs at the low snack table, each with a white cup and a small plate of apple slices. Ioana approaches from the right holding the plain blue cup in her right hand, the tablet tucked under her left arm with its screen facing her body. Everyone looks relaxed.

CAMERA: 35 mm lens, at the children's eye level (75 cm), three-quarter view, static start of a gentle 5-degree arc to the left; f/2.8.

LIGHTING: daylight from the window on the left (6000 K), soft; a warm backlight on the children's hair.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana leaning in and Luca inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: care and complicity.

MOUTHS: Ioana: mouth closed, warm closed-lip smile. Luca: mouth closed. The three other children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children laughing with open mouths, drawings on cups, milk carton brands.
```

**FINAL · cadrul 08** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 08 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the Luca character sheet; 4) the group lineup sheet (sixteen children); 5) the group-room plate (window side with the low snack tables). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the plain blue cup now stands in front of Luca, Ioana is leaning down and holds the white cup in her left hand, she and Luca exchange a thumbs-up, and the camera has arced 5 degrees to the left.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. A low light-oak snack table by the window, set for the morning snack: white cups and small plates with apple slices; one single plain blue cup with no drawing.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | three other children from the group at the same table: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana leans down from the hips, the white cup in her left hand (tablet still under her left arm), winking at Luca and giving him a right thumbs-up with a closed-lip smile; Luca gives a thumbs-up back with a big closed-lip smile (no teeth), eyebrows raised; the three other children look curiously at the blue cup.

CAMERA: 35 mm, 75 cm height, end of the 5-degree arc to the left.

LIGHTING: daylight from the window on the left (6000 K), soft; a warm backlight on the children's hair.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana leaning in and Luca inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: care and complicity.

MOUTHS: Ioana: mouth closed, winking. Luca: mouth closed, big closed-lip smile without teeth. The three other children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children laughing with open mouths, drawings on cups, milk carton brands.
```

**MIȘCARE (video) · cadrul 08** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 08 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Gentle 5-degree arc to the left over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: Ioana leans down from the hips and swaps the white cup in front of Luca for the blue one; she takes the white cup in her left hand
- 1.4 s: Luca looks at the blue cup, then up at Ioana, eyebrows rising; Ioana winks and gives a right thumbs-up
- 2.0 s: Luca gives a thumbs-up back with a big closed-lip smile; the other children turn their heads toward the cup

TALKING: Nobody talks. All humans keep their mouths closed the whole time.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (sfârșitul R03): „…aplicația vă atenționează.” (0:18,4 – 0:21,0).
- 🎵 Muzică și efecte: 0:19,0 cana pusă pe masă (clinchet de ceramică); muzica continuă.
- ✂️ Pe ecran / capturi: Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, Luca, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] o singură cană albastră, fără desen
- [ ] Luca are tricoul portocaliu și pantalonii verzi

---

### CADRUL 09 · 0:21,4 – 0:25,0 (3,6 s) · „🗓️ Anul grupei, cu degetul”

**Pe scurt:** Tableta pe genunchii Ioanei: degetul trage o săptămână în altă poziție, apoi degetul mare derulează lista.  
**Zona sigură 9:16:** ecranul tabletei și degetul, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Planificarea pe tot anul: treizeci și șase de săptămâni…” (0:21,6 – 0:24,8)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 09** (copiază tot blocul)
```text
START FRAME · SHOT 09 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Close detail: the tablet rests on Ioana's knees; the edge of a tiny light-oak child's chair is visible.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's hands, the cuffs of her light lilac cardigan and her knees in dark grey trousers (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.); her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): High over-the-shoulder close shot of the tablet resting on Ioana's knees, her hands on its sides; her right index finger rests on the left edge of the screen, about to drag.

CAMERA: 85 mm lens, over the right shoulder from above, the screen at 20 degrees to the camera axis; static; focus on the fingertip (f/2.8).

LIGHTING: daylight from the left windows (6000 K); no reflections on the screen.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the screen and the fingertip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm planning, a whole year under one finger.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**FINAL · cadrul 09** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 09 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: her right index finger is lifted from the screen and her left thumb now touches the lower part of the screen.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Close detail: the tablet rests on Ioana's knees; the edge of a tiny light-oak child's chair is visible.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's hands, the cuffs of her light lilac cardigan and her knees in dark grey trousers (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.); her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): The right index finger is lifted just above the screen; the left thumb touches the lower part of the screen, mid-scroll.

CAMERA: 85 mm, over the right shoulder from above; static.

LIGHTING: daylight from the left windows (6000 K); no reflections on the screen.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the screen and the fingertip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm planning, a whole year under one finger.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**MIȘCARE (video) · cadrul 09** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 09 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.6 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.6 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera; focus stays on the fingertip.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: the right index finger settles on the left edge of one row
- 1.0 s: it drags slowly and surely down about 4 cm (until 2.2 s into the shot)
- 2.2 s: the finger lifts; a tiny pulse of light
- 2.8 s: the left thumb scrolls the screen upward

TALKING: Nobody talks; no face is visible. The screen stays plain green.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R04 începe: „Planificarea pe tot anul: treizeci și șase de săptămâni…” (0:21,6 – 0:24,8).
- 🎵 Muzică și efecte: 0:22,0 clic moale; 0:22,4 – 0:23,6 un „fâș” discret de glisare; 0:23,6 „tic” de așezare.
- ✂️ Pe ecran / capturi: Captura video C09: „🗓️ Anul grupei” cu cele 36 de săptămâni; o săptămână trasă de mânerul ⠿ în altă poziție; apoi derularea listei. Eticheta T04 „🗓️ Anul grupei · 36 de săptămâni”, pastilă jos-centru, 0:21,8 – 0:24,8. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] degetul trage din marginea stângă (unde e mânerul ⠿ în captură)

---

### CADRUL 10 · 0:25,0 – 0:29,4 (4,4 s) · „Pe scăunelul de copil, cu anul în mână”

**Pe scurt:** Ioana stă comic pe un scăunel de copil și răsfoiește programul pe tot anul; în spate, doi copii termină un turn de cuburi.  
**Zona sigură 9:16:** Ioana pe scăunel, cu tableta, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „…pe teme și domenii, cu activități gata scrise.” (0:25,0 – 0:29,0)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 10** (copiază tot blocul)
```text
START FRAME · SHOT 10 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group lineup sheet (sixteen children); 3) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The block-building corner with a wooden block tower about 60 cm tall; a tiny light-oak child's chair.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers | the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Ioana sits comically on a tiny light-oak child's chair, knees up high, back straight, the tablet resting on her knees with the screen toward her, tilted 20 degrees toward camera; her right index finger on the screen, scrolling; the screen glow on her face. In the soft background, the boy in the red hoodie and the girl in the green sweater build a tall wooden block tower, one block still missing.

CAMERA: 35 mm lens, at Ioana's seated eye level (85 cm), frontal, start of a slow 10 cm dolly-out (to reveal how small the chair is); f/2.8, children soft.

LIGHTING: daylight from the left windows (6000 K); the soft light of the screen on her face; warm ceiling fill.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana on the tiny chair with the tablet inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: gently comic and satisfied.

MOUTHS: Ioana: mouth closed, focused. Boy in the red hoodie and girl in the green sweater (blurred): mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children cheering with open mouths, toy brands.
```

**FINAL · cadrul 10** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 10 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Ioana now looks over the tablet at the two children, the tower is finished and the children stand proudly with arms raised, and the camera is 10 cm further back.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The block-building corner with a wooden block tower about 60 cm tall; a tiny light-oak child's chair.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers | the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana, still on the tiny chair, looks over the top of the tablet toward the children with raised eyebrows and an amused closed-lip smile; the boy in the red hoodie and the girl in the green sweater stand proudly with arms raised next to their finished tower, which stands.

CAMERA: 35 mm, 85 cm, frontal, end of the 10 cm dolly-out.

LIGHTING: daylight from the left windows (6000 K); the soft light of the screen on her face; warm ceiling fill.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana on the tiny chair with the tablet inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: gently comic and satisfied.

MOUTHS: Ioana: mouth closed, amused closed-lip smile. Both children: mouths closed, proud closed-lip smiles.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children cheering with open mouths, toy brands.
```

**MIȘCARE (video) · cadrul 10** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 10 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 4.4 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 4.4 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 10 cm dolly-out over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.8 s: Ioana scrolls with her right index finger
- 1.8 s: she taps one item and nods, satisfied
- 2.6 s: in the background the two children place the last block on the tall tower; the tower stands
- 3.2 s: Ioana looks at them over the tablet, eyebrows raised, amused closed-lip smile; the children raise their arms proudly

TALKING: Nobody talks. All humans keep their mouths closed the whole time; no cheering with open mouths.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R04, continuare): „…pe teme și domenii, cu activități gata scrise.” (0:25,0 – 0:29,0).
- 🎵 Muzică și efecte: 0:26,8 clic moale; 0:27,6 clinchet de cub de lemn; muzica continuă.
- ✂️ Pe ecran / capturi: Captura video C10: „📅 Programul pe tot anul”, săptămâna „❄️ Iarna”, ziua de luni; o activitate deschisă. Eticheta T05 „📅 Programul pe tot anul”, pastilă jos-centru, 0:25,4 – 0:28,8. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] scăunelul e clar de copil (genunchii ei sus)
- [ ] turnul nu cade

---

### CADRUL 11 · 0:29,4 – 0:32,4 (3,0 s) · „🎲 Jocul grupei: Ursuleții și Iepurașii”

**Pe scurt:** Prim-plan pe tabletă: patru atingeri pe ritm pornesc „Jocul grupei” pe tot ecranul.  
**Zona sigură 9:16:** ecranul tabletei, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „La activitate, jocul grupei pe videoproiector…” (0:29,6 – 0:32,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 11** (copiază tot blocul)
```text
START FRAME · SHOT 11 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Ioana stands next to the projection wall; the corner of the large white wall is softly visible behind the tablet.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's hands, the cuffs of her light lilac cardigan and, at most, her chin at the top edge (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.)

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Close shot of the tablet held in Ioana's hands at chest height, screen at 15 degrees to the camera; her right index finger raised, ready to tap the top of the screen.

CAMERA: 85 mm lens, from Ioana's chest height, static; f/2.8, the white wall corner softly blurred.

LIGHTING: warm ceiling lights (4000 K) slightly dimmed (getting ready for the projection); diffuse window light.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the tablet screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: anticipation: something fun is about to start.

MOUTHS: No face in frame (if her chin shows at the top edge, her mouth is closed).

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**FINAL · cadrul 11** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 11 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: her right index finger now touches the top corner of the screen and the screen glows slightly brighter.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Ioana stands next to the projection wall; the corner of the large white wall is softly visible behind the tablet.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's hands, the cuffs of her light lilac cardigan and, at most, her chin at the top edge (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.)

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Her right index finger touches the top corner of the plain green screen; the screen glows a little brighter for a moment.

CAMERA: 85 mm, chest height, static.

LIGHTING: warm ceiling lights (4000 K) slightly dimmed (getting ready for the projection); diffuse window light.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the tablet screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: anticipation: something fun is about to start.

MOUTHS: No face in frame (chin, if visible: mouth closed).

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**MIȘCARE (video) · cadrul 11** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 11 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: the index finger taps the top area of the screen
- 1.2 s: it taps the right side, in the middle
- 2.0 s: it taps the bottom
- 2.6 s: it taps the top corner; the screen pulses once a little brighter; the taps follow the music beat (92 BPM)

TALKING: Nobody talks. The screen stays plain green.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R05 începe: „La activitate, jocul grupei pe videoproiector…” (0:29,6 – 0:32,4).
- 🎵 Muzică și efecte: 0:29,4 muzica se ridică: intră xilofonul și bătăile din palme; 4 clicuri moi, pe ritm.
- ✂️ Pe ecran / capturi: Capturile C11a–C11d în ordine: (a) butonul „🎲 Jocul grupei” lângă „🖥️ Arată copiilor azi”; (b) alegerea echipelor „🐻 Ursuleții” și „🐰 Iepurașii”; (c) „▶ Începem”; (d) „⛶ Tot ecranul”. Eticheta T06 „🎲 Jocul grupei”, pastilă jos-centru, 0:29,8 – 0:32,2. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] atingerile cad pe ritmul muzicii

---

### CADRUL 12 · 0:32,4 – 0:35,4 (3,0 s) · „Peretele se aprinde”

**Pe scurt:** Din spatele copiilor: videoproiectorul pornește, dreptunghiul se aprinde pe perete, copiii întorc capetele uimiți.  
**Zona sigură 9:16:** partea centrală a dreptunghiului proiectat și primul rând de copii.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „…toată grupa sau două echipe.” (0:32,4 – 0:34,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 12** (copiază tot blocul)
```text
START FRAME · SHOT 12 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the Maria character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Wide shot from behind the seated children. The sixteen children sit on the carpet facing the large white back wall: eight on the ochre-honey left half (Maria among them, the Bear team) and eight on the cream right half (the Bunny team), seen from behind and slightly in profile, hands on their knees. Ioana stands to the right of the wall holding the tablet against her chest. The ceiling projector is still OFF; the wall is plain white.

CAMERA: 24 mm lens, from behind the children, camera height 1.2 m, centred on the wall; start of a slow 20 cm dolly-in; deep focus f/5.6.

LIGHTING: ceiling lights dimmed to 40% (4000 K); diffuse daylight from the left windows; calm, slightly darker room ready for projection.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the centre of the white wall (where the projection will appear) and the front row of children inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: a hush of anticipation.

MOUTHS: Ioana: mouth closed, closed-lip smile. All sixteen children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children gasping with open mouths, children shouting, projector brand, UI on the wall.
```

**FINAL · cadrul 12** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 12 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the Maria character sheet; 4) the group lineup sheet (sixteen children); 5) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the projector is now ON and the rectangle on the wall glows plain bright green, the children have turned their heads to it with wide eyes, two front-row children kneel up, Ioana has half-turned to the wall, and the camera is 20 cm closer.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): The ceiling projector is on: a 2.4 x 1.35 m rectangle on the wall, bottom edge 40 cm above the floor, glows plain bright green; its soft light falls on the children's faces seen in profile. All children have turned their heads to it, wide eyes and raised eyebrows, mouths closed; two children in the front row kneel up to see better, hands on their knees. Ioana, tablet at her chest, has half-turned toward the wall with a closed-lip smile.

CAMERA: 24 mm, height 1.2 m, end of the 20 cm dolly-in; deep focus.

LIGHTING: ceiling lights at 40% (4000 K); the green glow of the projection lights the children's faces in profile; diffuse window light from the left.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the centre of the white wall (where the projection will appear) and the front row of children inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: a hush of anticipation.

MOUTHS: Ioana: mouth closed, closed-lip smile. All children: mouths closed; amazement shown only with wide eyes and raised eyebrows.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, children gasping with open mouths, children shouting, projector brand, UI on the wall.
```

**MIȘCARE (video) · cadrul 12** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 12 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 20 cm dolly-in over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: the ceiling projector switches on (a small white LED, no logo); a cone of warm light falls on the wall
- 0.8 s: the rectangle on the wall lights up plain green
- 1.2 s: the children turn their heads to the wall almost at the same time; wide eyes, raised eyebrows, mouths closed
- 2.0 s: two children in the front row rise onto their knees to see better; Ioana smiles with closed lips

TALKING: Nobody talks. All humans keep their mouths closed the whole time; no gasping with open mouths.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (sfârșitul R05): „…toată grupa sau două echipe.” (0:32,4 – 0:34,4).
- 🎵 Muzică și efecte: 0:32,8 bâzâit moale de ventilator de proiector; 0:33,2 un „vuuum” cald de pornire; muzica cu xilofon.
- ✂️ Pe ecran / capturi: Pe dreptunghiul verde, captura video C12: ecranul de început al jocului, pe tot ecranul, cu cele două echipe; fără text suplimentar. Recolorează lumina verde de pe fețe în culorile capturii. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, Maria, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] 8 copii pe jumătatea ocru (stânga), 8 pe cea crem (dreapta)
- [ ] marginea de jos a dreptunghiului e jos (40 cm de podea)

---

### CADRUL 13 · 0:35,4 – 0:38,8 (3,4 s) · „Kooli iese din perete”

**Pe scurt:** Din perete iese un vârtej de scântei și apare Kooli; le dă cuvântul copiilor către doamna Ioana.  
**Zona sigură 9:16:** Kooli, în centru-jos, cu marginea de jos a peretelui proiectat deasupra lui; primul rând de copii.  
**Cine vorbește:** KOOLI (în cadru)  
**Replica exactă:** KOOLI: „Ursuleți, Iepurași… ascultați-o pe doamna Ioana!” (0:36,0 – 0:38,6)  
**Buzele care se mișcă:** Kooli (doar pe replica lui)  
**Atașează la START (în ordinea asta):** `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

> La START nu atașa `kooli.png`: Kooli încă nu se vede (doar scânteile). Îl atașezi la FINAL.

**START · cadrul 13** (copiază tot blocul)
```text
START FRAME · SHOT 13 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the Maria character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: not visible yet in this frame; only the swirl of blue and yellow sparkles where he is about to appear. Do not draw him or any other character in this frame.

THIS EXACT MOMENT (first frame of the shot): Low shot from behind the front row of seated children, facing the back wall where the large rectangle glows plain bright green. From the lower edge of the green rectangle, centre-right, a swirl of blue and yellow sparkles bursts out into the room (Kooli is not yet visible, only the sparkles). The children seen in profile look at it with wide eyes and raised eyebrows, hands on their knees. Ioana stands at the right edge of the wall holding the tablet.

CAMERA: 35 mm lens, camera height 70 cm (the height of the seated children's heads), from behind the front row, slightly from the left; static (a small 8 cm push-in starts later); f/2.8, focus on the area in front of the wall.

LIGHTING: ceiling lights at 40% (4000 K); the green projection behind gives a soft glow; the sparkles throw brief yellow and blue reflections on the carpet and on the children's cheeks.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the lower edge of the green rectangle with the sparkles and the front row of children inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: magic surprise.

MOUTHS: Kooli: not visible yet. All children: mouths closed, amazement only in their eyes and eyebrows. Ioana: mouth closed, closed-lip smile; not talking.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli fully visible, any mascot or cartoon character, teacher's lips moving, children's lips moving, children shouting, UI on the wall.
```

**FINAL · cadrul 13** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 13 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the Ioana character sheet; 5) the Maria character sheet; 6) the group lineup sheet (sixteen children); 7) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Kooli has landed in front of the wall between the two halves of children and presents Ioana with both hands, the camera is 8 cm closer, and the children's faces now carry Kooli's blue light.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (last frame of the shot): Kooli (45 cm, exactly as the reference) floats 2-3 cm above the carpet in front of the green wall, between the ochre half and the cream half of seated children; he is turned half toward Ioana on the right and points at her with both open gloved hands like a friendly presenter; mouth closed in a smile; flame tips flickering. Soft blue light from Kooli lights the cheeks of the front-row children, who smile with closed lips and raised cheeks. Ioana has lifted the tablet slightly and smiles with closed lips.

CAMERA: 35 mm, height 70 cm, from behind the front row, end of the 8 cm push-in.

LIGHTING: ceiling lights at 40% (4000 K); the green projection rims Kooli from behind; Kooli's signature soft blue light warms the front-row children's cheeks (blue rim light).

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Kooli (centre-bottom, with the lower edge of the green rectangle above him) and the front row of children inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: magic surprise.

MOUTHS: Kooli: mouth closed in a smile (he has just finished his line). All children: mouths closed, closed-lip smiles. Ioana: mouth closed, closed-lip smile; she is not talking.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, teacher's lips moving, children's lips moving, children shouting, UI on the wall.
```

**MIȘCARE (video) · cadrul 13** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 13 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.4 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.4 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static; a small, smooth 8 cm push-in at 0.6 s (when Kooli lands).

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: from the lower edge of the green rectangle a swirl of blue and yellow sparkles bursts out for 0.6 s
- 0.6 s: Kooli lands softly in front of the wall between the two teams, floating 2-3 cm above the carpet, flame tips flickering; he turns to the children, raises his right hand and waves, and starts talking
- 1.2 s: he points his open right hand toward the children on the ochre half (left of frame); they raise their eyebrows, mouths closed
- 1.7 s: he points his open left hand toward the children on the cream half (right of frame); they sit up straight, mouths closed
- 2.3 s: he half-turns and presents Ioana with both open hands, like a presenter; Ioana lifts the tablet 5 cm and smiles, mouth closed
- 3.2 s: Kooli finishes talking; mouth closed in a smile; his hands come down; flame tips keep flickering

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Only Kooli talks, from 0.6 s to 3.2 s (his mouth moves only then; before and after it is a closed smile). All humans keep their mouths closed the whole time: the children and Ioana never move their lips.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI R06: „Ursuleți, Iepurași… ascultați-o pe doamna Ioana!” 0:36,0 – 0:38,6. Lip-sync DOAR pe fața lui Kooli.
- 🎵 Muzică și efecte: 0:35,4 efectul „sclipit”; 0:36,0 o atingere moale de aterizare; muzica la −12 dB sub voce.
- ✂️ Pe ecran / capturi: Pe dreptunghiul verde, captura jocului C13 (prima întrebare, imaginile mari jos), FĂRĂ Kooli în captură: Kooli e doar personajul 3D din cameră. Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] în clip DOAR Kooli mișcă gura (și doar cât spune replica); toți oamenii au gura închisă tot timpul
- [ ] fețele și hainele (Ioana, Maria, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] Kooli arată spre Ursuleți (ocru, stânga cadrului) cu mâna dreaptă, spre Iepurași (crem, dreapta) cu stânga
- [ ] Kooli are 45 cm: mai mic decât un copil așezat

---

### CADRUL 14 · 0:38,8 – 0:41,8 (3,0 s) · „Mâinile sus”

**Pe scurt:** Contraplan dinspre perete: copiii ridică mâna în cascadă; Maria o ridică cel mai sus; Ioana o alege.  
**Zona sigură 9:16:** copiii din primul rând, cu mâinile sus, în centru; Ioana în fundal, sus-dreapta zonei sigure.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Dumneavoastră citiți, copiii aleg.” (0:39,2 – 0:41,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-contraplan.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-contraplan.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 14** (copiază tot blocul)
```text
START FRAME · SHOT 14 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the official Kooli reference image; 2) the Kooli turnaround sheet; 3) the Ioana character sheet; 4) the Maria character sheet; 5) the group lineup sheet (sixteen children); 6) the group-room reverse plate (view from the projection wall toward the carpet). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (first frame of the shot): Reverse shot from the projection wall toward the children (the shelves with wooden blocks behind them). The sixteen children sit on the carpet facing the camera; mind the 180-degree rule: in this reverse shot the cream half (Bunny team) is on the LEFT of the frame and the ochre half (Bear team, with Maria) is on the RIGHT. In the background on the right, Ioana holds the tablet in her left hand and shows the wall (out of frame, toward the camera) with her open right hand, as if pointing at a picture. At the far left edge of the frame, out of focus and seen from behind, Kooli's blue flame-shaped back and the top of his flame tips (his face is not visible). The children look at Ioana, hands on their knees.

CAMERA: 35 mm lens, camera height 70 cm, standing next to the projection wall looking at the children; static; f/2.8, focus on the front row.

LIGHTING: the projection light from behind the camera falls frontally and softly on the children's faces (warm, slightly coloured); ceiling lights at 40% (4000 K); a discreet blue rim light on the children at the left from Kooli at the frame edge.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the front row of children (with room for raised hands); Ioana in the background in the upper right of the safe strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: eager participation.

MOUTHS: All children: mouths closed. Ioana: mouth closed; she points without talking. Kooli: seen from behind, face not visible, silent.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, teacher's lips moving, children shouting, Kooli's face visible.
```

**FINAL · cadrul 14** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 14 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the Ioana character sheet; 5) the Maria character sheet; 6) the group lineup sheet (sixteen children); 7) the group-room reverse plate (view from the projection wall toward the carpet). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: several children now have their hands raised, Maria kneels up with her hand highest, and Ioana points her open hand at Maria.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (last frame of the shot): Three children on the ochre half (right of frame) and two on the cream half (left of frame) have raised their right hands; Maria (ochre half) kneels up with her right hand stretched highest, eyes wide, closed-lip smile. Ioana, tablet now at her chest, points her open right hand at Maria with a closed-lip smile. Kooli is still blurred from behind at the left edge, face not visible.

CAMERA: 35 mm, height 70 cm, from the wall toward the children; static.

LIGHTING: the projection light from behind the camera falls frontally and softly on the children's faces (warm, slightly coloured); ceiling lights at 40% (4000 K); a discreet blue rim light on the children at the left from Kooli at the frame edge.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the front row of children (with room for raised hands); Ioana in the background in the upper right of the safe strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: eager participation.

MOUTHS: All children: mouths closed; those with raised hands smile with closed lips. Maria: mouth closed, smiling. Ioana: mouth closed, closed-lip smile. Kooli: face not visible.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, teacher's lips moving, children shouting, Kooli's face visible.
```

**MIȘCARE (video) · cadrul 14** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 14 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: Ioana shows the wall with her open right hand; the children look at her
- 0.6 s: Ioana brings the tablet to her chest and looks at the children, eyebrows raised, waiting
- 1.0 s: on the ochre half (right of frame) three children raise their right hands one after another, 0.2 s apart
- 1.6 s: on the cream half (left of frame) two children raise their hands; Maria rises onto her knees and stretches her hand highest
- 2.2 s: Ioana points her open hand at Maria and smiles, mouth closed

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Nobody talks in this shot (the narrator is added later). All humans keep their mouths closed the whole time. Kooli stays at the left edge, seen from behind, silent; his flame flickers.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R07 începe: „Dumneavoastră citiți, copiii aleg.” (0:39,2 – 0:41,4).
- 🎵 Muzică și efecte: foșnet de haine la ridicarea mâinilor; muzica. Fără voci de copii.
- ✂️ Pe ecran / capturi: Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip (nici Kooli)
- [ ] fețele și hainele (Ioana, Maria, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] axa de 180°: Ursuleții (ocru) în DREAPTA cadrului, Iepurașii (crem) în STÂNGA
- [ ] fața lui Kooli nu se vede

---

### CADRUL 15 · 0:41,8 – 0:44,8 (3,0 s) · „Maria atinge imaginea”

**Pe scurt:** Maria merge la perete, se gândește, atinge imaginea din stânga-jos; Kooli strânge pumnii de bucurie, Ioana bate din palme.  
**Zona sigură 9:16:** Maria și imaginea atinsă, jos pe perete, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Fără cronometru, fără învinși…” (0:41,8 – 0:43,8; R07 continuă)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `maria.png`, `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `maria.png`, `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 15** (copiază tot blocul)
```text
START FRAME · SHOT 15 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the official Kooli reference image; 2) the Kooli turnaround sheet; 3) the Maria character sheet; 4) the Ioana character sheet; 5) the group lineup sheet (sixteen children); 6) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (first frame of the shot): Side view. Maria walks from the carpet toward the back wall with small, sure steps. The plain bright green rectangle occupies the upper part of the frame; its bottom edge is 40 cm above the floor, at her height. Next to the wall, lower right, Kooli (45 cm, exactly as the reference) floats just above the floor in profile, facing the wall, mouth closed in a smile. Ioana stands on the right with the tablet tucked under her left arm. The other children sit on the carpet in the blurred background, lifting their chins to see.

CAMERA: 50 mm lens, camera height 90 cm, from the side-left at about 30 degrees to the wall; start of a slow pan that will follow Maria's hand; f/2.8.

LIGHTING: the green projection lights Maria's profile; a soft blue rim light from Kooli on her back; ceiling lights at 40% (4000 K).

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Maria and the lower-left part of the green rectangle inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: concentration, then pride.

MOUTHS: Maria: mouth closed, concentrating. Ioana: mouth closed, smiling. The seated children (blurred): mouths closed. Kooli: mouth closed in a smile; he is not talking.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, Kooli talking, open mouth on Kooli, children shouting, UI on the wall.
```

**FINAL · cadrul 15** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 15 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the Maria character sheet; 5) the Ioana character sheet; 6) the group lineup sheet (sixteen children); 7) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Maria has touched the wall and now turns to the group with both arms up, Kooli clenches his fists with joy, Ioana claps once, and the camera has panned to follow her hand.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (last frame of the shot): Maria stands in front of the green wall, turned back toward the group, both arms raised, a big closed-lip smile; her right palm has just left the lower-left part of the green rectangle. Kooli, in profile at the lower right, clenches his gloved fists happily, mouth closed. Ioana claps once (tablet under her left arm), mouth closed.

CAMERA: 50 mm, height 90 cm, from the side-left, end of the slow pan.

LIGHTING: the green projection lights Maria's profile; a soft blue rim light from Kooli on her back; ceiling lights at 40% (4000 K).

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Maria and the lower-left part of the green rectangle inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: concentration, then pride.

MOUTHS: Maria: mouth closed, big closed-lip smile. Ioana: mouth closed. Children: mouths closed. Kooli: mouth closed, happy smile; not talking.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, Kooli talking, open mouth on Kooli, children shouting, UI on the wall.
```

**MIȘCARE (video) · cadrul 15** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 15 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow pan following Maria's hand.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: Maria walks from the carpet to the wall with small, sure steps
- 0.8 s: she stops in front of the wall; her eyes go from one picture area to another (left-right), index finger on her chin, mouth closed
- 1.4 s: she reaches out and touches the lower-left part of the green rectangle with her open right palm
- 1.6 s: Kooli, at the lower right, clenches his fists with joy, mouth closed
- 2.0 s: Maria turns to the group with a big closed-lip smile and raises both arms; Ioana claps once, mouth closed; the children lift their chins

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Nobody talks in this shot (the narrator is added later). All humans keep their mouths closed the whole time. Kooli is silent too: his mouth stays in a closed smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R07, continuare): „Fără cronometru, fără învinși: la final, aplauze pentru toți.” (R07 se termină la 0:44,8).
- 🎵 Muzică și efecte: 0:43,2 atingere moale; 0:43,4 clopoțel de răspuns corect; muzica.
- ✂️ Pe ecran / capturi: Pe dreptunghiul verde, captura video C15: o întrebare cu 3 imagini mari jos; la 0:43,4 imaginea corectă cu steaua. Atingerea Mariei se potrivește pe imaginea din stânga-jos. Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip (nici Kooli)
- [ ] fețele și hainele (Maria, Ioana, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] palma Mariei atinge stânga-jos a dreptunghiului
- [ ] Kooli nu mișcă gura (vorbește naratorul)

---

### CADRUL 16 · 0:44,8 – 0:47,4 (2,6 s) · „Bravo, tuturor!”

**Pe scurt:** Ambele echipe se ridică și bat din palme; Kooli sare de bucurie, spune „Bravo, tuturor!” și face o inimă din mâini.  
**Zona sigură 9:16:** Kooli în centru, cu brațele sus; copiii săriți în jurul lui.  
**Cine vorbește:** KOOLI (în cadru)  
**Replica exactă:** KOOLI: „Bravo, tuturor!” (0:45,4 – 0:46,8)  
**Buzele care se mișcă:** Kooli (doar pe replica lui)  
**Atașează la START (în ordinea asta):** `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 16** (copiază tot blocul)
```text
START FRAME · SHOT 16 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the official Kooli reference image; 2) the Kooli turnaround sheet; 3) the Ioana character sheet; 4) the Maria character sheet; 5) the group lineup sheet (sixteen children); 6) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (first frame of the shot): Medium-wide three-quarter view. Both teams have just stood up on the two-coloured carpet with their arms raised; Maria is back among the Bear team on the ochre half. Kooli floats in the middle, in front of the green back wall, arms at his sides, mouth closed in a smile. Ioana stands on the right, tablet tucked under her left arm, about to clap, big closed-lip smile.

CAMERA: 28 mm lens, camera height 1 m, from the front-right corner of the room near the wall, at 45 degrees, so the children's faces and Kooli are seen three-quarter; Kooli centred; start of a small 10 cm dolly-out; f/4.

LIGHTING: ceiling lights rising back to 70% (4000 K); Kooli's soft blue rim light on the children around him; the green projection glows in the background.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Kooli in the centre with the children around him inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: pure shared joy, nobody loses.

MOUTHS: Kooli: mouth closed in a smile (he speaks a moment later). All children: mouths closed, still closed-lip smiles. Maria: mouth closed, smiling. Ioana: mouth closed, big still smile; she is not talking.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, children cheering with open mouths, teacher's lips moving, winner, losers.
```

**FINAL · cadrul 16** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 16 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the Ioana character sheet; 5) the Maria character sheet; 6) the group lineup sheet (sixteen children); 7) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Kooli has landed and makes a heart with his hands, his flame tips are a little taller, the children are mid-jump, and the camera is 10 cm further back.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (last frame of the shot): Kooli, just landed and floating 2-3 cm above the carpet, makes a heart shape with his gloved thumbs and index fingers, mouth closed in a big smile, his flame tips slightly taller with joy. The children jump on the spot with their arms up and closed-lip smiles. Ioana claps, big closed-lip smile.

CAMERA: 28 mm, height 1 m, from the front-right corner, end of the 10 cm dolly-out.

LIGHTING: ceiling lights rising back to 70% (4000 K); Kooli's soft blue rim light on the children around him; the green projection glows in the background.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Kooli in the centre with the children around him inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: pure shared joy, nobody loses.

MOUTHS: Kooli: mouth closed, big smile. All children: mouths closed. Ioana: mouth closed; not talking.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, children cheering with open mouths, teacher's lips moving, winner, losers.
```

**MIȘCARE (video) · cadrul 16** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 16 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.6 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.6 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Small 10 cm dolly-out over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: both teams stand up from the carpet with their arms raised; Maria rejoins the Bear team
- 0.2 s: all children clap on the music beat (92 BPM), mouths closed, still smiles; Ioana claps on the right
- 0.6 s: Kooli does a small happy jump (rises 10 cm and floats down) with both arms up and says his line; he turns once toward the ochre half, once toward the cream half
- 1.6 s: the children on both halves jump once on the spot, arms up
- 2.0 s: Kooli finishes, lands, mouth closed in a big smile, and makes a heart with his hands; his flame tips rise a little with joy

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Only Kooli talks, from 0.6 s to 2.0 s (his mouth moves only then). All humans keep their mouths closed the whole time: no cheering with open mouths.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI R08: „Bravo, tuturor!” 0:45,4 – 0:46,8. Lip-sync DOAR pe fața lui Kooli.
- 🎵 Muzică și efecte: 0:45,0 aplauze de copii (doar palme, fără voci); 0:46,4 bufnet moale de sărituri; muzica.
- ✂️ Pe ecran / capturi: Pe dreptunghiul verde, captura C16: finalul jocului, cu aplauze pentru amândouă echipele (fără câștigător). Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] în clip DOAR Kooli mișcă gura (și doar cât spune replica); toți oamenii au gura închisă tot timpul
- [ ] fețele și hainele (Ioana, Maria, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] nicio echipă nu pare învinsă
- [ ] inimioara lui Kooli e făcută cu mănuși de patru degete

---

### CADRUL 17 · 0:47,4 – 0:50,6 (3,2 s) · „🔧 Piese de construit, pe măsuțe”

**Pe scurt:** La măsuțe, copiii construiesc după fișe desenate; Maria termină o căsuță cu acoperiș roșu; Ioana îi arată degetul mare.  
**Zona sigură 9:16:** fișa tipărită, mâinile Mariei și căsuța din piese, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Apoi, piese de construit: fișe pe vârste, pe măsuțe…” (0:47,4 – 0:50,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `maria.png`, `ioana.png`, `grupa.png`, `decor-sala-ferestre.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `maria.png`, `ioana.png`, `grupa.png`, `decor-sala-ferestre.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 17** (copiază tot blocul)
```text
START FRAME · SHOT 17 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Maria character sheet; 2) the Ioana character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (window side with the low snack tables). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Two low light-oak tables pushed together by the windows; big studded building bricks with no brand, sorted by colour in wicker baskets (red, yellow, blue, green); printed white sheets showing only drawn coloured brick steps, no letters.

CHARACTERS IN FRAME: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | five other children from the group building at the same tables: a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Six children build at the two tables. Maria, at the front, reaches toward the basket of yellow bricks, eyes on the drawn sheet in front of her; next to her a half-built small house. Ioana kneels beside Maria at the table. The other children build quietly.

CAMERA: 50 mm lens, at table height (60 cm), three-quarter view; start of a slow 15 cm lateral track along the table; f/2.8.

LIGHTING: daylight from the windows on the left (6000 K); ceiling lights at 70% (4000 K); the brick colours saturated but warm.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the printed sheet, Maria's hands and the brick house inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: focused, joyful making.

MOUTHS: Maria: mouth closed, concentrating with lips together (no tongue out). Ioana: mouth closed, smiling. The five other children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, tongue out, words on the sheets, LEGO logo, small swallowable pieces.
```

**FINAL · cadrul 17** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 17 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Maria character sheet; 3) the Ioana character sheet; 4) the group lineup sheet (sixteen children); 5) the group-room plate (window side with the low snack tables). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Maria's little house now has its red roof, she lifts her hands from it proudly, Ioana gives a thumbs-up, and the camera has tracked 15 cm along the table.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Two low light-oak tables pushed together by the windows; big studded building bricks with no brand, sorted by colour in wicker baskets (red, yellow, blue, green); printed white sheets showing only drawn coloured brick steps, no letters.

CHARACTERS IN FRAME: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | five other children from the group building at the same tables: a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Maria has just finished a small brick house with a red roof and lifts her hands from it proudly with a big closed-lip smile; Ioana, kneeling beside her, gives her a thumbs-up with a closed-lip smile; the other children keep building.

CAMERA: 50 mm, 60 cm, three-quarter, end of the 15 cm lateral track.

LIGHTING: daylight from the windows on the left (6000 K); ceiling lights at 70% (4000 K); the brick colours saturated but warm.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the printed sheet, Maria's hands and the brick house inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: focused, joyful making.

MOUTHS: Maria: mouth closed, big closed-lip smile. Ioana: mouth closed. Other children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, tongue out, words on the sheets, LEGO logo, small swallowable pieces.
```

**MIȘCARE (video) · cadrul 17** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 17 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.2 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.2 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 15 cm lateral track along the table.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: Maria takes a yellow brick from the basket, looks from the sheet to the house and clicks it on
- 1.4 s: Ioana, kneeling, points at the next step on the sheet; Maria nods, mouth closed
- 2.2 s: Maria puts on the red roof; the house is finished; she lifts her hands proudly; Ioana gives a thumbs-up

TALKING: Nobody talks. All humans keep their mouths closed the whole time.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R09 începe: „Apoi, piese de construit: fișe pe vârste, pe măsuțe…” (0:47,4 – 0:50,4).
- 🎵 Muzică și efecte: clicuri de piese la 0:48,0 și 0:49,6; muzica: ukulele vesel.
- ✂️ Pe ecran / capturi: Opțional, înlocuiește foaia din fața Mariei cu captura C17 (fișa tipărită), cu perspectivă. Eticheta T07 „🔧 Piese de construit”, pastilă jos-centru, 0:47,6 – 0:50,4. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Maria, Ioana, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] piesele sunt mari, fără marcă
- [ ] fișele au doar desene, fără litere

---

### CADRUL 18 · 0:50,6 – 0:54,2 (3,6 s) · „📽️ Pas cu pas pe tablă; Kooli se întoarce în perete”

**Pe scurt:** Luca pune o piesă pe peretele proiectat; Kooli îi arată degetul mare, își ia rămas-bun și intră în perete.  
**Zona sigură 9:16:** Luca cu mâna pe perete și Kooli lângă el, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „…sau pas cu pas pe tablă.” (0:50,6 – 0:53,8)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `luca.png`, `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `luca.png`, `ioana.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 18** (copiază tot blocul)
```text
START FRAME · SHOT 18 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the official Kooli reference image; 2) the Kooli turnaround sheet; 3) the Luca character sheet; 4) the Ioana character sheet; 5) the group lineup sheet (sixteen children); 6) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | six seated children from the group in the background: a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (first frame of the shot): Side view of the back wall with the plain bright green rectangle. Luca stands in front of it with his right hand raised toward it. Kooli (45 cm, exactly as the reference) floats close to the floor at Luca's right side, his body at the level of the boy's knees, mouth closed in a smile. Ioana stands on the left holding the tablet. Six children sit on the carpet in the background.

CAMERA: 35 mm lens, camera height 90 cm, from the left at 40 degrees to the wall; static; f/2.8.

LIGHTING: the green projection lights Luca's profile; a soft blue rim light from Kooli; ceiling lights at 70% (4000 K).

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Luca's raised hand on the wall and Kooli beside him inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: pride and a warm goodbye.

MOUTHS: Luca: mouth closed. Ioana: mouth closed, smiling. Seated children: mouths closed. Kooli: mouth closed in a smile; he does not talk in this shot.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, Kooli talking, open mouth on Kooli, UI on the wall.
```

**FINAL · cadrul 18** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 18 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the Luca character sheet; 5) the Ioana character sheet; 6) the group lineup sheet (sixteen children); 7) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Kooli is gone (only a few fading blue and yellow sparkles at the lower edge of the green rectangle) and Luca and the children wave toward that spot.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: LUCA, a 5-year-old boy (match the attached Luca character sheet exactly): stylised 3D animated, short neat black hair, dark brown eyes, light-olive skin; a plain orange t-shirt with nothing printed on it, green trousers, plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | six seated children from the group in the background: a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves

KOOLI: he has just disappeared into the wall; only a few fading blue and yellow sparkles remain. Do not draw him in this frame.

THIS EXACT MOMENT (last frame of the shot): Kooli no longer appears in this frame: only a few fading blue and yellow sparkles at the lower edge of the green rectangle. Luca and the seated children wave toward that spot with closed-lip smiles; Ioana smiles with closed lips, tablet in her hands.

CAMERA: 35 mm, height 90 cm, from the left at 40 degrees; static.

LIGHTING: the green projection on Luca's profile; the last sparkles give a faint yellow-blue glint on the wall; ceiling lights at 70%.

COLOUR GRADE: warm and friendly with the room lights dimmed; light-oak and cream tones, a soft green spill from the projection wall (to be recoloured in editing), accents of royal blue and golden yellow; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Luca, the spot where Kooli disappeared (the fading sparkles) and the waving children inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: pride and a warm goodbye.

MOUTHS: Luca: mouth closed, big still smile. Ioana: mouth closed. Children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli fully visible, any mascot or cartoon character, Kooli talking, open mouth on Kooli, UI on the wall.
```

**MIȘCARE (video) · cadrul 18** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 18 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.6 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.6 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: Luca touches a spot on the green rectangle about 80 cm above the floor with his index finger
- 1.2 s: Luca turns to Kooli; Kooli raises his right thumb; both smile with closed mouths
- 2.0 s: Kooli waves goodbye to the children and turns toward the wall
- 2.4 s: Kooli enters the wall at the lower edge of the rectangle in a 0.6-second swirl of blue and yellow sparkles; he is gone at 3.0 s
- 3.0 s: Luca and the seated children wave toward the spot where he disappeared; Ioana smiles

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Nobody talks (the narrator is added later). All humans keep their mouths closed the whole time. Kooli is silent too: his mouth stays in a closed smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (sfârșitul R09): „…sau pas cu pas pe tablă.” (0:50,6 – 0:53,8).
- 🎵 Muzică și efecte: 0:51,2 clic de piesă; 0:53,0 „sclipit” invers (ca o aspirare scurtă de clopoței); muzica.
- ✂️ Pe ecran / capturi: Pe dreptunghiul verde, captura video C18: „📽️ Pe tablă, pas cu pas”, pe tot ecranul, o piesă care se pune la atingere. Fără text. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip (nici Kooli)
- [ ] fețele și hainele (Luca, Ioana, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] Kooli nu mișcă gura
- [ ] dispare în scântei la marginea de jos a dreptunghiului

---

### CADRUL 19 · 0:54,2 – 0:57,4 (3,2 s) · „După-amiaza: 🌙 Raportul de seară”

**Pe scurt:** După-amiază, soare auriu; Ioana se așază la biroul aproape gol și deschide raportul de seară.  
**Zona sigură 9:16:** Ioana la birou, cu tableta, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Raportul de seară, în câteva minute:” (0:54,4 – 0:57,0)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 19** (copiază tot blocul)
```text
START FRAME · SHOT 19 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group lineup sheet (sixteen children); 3) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is now almost empty: one single thin folder, a white mug, the desk lamp, the plant and a tablet on a small stand. The toy-kitchen corner in the background.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | four children from the group in the blurred background, playing in the toy-kitchen corner with toy pots: a girl with a short black bob in a pink sweater and grey leggings; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with black wavy hair in a sky-blue hoodie; a boy with red-brown hair in a grey sweater with teal sleeves

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Afternoon. Ioana is sitting down at her desk, holding the tablet, about to set it on the small stand in front of her. In the blurred background, four children play quietly in the toy-kitchen corner.

CAMERA: 35 mm lens, at Ioana's seated eye level (1.15 m), three-quarter from the left; start of a slow 10 cm dolly-in; f/2.8, children blurred.

LIGHTING: low golden afternoon sun (3800 K) from the left windows with long rays across the floor; desk lamp (3200 K) on; warm and calm.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana at the desk with the tablet inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm end of the day; the paper is gone.

MOUTHS: Ioana: mouth closed, calm. The four children (blurred): mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, tall paper stacks.
```

**FINAL · cadrul 19** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 19 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the tablet is now on its stand, Ioana's sleeves are pushed up slightly and her right index finger touches the screen, and the camera is 10 cm closer.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is now almost empty: one single thin folder, a white mug, the desk lamp, the plant and a tablet on a small stand. The toy-kitchen corner in the background.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | four children from the group in the blurred background, playing in the toy-kitchen corner with toy pots: a girl with a short black bob in a pink sweater and grey leggings; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with black wavy hair in a sky-blue hoodie; a boy with red-brown hair in a grey sweater with teal sleeves

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana, cardigan sleeves pushed up a finger's width, touches the plain green screen of the tablet on its stand with her right index finger; calm face, eyes on the screen.

CAMERA: 35 mm, 1.15 m, three-quarter from the left, end of the 10 cm dolly-in.

LIGHTING: low golden afternoon sun (3800 K) from the left windows with long rays across the floor; desk lamp (3200 K) on; warm and calm.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana at the desk with the tablet inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm end of the day; the paper is gone.

MOUTHS: Ioana: mouth closed, calm. The children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, tall paper stacks.
```

**MIȘCARE (video) · cadrul 19** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 19 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.2 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.2 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 10 cm dolly-in over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: Ioana sits down at her desk
- 0.6 s: she sets the tablet on its small stand in front of her and pushes her cardigan sleeves up a little
- 1.4 s: she taps the screen once
- 2.2 s: in the background the four children play quietly with toy pots

TALKING: Nobody talks. All humans keep their mouths closed the whole time.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R10 începe: „Raportul de seară, în câteva minute:” (0:54,4 – 0:57,0).
- 🎵 Muzică și efecte: 0:54,2 muzica trece pe pian moale; 0:55,6 clic moale; clinchet discret de oale de jucărie.
- ✂️ Pe ecran / capturi: Captura C19: fila „🌙 Raportul de seară”. Text T08 „16:00”, sus-centru, mare, 0:54,4 – 0:57,2. Eticheta T09 „🌙 Raportul de seară”, pastilă jos-centru, 0:55,6 – 0:57,2. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] pe birou a rămas un singur dosar subțire
- [ ] lumina e aurie, de după-amiază

---

### CADRUL 20 · 0:57,4 – 1:00,6 (3,2 s) · „Atingeți cum a fost ziua”

**Pe scurt:** Ecranul aproape frontal: cinci atingeri ușoare (starea, masa, somnul, două bife).  
**Zona sigură 9:16:** ecranul și degetul, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „…atingeți cum a fost ziua, iar aplicația vă propune…” (0:57,4 – 1:00,6)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 20** (copiază tot blocul)
```text
START FRAME · SHOT 20 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Close detail of the teacher's desk in the afternoon: the tablet on its small stand, the edge of the desk, the white mug.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's right hand and the cuff of her light lilac cardigan (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.); her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Near-frontal close shot of the tablet on its stand; Ioana's right index finger hovers near the top of the screen.

CAMERA: 85 mm lens, near-frontal (15 degrees), at screen height; static; f/2.8.

LIGHTING: golden afternoon sun (3800 K) from the left on the hand; no reflections on the screen.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the screen and the fingertip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: light, quick, rhythmic.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**FINAL · cadrul 20** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 20 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the index finger now touches the lower part of the screen.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. Close detail of the teacher's desk in the afternoon: the tablet on its small stand, the edge of the desk, the white mug.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only IOANA's right hand and the cuff of her light lilac cardigan (IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.); her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana's right index finger touches the lower part of the plain green screen.

CAMERA: 85 mm, near-frontal (15 degrees), at screen height; static.

LIGHTING: golden afternoon sun (3800 K) from the left on the hand; no reflections on the screen.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the screen and the fingertip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: light, quick, rhythmic.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face.
```

**MIȘCARE (video) · cadrul 20** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 20 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.2 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.2 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: the index finger taps a row at the top
- 1.0 s: it taps the left side, in the middle
- 1.6 s: it taps the right side, in the middle
- 2.2 s: it taps two labels in a row at the bottom (light, rhythmic taps)

TALKING: Nobody talks; no face is visible. The screen stays plain green.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R10): „atingeți cum a fost ziua,” 0:57,4 – 0:59,4 · „iar aplicația vă propune…” începe la 0:59,8.
- 🎵 Muzică și efecte: cinci clicuri moi; pian moale.
- ✂️ Pe ecran / capturi: Captura video C20: raportul unui copil, cu atingerile pe „cum a fost”, masă, somn și două bife („s-a jucat frumos cu colegii”, „a încercat ceva nou”). Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] degetul cade pe butoanele din captură

---

### CADRUL 21 · 1:00,6 – 1:03,8 (3,2 s) · „✨ Scrie propunerea: citiți, schimbați”

**Pe scurt:** Peste umăr: Ioana apasă „Scrie propunerea”, citește în gând, schimbă un cuvânt, dă din cap mulțumită.  
**Zona sigură 9:16:** fața Ioanei luminată de ecran și ecranul, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „…rândurile pentru părinți: două întrebări și un joc pentru acasă.” (1:00,6 – 1:03,8)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 21** (copiază tot blocul)
```text
START FRAME · SHOT 21 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is now almost empty: one single thin folder, a white mug, the desk lamp, the plant and a tablet on a small stand.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Over Ioana's left shoulder: her face in lost profile, the tablet on its stand at 20 degrees; her right index finger touches the screen (a button).

CAMERA: 50 mm lens, over the left shoulder, camera height 1.2 m; static; focus on the screen (it will pull to her eyes and back).

LIGHTING: golden afternoon sun (3800 K) from the left; the screen's soft light on her cheek.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep her face in lost profile and the screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: attentive, in control: she reads and decides.

MOUTHS: Ioana: mouth closed; she reads silently and her lips do not move.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, lips moving while reading, robot, AI symbols.
```

**FINAL · cadrul 21** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 21 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Ioana now leans back slightly and nods with a satisfied closed-lip smile.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is now almost empty: one single thin folder, a white mug, the desk lamp, the plant and a tablet on a small stand.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana leans back slightly in her chair and nods with a satisfied closed-lip smile, still looking at the plain green screen; eyebrows relaxed.

CAMERA: 50 mm, over the left shoulder, height 1.2 m; static; focus on the screen.

LIGHTING: golden afternoon sun (3800 K) from the left; the screen's soft light on her cheek.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep her face in lost profile and the screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: attentive, in control: she reads and decides.

MOUTHS: Ioana: mouth closed, satisfied closed-lip smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, lips moving while reading, robot, AI symbols.
```

**MIȘCARE (video) · cadrul 21** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 21 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.2 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.2 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera; focus pulls from the screen to her eyes at 0.8 s and back to the screen at 1.8 s.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: she taps the button on the screen
- 0.8 s: she reads silently: her eyes move down line by line, her head tilts slightly, eyebrows slightly knitted; her lips stay perfectly still; focus pulls to her eyes
- 1.8 s: she touches a word and types briefly with two fingers on the on-screen keyboard; focus returns to the screen
- 2.6 s: she leans back slightly and nods, satisfied; eyebrows relax; mouth closed

TALKING: Nobody talks. Ioana keeps her mouth closed the whole time: no murmuring while reading.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R10): „iar aplicația vă propune rândurile pentru părinți:” 0:59,8 – 1:02,4 · „două întrebări și un joc pentru acasă.” 1:02,6 – 1:04,6.
- 🎵 Muzică și efecte: 1:00,6 clic; 1:01,2 un „sclipit” foarte mic și discret (doar apariția textului, nu magie); 1:02,4 câteva clicuri de tastatură moale.
- ✂️ Pe ecran / capturi: Captura video C21: „✨ Scrie propunerea”, apoi rândurile propuse („două întrebări pentru drumul spre casă”, jocul de 5 minute), apoi un cuvânt schimbat. Pe ecran nu scriem „AI”. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] buzele Ioanei nu se mișcă la citit

---

### CADRUL 22 · 1:03,8 – 1:07,0 (3,2 s) · „📤 Trimise toate”

**Pe scurt:** Pe „Citiți, schimbați, trimiteți” Ioana atinge butonul, apoi se lasă pe spate ușurată.  
**Zona sigură 9:16:** Ioana și tableta, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Citiți, schimbați, trimiteți.” (1:04,8 – 1:06,6)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 22** (copiază tot blocul)
```text
START FRAME · SHOT 22 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the group lineup sheet (sixteen children); 3) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is now almost empty: one single thin folder, a white mug, the desk lamp, the plant and a tablet on a small stand.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | three children from the group blurred in the background, playing in the toy-kitchen corner: a girl with a short black bob in a pink sweater and grey leggings; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with black wavy hair in a sky-blue hoodie

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Medium frontal shot across the desk: Ioana sits with the tablet on its stand in front of her; her right index finger is raised; three children blurred in the toy-kitchen corner behind her.

CAMERA: 35 mm lens, frontal across the desk, camera height 1.15 m; start of a slow 10 cm dolly-out; f/2.8.

LIGHTING: golden afternoon sun (3800 K) from the left with a golden backlight on her hair; desk lamp (3200 K) on.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana and the tablet inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: relief: the day's paperwork is done.

MOUTHS: Ioana: mouth closed. The three children (blurred): mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, sighing with open mouth.
```

**FINAL · cadrul 22** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 22 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Ioana now leans back in her chair with her hands folded at her chest and a content smile, and the camera is 10 cm further back.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is now almost empty: one single thin folder, a white mug, the desk lamp, the plant and a tablet on a small stand.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | three children from the group blurred in the background, playing in the toy-kitchen corner: a girl with a short black bob in a pink sweater and grey leggings; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with black wavy hair in a sky-blue hoodie

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ioana leans back in her chair, shoulders relaxed and lowered, hands folded at her chest, eyes resting in the middle distance, a content closed-lip smile; the tablet's plain green screen in front of her.

CAMERA: 35 mm, frontal, 1.15 m, end of the 10 cm dolly-out.

LIGHTING: golden afternoon sun (3800 K) from the left with a golden backlight on her hair; desk lamp (3200 K) on.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana and the tablet inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: relief: the day's paperwork is done.

MOUTHS: Ioana: mouth closed, content closed-lip smile (she exhales through her nose). Children: mouths closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, sighing with open mouth.
```

**MIȘCARE (video) · cadrul 22** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 22 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.2 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.2 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 10 cm dolly-out over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 1.0 s: Ioana raises her index finger
- 1.6 s: she holds it above the screen
- 2.2 s: she taps the screen once
- 2.4 s: she leans back in her chair, shoulders drop, exhales through her nose, closed-lip smile, folds her hands at her chest

TALKING: Nobody talks. Ioana keeps her mouth closed the whole time (no sigh with an open mouth).

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (sfârșitul R10): „Citiți, schimbați, trimiteți.” 1:04,8 – 1:06,6 (degetul pe ritmul celor trei cuvinte: 1:04,8 / 1:05,4 / 1:06,0).
- 🎵 Muzică și efecte: 1:06,0 un „uuș” moale de trimitere; pian.
- ✂️ Pe ecran / capturi: Captura C22: „📤 Trimite toate rapoartele gata” și mesajul de sus cu numărul rapoartelor trimise. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] gestul degetului cade pe cele trei cuvinte

---

### CADRUL 23 · 1:07,0 – 1:09,6 (2,6 s) · „Doina: 🍲 Porțiile pentru mâine”

**Pe scurt:** În biroul ei, directoarea Doina deschide porțiile pentru mâine pe laptop și apasă „Tipărește”.  
**Zona sigură 9:16:** Doina și ecranul laptopului, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „În birou: porțiile pentru mâine,” (1:07,2 – 1:09,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `doina.png`, `decor-birou-doina.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `doina.png`, `decor-birou-doina.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 23** (copiază tot blocul)
```text
START FRAME · SHOT 23 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Doina character sheet; 2) the director's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the director's office (match the attached office plate): a tidy, warm small office in the kindergarten; a light-oak desk; an unbranded silver laptop; a row of colourful folders without labels; a white mug; a green potted plant; a window on the left with soft winter daylight and a hint of snow outside; pale cream walls and a light-oak cabinet. No certificates with text, no flags, no portraits, no religious items.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Doina sits upright at her desk in front of the laptop, glasses on her nose, the chain hanging; her right hand rests on the touchpad; attentive expression, eyes on the screen.

CAMERA: 50 mm lens, three-quarter from her right, at her seated eye level (1.2 m); the laptop screen at 25 degrees to the camera; static; f/2.8.

LIGHTING: window daylight (5600 K) from the left (early afternoon); warm ceiling fill (4000 K).

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Doina and the laptop screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: competent, organised.

MOUTHS: Doina: mouth closed, attentive.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, phone call, laptop brand logo.
```

**FINAL · cadrul 23** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 23 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Doina character sheet; 3) the director's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Doina now nods with a short closed-lip smile.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the director's office (match the attached office plate): a tidy, warm small office in the kindergarten; a light-oak desk; an unbranded silver laptop; a row of colourful folders without labels; a white mug; a green potted plant; a window on the left with soft winter daylight and a hint of snow outside; pale cream walls and a light-oak cabinet. No certificates with text, no flags, no portraits, no religious items.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Doina, finger on the touchpad, looks at the plain green laptop screen and nods with a short closed-lip smile.

CAMERA: 50 mm, three-quarter from her right, 1.2 m; static.

LIGHTING: window daylight (5600 K) from the left (early afternoon); warm ceiling fill (4000 K).

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Doina and the laptop screen inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: competent, organised.

MOUTHS: Doina: mouth closed, short closed-lip smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, phone call, laptop brand logo.
```

**MIȘCARE (video) · cadrul 23** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 23 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.6 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.6 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: she clicks the touchpad once
- 1.2 s: her eyes scan the screen from top to bottom; she nods once; eyebrows slightly raised
- 1.8 s: she clicks once more; a short closed-lip smile

TALKING: Nobody talks. Doina keeps her mouth closed the whole time; no phone call.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R11 începe: „În birou: porțiile pentru mâine,” (1:07,2 – 1:09,4).
- 🎵 Muzică și efecte: 1:07,0 muzica: același pian, puțin mai sus; 1:07,4 și 1:08,8 clicuri de touchpad.
- ✂️ Pe ecran / capturi: Pe ecranul laptopului, captura C23: „🍲 Porțiile pentru mâine” (porțiile pe grupe și „⚠️ Porții separate (alergii)”). Eticheta T10 „🍲 Porțiile pentru mâine”, pastilă jos-centru, 1:07,4 – 1:09,4. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Doina) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Doinei: ochelarii pe lănțișor, părul scurt grizonat, sacoul bleumarin
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] Doina: păr scurt grizonat, ochelari pe lănțișor, sacou bleumarin
- [ ] laptopul fără siglă

---

### CADRUL 24 · 1:09,6 – 1:13,4 (3,8 s) · „💰 Hrana pe lună, apoi ⏱️ Pontaj”

**Pe scurt:** Prim-plan pe laptop și mâna Doinei: închide luna la hrană, apoi trece la pontaj.  
**Zona sigură 9:16:** ecranul laptopului și mâna Doinei, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „…hrana pe lună cu absențele reportate, pontajul.” (1:09,8 – 1:12,8)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `doina.png`, `decor-birou-doina.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `doina.png`, `decor-birou-doina.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 24** (copiază tot blocul)
```text
START FRAME · SHOT 24 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Doina character sheet; 2) the director's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the director's office (match the attached office plate): a tidy, warm small office in the kindergarten; a light-oak desk; an unbranded silver laptop; a row of colourful folders without labels; a white mug; a green potted plant; a window on the left with soft winter daylight and a hint of snow outside; pale cream walls and a light-oak cabinet. No certificates with text, no flags, no portraits, no religious items. Close detail: the laptop on the desk, the edge of the desk, the white mug.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only DOINA's right hand, her navy blazer sleeve with the white blouse cuff, and the edge of her glasses chain (DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos.); her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): High close shot over Doina's right hand resting on the laptop touchpad; the laptop screen plain green at 25 degrees.

CAMERA: 65 mm lens, from above and to the right, over her hand; start of a slow 8 cm push-in; f/4.

LIGHTING: window daylight (5600 K) from the left; no reflections on the screen.

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the laptop screen and her hand inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: efficient: a month closed in one click.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face, laptop brand logo, banknotes.
```

**FINAL · cadrul 24** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 24 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Doina character sheet; 3) the director's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: her index finger is pressing the touchpad (after a slide) and the camera is 8 cm closer.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the director's office (match the attached office plate): a tidy, warm small office in the kindergarten; a light-oak desk; an unbranded silver laptop; a row of colourful folders without labels; a white mug; a green potted plant; a window on the left with soft winter daylight and a hint of snow outside; pale cream walls and a light-oak cabinet. No certificates with text, no flags, no portraits, no religious items. Close detail: the laptop on the desk, the edge of the desk, the white mug.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: only DOINA's right hand, her navy blazer sleeve with the white blouse cuff, and the edge of her glasses chain (DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos.); her face is never visible

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Doina's index finger presses the touchpad; the screen still plain green.

CAMERA: 65 mm, from above-right, end of the 8 cm push-in.

LIGHTING: window daylight (5600 K) from the left; no reflections on the screen.

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the laptop screen and her hand inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: efficient: a month closed in one click.

MOUTHS: No face in frame.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, visible face, laptop brand logo, banknotes.
```

**MIȘCARE (video) · cadrul 24** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 24 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.8 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.8 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 8 cm push-in over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: the hand rests on the touchpad (the month table is composited on the screen later)
- 1.4 s: the index finger clicks once
- 2.4 s: the finger slides on the touchpad and clicks again

TALKING: Nobody talks; no face is visible. The screen stays plain green.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R11): „hrana pe lună cu absențele reportate, pontajul.” (1:09,8 – 1:12,8).
- 🎵 Muzică și efecte: 1:11,0 clic, urmat de un „clanc” moale de lacăt (se închide luna); 1:12,0 clic.
- ✂️ Pe ecran / capturi: Capturile C24a („💰 Hrana pe lună” cu reportul), C24b („🔒 Închide luna”, apoi luna închisă) și C24c („⏱️ Pontaj”), în ordine, cu o trecere laterală la 1:12,0. Etichetele T11 „💰 Hrana pe lună” (1:10,0 – 1:12,0) și T12 „⏱️ Pontaj” (1:12,2 – 1:13,2), pastile jos-centru. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Doina) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Doinei: ochelarii pe lănțișor, părul scurt grizonat, sacoul bleumarin
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] mâneca e bleumarin, manșeta albă

---

### CADRUL 25 · 1:13,4 – 1:17,0 (3,6 s) · „La grădinița privată”

**Pe scurt:** Varianta pentru grădinița privată: Doina deschide situația de plată și opționalele, își lasă ochelarii pe lănțișor, privește încrezătoare.  
**Zona sigură 9:16:** Doina și ecranul, în centru; eticheta „La grădinița privată” sus, în zona sigură.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „La privat: taxa, opționalele, situația de plată.” (1:13,4 – 1:16,8)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `doina.png`, `decor-birou-doina.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `doina.png`, `decor-birou-doina.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 25** (copiază tot blocul)
```text
START FRAME · SHOT 25 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Doina character sheet; 2) the director's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the director's office (match the attached office plate): a tidy, warm small office in the kindergarten; a light-oak desk; an unbranded silver laptop; a row of colourful folders without labels; a white mug; a green potted plant; a window on the left with soft winter daylight and a hint of snow outside; pale cream walls and a light-oak cabinet. No certificates with text, no flags, no portraits, no religious items.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Medium frontal shot: Doina at her desk, the laptop half turned toward camera with its plain green screen at 25 degrees; glasses on her nose; right hand on the touchpad.

CAMERA: 40 mm lens, frontal, camera height 1.2 m; start of a slow 10 cm dolly-in; f/2.8.

LIGHTING: window daylight (5600 K) from the left; a warm backlight on her grey hair.

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Doina and the laptop screen; keep space at the top of the safe strip for a title added later inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm confidence.

MOUTHS: Doina: mouth closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, talking to camera, laptop brand logo, banknotes, card terminal.
```

**FINAL · cadrul 25** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 25 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Doina character sheet; 3) the director's office plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Doina's glasses now hang on their chain, her hands are folded on the desk, she has a confident closed-lip smile, and the camera is 10 cm closer.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the director's office (match the attached office plate): a tidy, warm small office in the kindergarten; a light-oak desk; an unbranded silver laptop; a row of colourful folders without labels; a white mug; a green potted plant; a window on the left with soft winter daylight and a hint of snow outside; pale cream walls and a light-oak cabinet. No certificates with text, no flags, no portraits, no religious items.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Doina, glasses hanging on their chain, hands folded on the desk, a confident closed-lip smile; the laptop's plain green screen beside her.

CAMERA: 40 mm, frontal, 1.2 m, end of the 10 cm dolly-in.

LIGHTING: window daylight (5600 K) from the left; a warm backlight on her grey hair.

COLOUR GRADE: calm, clean and warm; cream walls, light oak, navy and white; soft daylight; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Doina and the laptop screen; keep space at the top of the safe strip for a title added later inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm confidence.

MOUTHS: Doina: mouth closed, confident closed-lip smile; she is not talking to the camera.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, talking to camera, laptop brand logo, banknotes, card terminal.
```

**MIȘCARE (video) · cadrul 25** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 25 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.6 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.6 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 10 cm dolly-in over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.4 s: she clicks the touchpad
- 1.4 s: she takes off her glasses and lets them hang on the chain; she glances briefly toward camera, confident, closed-lip smile (she only looks, she does not speak)
- 2.2 s: she clicks again
- 3.0 s: she folds her hands on the desk, content

TALKING: Nobody talks. Doina keeps her mouth closed the whole time; the glance to camera is silent.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R11): „La privat: taxa, opționalele, situația de plată.” (1:13,4 – 1:16,8).
- 🎵 Muzică și efecte: două clicuri; pian.
- ✂️ Pe ecran / capturi: Capturile C25a („💰 Situația lunară de plată”) și C25b („📚 Opționalele”), făcute pe o grădiniță de test privată. Eticheta T13 „La grădinița privată”, sus-centru, mediu, 1:13,6 – 1:16,8; apoi T14 „📚 Opționalele”, pastilă jos-centru, 1:15,8 – 1:16,8. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Doina) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Doinei: ochelarii pe lănțișor, părul scurt grizonat, sacoul bleumarin
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] Doina nu mișcă buzele când privește spre cameră

---

### CADRUL 26 · 1:17,0 – 1:21,0 (4,0 s) · „La plecare: 💰 Cât aveți de plată”

**Pe scurt:** În hol, la plecare, Ana vede pe telefon cât are de plată, apoi pleacă de mână cu Maria; Ioana le face cu mâna din ușă.  
**Zona sigură 9:16:** Ana, telefonul și Maria de mână cu ea, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Iar părinții văd singuri cât au de plată.” (1:17,2 – 1:20,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ana.png`, `maria.png`, `ioana.png`, `decor-hol.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ana.png`, `maria.png`, `ioana.png`, `decor-hol.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 26** (copiază tot blocul)
```text
START FRAME · SHOT 26 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ana character sheet; 2) the Maria character sheet; 3) the Ioana character sheet; 4) the kindergarten hallway plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten hallway (match the attached hallway plate): a warm hallway with low wooden coat hooks holding colourful plain children's coats and hats, small boots below, a low light-wood bench, the open door of the group room on one side, a glass entrance door at the end letting in golden late-afternoon light, warm ceiling lights, a light wood floor. No signs with text.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Side view in the hallway, late afternoon. Ana holds Maria's hand with her left hand; a folded plain yellow child's jacket hangs over Ana's left forearm (Maria wears no coat); Maria has her small backpack on. In her right hand Ana holds a smartphone with a plain bright green screen, looking at it. In the blurred background, Ioana stands in the doorway of the group room.

CAMERA: 35 mm lens, camera height 1.1 m, from the side; start of a slow 30 cm tracking move to the right; f/2.8, Ioana blurred.

LIGHTING: late afternoon (3500 K) golden backlight through the glass entrance door; warm ceiling lights in the hallway.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ana, the phone and Maria holding her hand inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm, nothing to chase, nothing forgotten.

MOUTHS: Ana: mouth closed, calm. Maria: mouth closed, still smile. Ioana (background, blurred): mouth closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, phone call, phone brand, banknotes, card terminal, Maria wearing a coat.
```

**FINAL · cadrul 26** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 26 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ana character sheet; 3) the Maria character sheet; 4) the Ioana character sheet; 5) the kindergarten hallway plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the phone is put away, Ioana waves from the doorway, Maria waves back, mother and daughter start walking to the right, and the camera has tracked 30 cm to the right.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten hallway (match the attached hallway plate): a warm hallway with low wooden coat hooks holding colourful plain children's coats and hats, small boots below, a low light-wood bench, the open door of the group room on one side, a glass entrance door at the end letting in golden late-afternoon light, warm ceiling lights, a light wood floor. No signs with text.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Ana has put the phone in her jeans pocket and smiles with closed lips toward Ioana in the doorway, who waves; Maria waves back with a closed-lip smile; mother and daughter, hand in hand, start walking to the right toward the exit.

CAMERA: 35 mm, 1.1 m, side view, end of the 30 cm tracking move to the right.

LIGHTING: late afternoon (3500 K) golden backlight through the glass entrance door; warm ceiling lights in the hallway.

COLOUR GRADE: golden afternoon: honey-gold highlights, warm cream and light-oak tones, soft long shadows, accents of lilac and royal blue; gentle saturation; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ana, the phone and Maria holding her hand inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: calm, nothing to chase, nothing forgotten.

MOUTHS: Ana: mouth closed, closed-lip smile. Maria: mouth closed, smiling. Ioana: mouth closed, waving.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, phone call, phone brand, banknotes, card terminal, Maria wearing a coat.
```

**MIȘCARE (video) · cadrul 26** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 26 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 4.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 4.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 30 cm tracking move to the right, following them.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: Ana looks at the phone and scrolls with her thumb
- 1.6 s: she nods gently, reassured; Maria tugs her hand toward the exit
- 2.4 s: Ana puts the phone in her pocket; in the background Ioana waves from the doorway; Maria turns and waves back; Ana smiles at Ioana
- 3.4 s: Ana and Maria start walking toward the exit, to the right

TALKING: Nobody talks. All humans keep their mouths closed the whole time.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (sfârșitul R11): „Iar părinții văd singuri cât au de plată.” (1:17,2 – 1:20,4).
- 🎵 Muzică și efecte: pași în hol; muzica.
- ✂️ Pe ecran / capturi: Pe telefon, captura C26 (verticală): pagina părintelui, cardul „💰 Cât aveți de plată” (din ce se compune suma, restul de plată). Eticheta T15 „💰 Cât aveți de plată”, pastilă jos-centru, 1:17,8 – 1:20,6. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ana, Maria, Ioana) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] Maria fără haină groasă; geaca galbenă e pe brațul Anei
- [ ] nu apare plată online, bani sau POS

---

### CADRUL 27 · 1:21,0 – 1:24,0 (3,0 s) · „Seara: «Ce lipsește?»”

**Pe scurt:** Seara, acasă, Ana citește pe telefon ziua Mariei și joacă cu ea „Ce lipsește?” cu cinci obiecte de pe măsuță.  
**Zona sigură 9:16:** Ana și Maria la măsuța din sufragerie, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Seara, părintele știe ce să întrebe.” (1:21,0 – 1:23,6)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ana.png`, `maria.png`, `decor-sufragerie.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ana.png`, `maria.png`, `decor-sufragerie.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 27** (copiază tot blocul)
```text
START FRAME · SHOT 27 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ana character sheet; 2) the Maria character sheet; 3) Ana's living-room plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's living room in the evening (match the attached living-room plate): a warm, cosy Romanian apartment living room; a light grey sofa with yellow cushions; a round soft rug; a low light-oak coffee table; a floor lamp with a warm fabric shade on the right; green plants; a window with a dark blue evening sky. No television, no framed photos with faces, no text. On the low coffee table, five objects in a row: a red mitten, a wooden spoon, an unbranded toy car, an apple, a pine cone.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Evening. Ana sits on the sofa reading her smartphone (plain bright green screen). Maria sits on the round rug in front of the low coffee table with the five objects, waiting.

CAMERA: 35 mm lens, camera height 80 cm, from the other side of the coffee table; static; f/2.8.

LIGHTING: evening, warm floor lamp (3200 K) from the right as key; soft warm fill; the window behind is deep evening blue.

COLOUR GRADE: cosy evening: warm amber lamp tones (3200 K) against a deep blue window, cream and light grey, yellow cushion accents; soft contrast; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ana and Maria at the coffee table inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: cosy, playful complicity.

MOUTHS: Ana: mouth closed. Maria: mouth closed.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, laughing with open mouths, toy brands, television.
```

**FINAL · cadrul 27** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 27 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ana character sheet; 3) the Maria character sheet; 4) Ana's living-room plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the phone now lies face down on a cushion, Maria points at her mother's back, Ana waves the red mitten she had hidden, and both laugh silently.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's living room in the evening (match the attached living-room plate): a warm, cosy Romanian apartment living room; a light grey sofa with yellow cushions; a round soft rug; a low light-oak coffee table; a floor lamp with a warm fabric shade on the right; green plants; a window with a dark blue evening sky. No television, no framed photos with faces, no text. On the low coffee table, five objects in a row: a red mitten, a wooden spoon, an unbranded toy car, an apple, a pine cone.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Maria points at her mother's back with a big closed-lip smile (no teeth); Ana waves the red mitten she had hidden behind her back; both laugh silently: raised shoulders, squinting eyes, mouths closed. The phone lies face down on a yellow cushion; four objects remain on the table.

CAMERA: 35 mm, 80 cm, from the other side of the table; static.

LIGHTING: evening, warm floor lamp (3200 K) from the right as key; soft warm fill; the window behind is deep evening blue.

COLOUR GRADE: cosy evening: warm amber lamp tones (3200 K) against a deep blue window, cream and light grey, yellow cushion accents; soft contrast; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ana and Maria at the coffee table inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: cosy, playful complicity.

MOUTHS: Ana: mouth closed, laughing silently. Maria: mouth closed, big closed-lip smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, laughing with open mouths, toy brands, television.
```

**MIȘCARE (video) · cadrul 27** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 27 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: Ana lays the phone face down on a cushion and leans toward the table, raising her eyebrows playfully at Maria
- 1.0 s: Maria covers her eyes with both palms
- 1.4 s: Ana takes the red mitten and hides it behind her back with a conspiratorial smile
- 1.8 s: Maria uncovers her eyes and looks at the table, her eyes moving over the objects
- 2.2 s: Maria points behind Ana with a big closed-lip smile; Ana brings out the mitten and waves it; both laugh silently with closed mouths

TALKING: Nobody talks. Both keep their mouths closed the whole time; the laughter is silent (shoulders and eyes only).

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R12 începe: „Seara, părintele știe ce să întrebe.” (1:21,0 – 1:23,6).
- 🎵 Muzică și efecte: 1:21,0 muzica trece pe pian + celestă, cald; foșnetul mănușii; FĂRĂ râsete cu voce.
- ✂️ Pe ecran / capturi: Pe telefon (doar 1:21,0 – 1:21,6, cât se vede ecranul), captura C27: cardul „🌙 Ziua de azi la grădiniță”, cu cele două întrebări și jocul de 5 minute „Ce lipsește?”. Text T16 „Seara”, sus-centru, mare, 1:21,0 – 1:23,0. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ana, Maria) sunt aceleași ca în foile lor de personaj
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] cele 5 obiecte: mănușă roșie, lingură de lemn, mașinuță fără marcă, măr, con de brad
- [ ] râd fără sunet, cu gura închisă

---

### CADRUL 28 · 1:24,0 – 1:27,8 (3,8 s) · „Acasă, aceeași temă”

**Pe scurt:** Pe covor, cu mama, Maria găsește în aplicația de acasă cardul „Azi la grădiniță”, cu aceeași temă de iarnă ca la grupă.  
**Zona sigură 9:16:** tableta și fața Mariei luminată albastru, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Iar cu sKOOLplay acasă, copilul găsește aceeași temă.” (1:24,0 – 1:27,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `maria.png`, `ana.png`, `decor-sufragerie.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `maria.png`, `ana.png`, `decor-sufragerie.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 28** (copiază tot blocul)
```text
START FRAME · SHOT 28 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Maria character sheet; 2) the Ana character sheet; 3) Ana's living-room plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's living room in the evening (match the attached living-room plate): a warm, cosy Romanian apartment living room; a light grey sofa with yellow cushions; a round soft rug; a low light-oak coffee table; a floor lamp with a warm fabric shade on the right; green plants; a window with a dark blue evening sky. No television, no framed photos with faces, no text. The five objects (red mitten, wooden spoon, unbranded toy car, apple, pine cone) have been moved to the edge of the coffee table.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Maria and Ana sit side by side on the round rug; a tablet leans against the low coffee table; Ana steadies it with her left hand; Maria's right index finger reaches toward the plain green screen.

CAMERA: 50 mm lens, camera height 70 cm, three-quarter from the front; the tablet screen at 20 degrees to the camera; start of a slow 10 cm push-in; f/2.8.

LIGHTING: evening floor lamp (3200 K) from the right; a soft cool-blue glow from the screen on Maria's face (the signature blue light, here without Kooli).

COLOUR GRADE: cosy evening: warm amber lamp tones (3200 K) against a deep blue window, cream and light grey, yellow cushion accents; soft contrast; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the tablet and Maria's face inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: wonder and connection between school and home.

MOUTHS: Maria: mouth closed, still smile. Ana: mouth closed, closed-lip smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, mother reading aloud, tablet brand.
```

**FINAL · cadrul 28** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 28 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Maria character sheet; 3) the Ana character sheet; 4) Ana's living-room plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Maria now turns to her mother with a big smile, Ana strokes her hair with her right hand, and the camera is 10 cm closer.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, Ana's living room in the evening (match the attached living-room plate): a warm, cosy Romanian apartment living room; a light grey sofa with yellow cushions; a round soft rug; a low light-oak coffee table; a floor lamp with a warm fabric shade on the right; green plants; a window with a dark blue evening sky. No television, no framed photos with faces, no text. The five objects (red mitten, wooden spoon, unbranded toy car, apple, pine cone) have been moved to the edge of the coffee table.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | ANA, Maria's mother (match the attached Ana character sheet exactly): 34-year-old Romanian woman, stylised 3D animated, wavy chestnut-brown shoulder-length hair, warm brown eyes, fair-olive skin, natural look with no strong make-up; a loose chunky sage-green sweater (#9CAF88), blue jeans, plain white sneakers; no jewellery, no logos.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Maria turns to her mother with a big closed-lip smile, a soft blue glow from the screen on her cheeks; Ana, still steadying the tablet with her left hand, strokes Maria's hair with her right hand, closed-lip smile. The screen stays plain green.

CAMERA: 50 mm, 70 cm, three-quarter from the front, end of the 10 cm push-in.

LIGHTING: evening floor lamp (3200 K) from the right; a soft cool-blue glow from the screen on Maria's face (the signature blue light, here without Kooli).

COLOUR GRADE: cosy evening: warm amber lamp tones (3200 K) against a deep blue window, cream and light grey, yellow cushion accents; soft contrast; no neon, no aggressive red.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the tablet and Maria's face inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: wonder and connection between school and home.

MOUTHS: Maria: mouth closed, big closed-lip smile. Ana: mouth closed, closed-lip smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, mother reading aloud, tablet brand.
```

**MIȘCARE (video) · cadrul 28** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 28 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.8 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.8 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 10 cm push-in over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: Maria taps the screen with her index finger
- 1.4 s: the soft blue glow of the screen grows on her cheeks; her eyes widen
- 2.0 s: Ana looks from the screen to Maria with raised eyebrows (reading silently, mouth closed); Maria taps one image
- 2.8 s: Maria turns to Ana with a big closed-lip smile; Ana strokes her head

TALKING: Nobody talks. Both keep their mouths closed the whole time; Ana does not read aloud.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR (R12): „Iar cu sKOOLplay acasă, copilul găsește aceeași temă.” (1:24,0 – 1:27,4). Pronunție: „Skul-plei”.
- 🎵 Muzică și efecte: 1:24,6 clic moale; 1:26,0 clopoțel moale de răspuns bun; pian + celestă.
- ✂️ Pe ecran / capturi: Pe tabletă, captura C28 din aplicația de acasă (3–6 ani): cardul „Azi la grădiniță” cu tema săptămânii „❄️ Iarna”, apoi jocul zilei. Eticheta T17 „Azi la grădiniță”, pastilă jos-centru, 1:24,8 – 1:27,4. Poți întări la montaj lumina albastră de pe obrajii Mariei. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Maria, Ana) sunt aceleași ca în foile lor de personaj
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] Ana nu citește cu voce tare (buze nemișcate)

---

### CADRUL 29 · 1:27,8 – 1:30,8 (3,0 s) · „A doua zi, 7:45: biroul gol, Ioana pe covor”

**Pe scurt:** A doua zi la 7:45: biroul Ioanei e gol; ea stă pe covor cu copiii și o carte; Doina zâmbește din ușă.  
**Zona sigură 9:16:** Ioana pe covor, între copii, în centru; Doina în ușă, sus-dreapta zonei sigure.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „Mai puține hârtii. Mai mult timp pentru copii.” (1:28,0 – 1:31,6; se termină în cadrul 30)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `ioana.png`, `maria.png`, `doina.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `ioana.png`, `maria.png`, `doina.png`, `grupa.png`, `decor-sala-usa-birou.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 29** (copiază tot blocul)
```text
START FRAME · SHOT 29 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the Maria character sheet; 3) the Doina character sheet; 4) the group lineup sheet (sixteen children); 5) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is completely empty except a white mug and a tablet lying face down. An open picture book with no title.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (first frame of the shot): Bright winter morning, snow outside. In the foreground the teacher's desk, completely empty except a white mug and a tablet lying face down; the round wall clock with no numbers shows 7:45 (minute hand at the 9 o'clock position, hour hand three quarters of the way from 7 to 8). Beyond the desk, on the carpet, Ioana sits cross-legged in a circle of the sixteen children with an open picture book (no title) on her knees; the children lean toward the book; Maria sits right next to her. The doorway on the right is still empty.

CAMERA: 35 mm lens, camera height 1 m, from behind Ioana's desk looking toward the carpet; focus on the empty desk in the foreground (the carpet soft), start of a rack focus and a slow 15 cm dolly-in.

LIGHTING: bright morning daylight (5600 K), sunlight falling across the carpet from the left windows; warm ceiling lights (4000 K).

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana in the circle of children (centre); the doorway in the upper right of the safe strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: the payoff: time for the children.

MOUTHS: Ioana: mouth closed. All children: mouths closed, still smiles. Maria: mouth closed, smiling.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, laughing with open mouths, paper stacks, folders on the desk, numbers on the clock.
```

**FINAL · cadrul 29** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 29 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the Ioana character sheet; 3) the Maria character sheet; 4) the Doina character sheet; 5) the group lineup sheet (sixteen children); 6) the group-room plate (view toward the door and the teacher's desk). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: the focus is now on the carpet, Ioana laughs silently holding a wooden block a child gave her, Maria leans her head on her shoulder, Doina stands in the doorway on the right, and the camera is 15 cm closer.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree. The teacher's desk is completely empty except a white mug and a tablet lying face down. An open picture book with no title.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: the blue flame mascot does NOT appear in this image. No mascot, no cartoon character of any kind.

THIS EXACT MOMENT (last frame of the shot): Focus on the carpet: Ioana laughs silently (raised shoulders, squinting eyes, mouth closed), holding a wooden block that the boy with curly brown hair in the teal sweatshirt has just given her; Maria leans her head on Ioana's shoulder. In the doorway on the right, Doina leans on the door frame holding a mug, smiling with closed lips and nodding slowly. The empty desk is now soft in the foreground.

CAMERA: 35 mm, 1 m, from behind the desk, end of the rack focus (sharp on the carpet) and of the 15 cm dolly-in.

LIGHTING: bright morning daylight (5600 K), sunlight falling across the carpet from the left windows; warm ceiling lights (4000 K).

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep Ioana in the circle of children (centre); the doorway in the upper right of the safe strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: the payoff: time for the children.

MOUTHS: Ioana: mouth closed, laughing silently. Maria: mouth closed. All children: mouths closed. Doina: mouth closed, closed-lip smile.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli, blue flame mascot, any mascot or cartoon character, laughing with open mouths, paper stacks, folders on the desk, numbers on the clock.
```

**MIȘCARE (video) · cadrul 29** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 29 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Rack focus from the empty desk to the carpet at 0.6 s; slow 15 cm dolly-in over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.6 s: the focus shifts from the empty desk to the carpet
- 1.4 s: a boy (curly brown hair, teal sweatshirt) hands Ioana a wooden block; she takes it and laughs silently (shoulders up, eyes squinting, mouth closed); Maria leans her head on her shoulder
- 2.2 s: Doina appears in the doorway on the right with a mug, stops, leans on the door frame, smiles with closed lips and nods slowly

TALKING: Nobody talks. All humans keep their mouths closed the whole time; the laughter is silent.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R13: „Mai puține hârtii. Mai mult timp pentru copii.” (1:28,0 – 1:31,6; se termină în cadrul 30).
- 🎵 Muzică și efecte: 1:27,8 muzica: tema întreagă (pian, ukulele, xilofon, palme).
- ✂️ Pe ecran / capturi: Text T18 „A doua zi, 7:45”, sus-centru, mare, 1:27,9 – 1:29,6. Tăietură simplă.

**Verifică înainte să mergi mai departe:**
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip
- [ ] fețele și hainele (Ioana, Maria, Doina, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] dacă se vede fața Doinei: ochelarii pe lănțișor, părul scurt grizonat, sacoul bleumarin
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine
- [ ] biroul gol (simetria cu cadrul 01), ceasul la 7:45
- [ ] Doina în ușă, aceeași ca în birou

---

### CADRUL 30 · 1:30,8 – 1:33,6 (2,8 s) · „Hai la joacă!”

**Pe scurt:** Din tableta de pe covor iese Kooli în mijlocul cercului și strigă vesel „Hai la joacă!”; copiii și Ioana ridică brațele.  
**Zona sigură 9:16:** Kooli pe covor, în centru, cu copiii în jur.  
**Cine vorbește:** KOOLI (în cadru)  
**Replica exactă:** KOOLI: „Hai la joacă!” (1:32,0 – 1:33,4)  
**Buzele care se mișcă:** Kooli (doar pe replica lui)  
**Atașează la START (în ordinea asta):** `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `ioana.png`, `maria.png`, `grupa.png`, `decor-sala-perete.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

> La START nu atașa `kooli.png`: Kooli încă nu se vede (doar scânteile). Îl atașezi la FINAL.

**START · cadrul 30** (copiază tot blocul)
```text
START FRAME · SHOT 30 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the Ioana character sheet; 2) the Maria character sheet; 3) the group lineup sheet (sixteen children); 4) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI: not visible yet in this frame; only the swirl of blue and yellow sparkles where he is about to appear. Do not draw him or any other character in this frame.

THIS EXACT MOMENT (first frame of the shot): Low shot inside the circle of sixteen children sitting on the two-coloured carpet in bright morning light. Ioana sits cross-legged among them. A tablet lies on the carpet next to her, screen up, the plain green screen glowing, and a swirl of blue and yellow sparkles bursts out of it. The children lean back slightly with wide eyes and closed mouths; Maria is next to Ioana. Doina stands blurred in the doorway in the background.

CAMERA: 28 mm lens, camera height 70 cm, inside the circle, with the centre of the circle (where Kooli will appear) in the middle of the frame; start of a slow 10-degree arc to the right; f/4.

LIGHTING: bright morning daylight (5600 K) from the left; the sparkles add brief yellow and blue light on the children's faces.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the centre of the circle (Kooli's spot) with the children around it inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: joyful burst: let's play.

MOUTHS: Kooli: not visible yet. Ioana: mouth closed, laughing silently. All children: mouths closed, wide eyes. Maria: mouth closed. Doina (blurred): mouth closed.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli fully visible, any mascot or cartoon character, children cheering with open mouths, teacher's lips moving.
```

**FINAL · cadrul 30** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 30 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the Ioana character sheet; 5) the Maria character sheet; 6) the group lineup sheet (sixteen children); 7) the group-room plate (view toward the projection wall). Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Kooli floats in the middle of the circle with both arms up, the children stand with their arms raised, Ioana raises her arms, and the camera has arced 10 degrees to the right.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, the kindergarten group room (match the attached room plate): a bright, warm Romanian kindergarten group room for 5-6 year olds with small light-oak furniture (#D9B98C) and warm light parquet; a large soft rectangular carpet in the middle with pastel circles and triangles, split down the middle into an ochre-honey half (#E0A84A) on the left and a cream half (#F4EBDD) on the right as seen when facing the back wall; low shelves with natural wooden blocks; white paper snowflakes with no writing hanging on threads from the ceiling; three tall windows on the left wall showing a snowy garden; the back wall is a large plain matte white projection wall with a small plain white projector without any logo mounted on the ceiling in front of it (the projected area is a 2.4 x 1.35 m rectangle whose bottom edge is 40 cm above the floor, low enough for children to touch); the door to the hallway is on the right wall near the back, with a round wall clock with no numbers (only dots) above it; the teacher's light-oak desk with a desk lamp and a green plant stands in the back-right corner next to the door; low snack tables with tiny chairs stand along the windows; a block-building corner and a toy-kitchen role-play corner. No posters with text, no alphabet charts, no flags, no religious items, no Christmas tree.

SCREENS: every device screen or projected image is a plain bright green screen for compositing (chroma green #00B140), flat and evenly lit, no text, no UI, no icons, no reflections, no glare.

CHARACTERS IN FRAME: IOANA, the kindergarten teacher (match the attached Ioana character sheet exactly): 29-year-old Romanian woman, stylised 3D animated, kind oval face, fair skin, soft blond hair in a loose messy bun with a few loose strands, thin silver oval glasses, grey-green eyes, natural look with no strong make-up; a light lilac knitted cardigan (#C8B6E2) over a plain white top, a plain white clip-on name badge with nothing written on it, plain dark grey trousers, soft tan flat shoes; no jewellery. | MARIA, a 5-year-old girl (match the attached Maria character sheet exactly): stylised 3D animated, two chestnut-brown pigtails with small plain yellow hair ties and a straight fringe, round rosy cheeks, big brown eyes, fair skin; a yellow dress with white polka dots, blue tights, small plain white indoor shoes. | DOINA, the kindergarten director (match the attached Doina character sheet exactly): 48-year-old Romanian woman, stylised 3D animated, short neat grey-streaked (salt-and-pepper) hair, warm confident face with fine smile lines, fair skin, reading glasses with thin tortoiseshell rectangular frames on a fine silver chain around her neck; a tailored navy-blue blazer (#1F2A44) over a plain white blouse, dark navy trousers, low black shoes; no brooch, no jewellery, no logos. | THE GROUP (match the attached group lineup sheet exactly): sixteen Romanian children aged 5-6, stylised 3D animated, with varied fair, olive and light-brown skin tones: Maria (the girl in the yellow polka-dot dress) and Luca (the boy in the orange t-shirt), the BOY IN THE RED HOODIE (from the attached group sheet): 5 years old, light-brown hair, a plain red hoodie with nothing printed on it, grey trousers, the GIRL IN THE GREEN SWEATER (from the attached group sheet): 5 years old, dark-blonde shoulder-length hair, a plain green sweater, navy leggings, and twelve others: a girl with a short black bob in a pink sweater and grey leggings; a boy with curly brown hair in a teal sweatshirt and navy trousers; a girl with a long blond braid in a light-blue dress over white tights; a boy with light-brown hair in a mustard-yellow sweater and brown corduroys; a girl with dark curly hair in a puff in a coral t-shirt and a denim skirt; a boy with a short blond buzz cut in a navy long-sleeved top and grey trousers; a girl with auburn hair and a plain headband in a purple sweater; a boy with dark hair and small round glasses in a light-green sweater; a girl with long brown hair in a cherry-pink cardigan over a white top; a boy with black wavy hair in a sky-blue hoodie; a girl with light-brown hair in two little buns in a peach dress; a boy with red-brown hair in a grey sweater with teal sleeves. Every child wears plain colourful clothes with no writing, prints or logos and plain indoor shoes.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (last frame of the shot): Kooli (45 cm, exactly as the reference) floats just above the carpet in the middle of the circle with both arms up, mouth closed in a big smile, his flame tips a little taller. The children stand with arms raised and closed-lip smiles; Ioana, still sitting, raises her arms laughing silently with her mouth closed; Kooli's soft blue light on their faces. Doina blurred in the doorway, smiling with closed lips.

CAMERA: 28 mm, 70 cm, inside the circle, end of the 10-degree arc to the right.

LIGHTING: bright morning daylight (5600 K); Kooli's signature soft blue light on the cheeks of the children and of Ioana.

COLOUR GRADE: warm, clean and friendly; light-oak wood and cream base tones with accents of royal blue (#1E4FD8) and golden yellow (#FFC21A); gentle saturation, soft highlights, clean blacks; no neon, no aggressive red, no teal-orange look.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the centre of the circle (Kooli's spot) with the children around it inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: joyful burst: let's play.

MOUTHS: Kooli: mouth closed in a big smile (he has finished his line). Ioana: mouth closed, laughing silently; not talking. All children: mouths closed. Maria: mouth closed. Doina: mouth closed.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, children cheering with open mouths, teacher's lips moving.
```

**MIȘCARE (video) · cadrul 30** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 30 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.8 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.8 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Slow 10-degree arc to the right over the whole shot.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: the tablet lying on the carpet lights up
- 0.2 s: a swirl of blue and yellow sparkles bursts out of the screen for 0.6 s; the children lean back a little, wide eyes, mouths closed
- 0.8 s: Kooli is on the carpet in the middle of the circle, floating 2-3 cm above it; he turns to the children; flame tips flicker
- 1.2 s: Kooli raises both arms and says his line with a small jump
- 1.8 s: the children stand up with arms raised and jump once, mouths closed; Ioana laughs silently and raises her arms
- 2.6 s: Kooli finishes; mouth closed in a big smile; his flame rises a little

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Only Kooli talks, from 1.2 s to 2.6 s (his mouth moves only then). All humans keep their mouths closed the whole time: no cheering with open mouths.

MOUTH RULE: Only Kooli's mouth moves. All humans keep their mouths closed and still; nobody else is talking.

All humans keep their mouths closed the whole time: no lip movement, no speaking gestures, no singing, no open-mouthed laughing.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: KOOLI R14: „Hai la joacă!” 1:32,0 – 1:33,4. Lip-sync DOAR pe fața lui Kooli. (Naratorul R13 se termină la 1:31,6.)
- 🎵 Muzică și efecte: 1:31,0 „sclipit”; 1:32,6 bufnet moale de sărituri; muzica la −12 dB sub voce.
- ✂️ Pe ecran / capturi: Fără text. La 1:33,6, trecere „vârtej de scântei” spre cadrul 31.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] în clip DOAR Kooli mișcă gura (și doar cât spune replica); toți oamenii au gura închisă tot timpul
- [ ] fețele și hainele (Ioana, Maria, copiii din grupă) sunt aceleași ca în foile lor de personaj
- [ ] dacă se vede fața Ioanei: ochelarii subțiri argintii, cocul blond, cardiganul mov deschis cu ecusonul alb fără scris
- [ ] ecranele sunt verde plin, fără text, fără reflexii
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] Kooli iese din TABLETA de pe covor
- [ ] nu mișcă nimeni buzele în afară de Kooli

---

### CADRUL 31 · 1:33,6 – 1:36,6 (3,0 s) · „Sigla”

**Pe scurt:** Fundal crem cu fulgi de hârtie; Kooli apare din vârtej, face cu mâna și prezintă locul în care montajul pune sigla sKOOLplay.  
**Zona sigură 9:16:** sigla și Kooli, în centru (în 9:16, sigla sus, Kooli dedesubt).  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** „sKOOLplay. Grădinița și casa, în același pas.” (1:34,0 – ~1:38,0; se termină în cadrul 32) — replica nouă, fără „de la sKOOLvers” (cerința lui Flavian)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** `decor-fundal-final.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `decor-fundal-final.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

> La START nu atașa `kooli.png`: Kooli încă nu se vede (doar scânteile). Îl atașezi la FINAL.

**START · cadrul 31** (copiază tot blocul)
```text
START FRAME · SHOT 31 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the end-card background plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, end-card background (match the attached end-card plate): a warm cream (#F4EBDD) seamless background with a soft light-blue (#7FD3FF) gradient toward the edges and a few white paper snowflakes floating slowly; no floor line, no objects, no text, no logos.

CHARACTERS IN FRAME: no humans in this image.

KOOLI: not visible yet in this frame; only the swirl of blue and yellow sparkles where he is about to appear. Do not draw him or any other character in this frame.

THIS EXACT MOMENT (first frame of the shot): A clean end-card: the cream background with soft light-blue edges and a few paper snowflakes floating; in the centre a swirl of blue and yellow sparkles is gathering (Kooli is not yet visible). The area left of centre is completely empty (the logo is added in editing).

CAMERA: 50 mm lens, frontal, at Kooli's eye level (about 35 cm above his floating height); static.

LIGHTING: soft frontal studio light (5000 K), even and bright; a light-blue rim will outline Kooli's flame.

COLOUR GRADE: clean, bright and warm; cream background, royal blue and golden yellow of Kooli; soft contrast; no neon.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the empty logo area left of centre and Kooli's spot right of centre, both inside the central strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: warm, clean sign-off.

MOUTHS: No humans in this shot. Kooli: not visible yet.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli fully visible, any mascot or cartoon character, Kooli talking, open mouth on Kooli, humans, any logo or text generated in the image.
```

**FINAL · cadrul 31** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 31 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the end-card background plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Kooli now floats right of centre and presents the empty area on the left with his open left hand.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, end-card background (match the attached end-card plate): a warm cream (#F4EBDD) seamless background with a soft light-blue (#7FD3FF) gradient toward the edges and a few white paper snowflakes floating slowly; no floor line, no objects, no text, no logos.

CHARACTERS IN FRAME: no humans in this image.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (last frame of the shot): Kooli (exactly as the reference) floats right of centre, turned slightly to the left, presenting the empty area on the left with his open left gloved hand like a friendly presenter, mouth closed in a smile, flame tips flickering; a light-blue rim light outlines his flame. The left area stays completely empty (no text, no logos).

CAMERA: 50 mm, frontal, at Kooli's eye level; static.

LIGHTING: soft frontal studio light (5000 K), even and bright; a light-blue rim will outline Kooli's flame.

COLOUR GRADE: clean, bright and warm; cream background, royal blue and golden yellow of Kooli; soft contrast; no neon.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the empty logo area left of centre and Kooli's spot right of centre, both inside the central strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: warm, clean sign-off.

MOUTHS: Kooli: mouth closed in a smile; he does not talk (the narrator speaks). No humans in this shot.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, Kooli talking, open mouth on Kooli, humans, any logo or text generated in the image.
```

**MIȘCARE (video) · cadrul 31** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 31 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 3.0 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 3.0 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.0 s: the sparkle swirl coming from shot 30 gathers in the centre
- 0.4 s: Kooli appears from the swirl, right of centre, floating; he waves at the camera with his right hand; mouth closed in a smile
- 0.6 s: (in editing) the sKOOLplay logo pops in left of centre; leave that area empty
- 2.0 s: Kooli presents the empty left area with his open left hand, like a presenter; mouth closed

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Nobody talks on screen: Kooli keeps his mouth closed in a smile the whole time (the narrator is added later). No humans.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

No humans in this clip.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR R15 (nouă): „sKOOLplay. Grădinița și casa, în același pas.” începe la 1:34,0 (pauză scurtă după „sKOOLplay”). Pronunție: „Skul-plei”.
- 🎵 Muzică și efecte: 1:33,6 „sclipit”; 1:34,2 un „pop” moale la apariția siglei sKOOLplay; muzica crește ușor spre final.
- ✂️ Pe ecran / capturi: Sigla sKOOLplay (fișierul oficial docs/reclame/referinte/sigla-skoolplay.png, nu generată), la 1:34,2, în stânga centrului, cu o mică săltare. FĂRĂ sigla sKOOLvers (cerința lui Flavian). Tăietură simplă spre cadrul 32.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip (nici Kooli)
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] zona din stânga e complet goală (sigla vine la montaj)
- [ ] Kooli nu mișcă gura

---

### CADRUL 32 · 1:36,6 – 1:39,0 (2,4 s) · „Promisiunea”

**Pe scurt:** Aceeași compoziție: sub siglă apare „Fără reclame, fără străini”; Kooli face o plecăciune și salută.  
**Zona sigură 9:16:** sigla, promisiunea și Kooli, în centru.  
**Cine vorbește:** NARATOR (din afara cadrului)  
**Replica exactă:** (sfârșitul R15) „…în același pas.” (se termină pe la 1:38,0, cel târziu 1:38,4)  
**Buzele care se mișcă:** nimeni  
**Atașează la START (în ordinea asta):** FINAL-ul aprobat al cadrului 31, `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `decor-fundal-final.png`  
**Atașează la FINAL:** START-ul aprobat al acestui cadru, apoi `docs/reclame/referinte/kooli.png`, `kooli-360.png` (foaia de rotație a lui Kooli, pasul 1.3), `decor-fundal-final.png`  
**Atașează la MIȘCARE (video):** imaginea START aprobată ca primul cadru și imaginea FINAL aprobată ca ultimul cadru.

**START · cadrul 32** (copiază tot blocul)
```text
START FRAME · SHOT 32 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved FINAL frame of shot 31 (copy its composition exactly); 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the end-card background plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, end-card background (match the attached end-card plate): a warm cream (#F4EBDD) seamless background with a soft light-blue (#7FD3FF) gradient toward the edges and a few white paper snowflakes floating slowly; no floor line, no objects, no text, no logos.

CHARACTERS IN FRAME: no humans in this image.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (first frame of the shot): Exactly the composition of the FINAL frame of shot 31 (attached): Kooli floats right of centre, turned slightly left, mouth closed in a smile, his hand lowered to his side; the area left of centre is completely empty (logo and line of text are added in editing).

CAMERA: 50 mm lens, frontal, at Kooli's eye level; static (identical to shot 31).

LIGHTING: soft frontal studio light (5000 K); light-blue rim on Kooli's flame.

COLOUR GRADE: clean, bright and warm; cream background, royal blue and golden yellow of Kooli; soft contrast; no neon.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the empty logo-and-text area left of centre and Kooli right of centre, both inside the central strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: warm promise, calm ending.

MOUTHS: No humans in this shot. Kooli: mouth closed in a smile; he does not talk.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, Kooli talking, open mouth on Kooli, humans, web address, any logo or text generated in the image.
```

**FINAL · cadrul 32** (copiază tot blocul; atașează întâi START-ul aprobat)
```text
FINAL FRAME · SHOT 32 of 32 · kindergarten ad "A day with Ioana" · Reply only with the image, no text.

Attached references, in this order: 1) the approved START frame of this shot; 2) the official Kooli reference image; 3) the Kooli turnaround sheet; 4) the end-card background plate. Copy faces, hair, glasses, clothes, proportions, Kooli's design and the set exactly from them; never redesign.

Keep everything identical to the attached START image (same set, same people, same faces, hair and clothes, same props, same lens, same light and colour) except: Kooli now waves his right gloved hand at the camera.

STYLE: a single still frame from a modern 3D animated family feature film, feature-film quality: soft rounded appealing shapes, stylised proportions (slightly larger heads, big expressive eyes, simplified clean hands), physically based materials, soft global illumination, gentle ambient occlusion, subtle subsurface scattering on skin, soft filmic contrast, gentle depth of field. Not photorealistic, no outlines, no cel shading, not a 2D drawing. Landscape 16:9 (1920x1080).

SET, end-card background (match the attached end-card plate): a warm cream (#F4EBDD) seamless background with a soft light-blue (#7FD3FF) gradient toward the edges and a few white paper snowflakes floating slowly; no floor line, no objects, no text, no logos.

CHARACTERS IN FRAME: no humans in this image.

KOOLI, the mascot (copy the attached Kooli reference exactly; it overrides any other description): a 45 cm tall friendly cartoon character shaped like a round teardrop flame; glossy royal-blue body (#1E4FD8) with the soft sheen of a squishy rubber toy and lighter-blue highlights; the top of his head rises into three curved flame tongues that sweep up and back toward his right side (the viewer's left when he faces camera), the tallest one curling at its tip, all edged with a thin glowing light-blue outline (#7FD3FF); round thick golden-yellow glasses (#FFC21A) whose arms disappear into the sides of his head; big round blue eyes with black pupils and two white catch-lights each, small dark-blue eyebrows; a wide friendly smile with a pink tongue (closed smile when he is not speaking); the word "Kooli" in yellow handwritten script (#FFC21A) with a swoosh underline across his belly (the only lettering allowed in the whole image); a small gold shield-shaped badge on HIS LEFT chest, which is on the VIEWER'S RIGHT when he faces camera, just above the "Kooli" lettering; short blue arms ending in blue cartoon gloves with four fingers (three fingers and a thumb) and yellow cuffs at the wrists; short blue legs in blue sneakers with yellow soles and yellow laces. No hair, no ears, no nose, no clothes, no sharp teeth, no eyelashes, no bow, no cape. He is not real fire: no burning, no smoke, no heat haze. Always exactly 45 cm tall (up to a standing 5-year-old's waist, up to an adult's knee); his flame tips always flicker gently.

THIS EXACT MOMENT (last frame of the shot): Kooli, right of centre, waves his right gloved hand at the camera with a closed-mouth smile, flame tips flickering; the left area stays completely empty (no text, no logos).

CAMERA: 50 mm, frontal, at Kooli's eye level; static.

LIGHTING: soft frontal studio light (5000 K); light-blue rim on Kooli's flame.

COLOUR GRADE: clean, bright and warm; cream background, royal blue and golden yellow of Kooli; soft contrast; no neon.

COMPOSITION: 16:9 frame; the vertical 9:16 safe area is the central strip 608 px wide (x = 656 to 1264 on a 1920 px wide frame): keep the empty logo-and-text area left of centre and Kooli right of centre, both inside the central strip inside that strip; nothing essential in the outer left and right bands; comfortable headroom.

MOOD: warm promise, calm ending.

MOUTHS: Kooli: mouth closed in a smile. No humans in this shot.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

AVOID: humans talking, open mouths on humans, lip movement on humans, visible teeth on humans, singing, shouting, speaking gestures, extra fingers, six fingers, fused or deformed hands, text, letters, words, numbers, subtitles, captions, watermark, signature, logos, brand names, brand marks on devices or clothes, writing or prints on clothes, UI or icons on screens, screen reflections, religious symbols, Christmas tree, flags, rankings, podium, trophy, scoreboard, money, blood, injury, danger, crying children, scary faces, real fire, smoke, photorealistic people, real celebrities, uncanny faces, style change, Kooli with five fingers, Kooli with ears, nose, hair, eyelashes, bow, cape or clothes, Kooli's badge on the viewer's left, missing badge, missing glasses, missing "Kooli" lettering, wrong Kooli colours, Kooli bigger or smaller than 45 cm, flame tips different from the reference, Kooli burning or smoking, Kooli talking, Kooli's mouth open, Kooli talking, open mouth on Kooli, humans, web address, any logo or text generated in the image.
```

**MIȘCARE (video) · cadrul 32** (pentru Veo sau Kling, cu START ca prim cadru și FINAL ca ultim cadru)
```text
IMAGE-TO-VIDEO · SHOT 32 of 32 · first frame = the attached START image, last frame = the attached FINAL image.

DURATION: 2.4 seconds of action. If the model's shortest clip is longer, keep this pacing and let the last frame hold; the editor trims the clip to exactly 2.4 s.

LOOK: keep exactly the look of the two frames: the same 3D animated family-film style, the same faces, hair, clothes, set, light and colours from the first to the last frame; smooth, natural, appealing animation; no morphing, no flicker, no new characters or objects, no text appearing.

CAMERA: Static camera.

ACTION, BEAT BY BEAT (seconds from the start of the clip):
- 0.8 s: (in editing) the line „Fără reclame, fără străini” appears under the logo; leave that area empty
- 1.0 s: Kooli gives a small 15-degree bow and straightens up
- 1.4 s: he waves at the camera with his right hand
- 1.8 s: he stays still, smiling; only his flame tips flicker

KOOLI WHILE ON SCREEN: exactly 45 cm tall, floating 2-3 cm above the ground, his flame tips flickering gently all the time like a soft flame; gold shield badge always on his left chest (the viewer's right when he faces camera); four-fingered blue gloves with yellow cuffs; he never grows, shrinks or changes design.

TALKING: Nobody talks on screen: Kooli keeps his mouth closed the whole time. No humans.

MOUTH RULE: Nobody in the frame is talking; all mouths are closed.

No humans in this clip.

SOUND: none needed; voice, music and sound effects are added later in editing. Mute any generated audio. No subtitles, no captions, no text.
```

**Pentru montaj:**
- 🔊 Vocea: NARATOR: sfârșitul R15 („…în același pas.”), terminat pe la 1:38,0 (cel târziu 1:38,4). Kooli tace.
- 🎵 Muzică și efecte: 1:38,4 nota finală de xilofon, care se stinge la 1:39,0.
- ✂️ Pe ecran / capturi: Textul T22 „Fără reclame, fără străini” (40 px, albastru #1E4FD8) sub siglă, de la 1:37,4 la 1:39,0. Sigla sKOOLplay rămâne. Fără sKOOLvers, fără adresă web, fără „45 de zile gratuit”.

**Verifică înainte să mergi mai departe:**
- [ ] Kooli seamănă cu `kooli.png`: insigna aurie e pe pieptul LUI stâng (în dreapta ta când te privește), deasupra scrisului „Kooli”
- [ ] vârfurile flăcării: trei limbi curbate spre stânga imaginii (ca în referință), cu contur albastru-deschis luminos
- [ ] ochelari rotunzi galben-aurii, ochi albaștri, mănuși cu 4 degete și manșete galbene, teniși cu talpă și șireturi galbene
- [ ] Kooli are 45 cm (cât un copil de 5 ani până la mijloc); fără urechi, nas, păr, haine; nu arde, nu fumegă
- [ ] nimeni nu mișcă gura, nici în START, nici în FINAL, nici în clip (nici Kooli)
- [ ] nicio literă, cifră, siglă sau marcă generată în imagine (în afară de „Kooli” de pe burta lui)
- [ ] compoziția identică cu finalul cadrului 31
- [ ] nicio adresă web, niciun preț

---

## 4. Vocea și sunetul

### 4.1 Scriptul vocii, complet

| # | Timp | Cine | Replica exactă | Cadre |
|---|---|---|---|---|
| R01 | 0:00,8 – 0:08,2 | NARATOR | „Șapte și patruzeci și cinci. Optsprezece copii, un registru, un meniu, o planificare… și doar două mâini.” | 01–03 |
| R02 | 0:08,8 – 0:15,0 | NARATOR | „Prezența: «Toți prezenți», două atingeri, salvat. Părinții primesc vestea că cei mici au ajuns.” | 04–06 |
| R03 | 0:15,8 – 0:21,0 | NARATOR | „Dacă un copil e alergic la meniul de azi, aplicația vă atenționează.” | 07–08 |
| R04 | 0:21,6 – 0:29,0 | NARATOR | „Planificarea pe tot anul: treizeci și șase de săptămâni, pe teme și domenii, cu activități gata scrise.” | 09–10 |
| R05 | 0:29,6 – 0:34,4 | NARATOR | „La activitate, jocul grupei pe videoproiector: toată grupa sau două echipe.” | 11–12 |
| R06 | 0:36,0 – 0:38,6 | **KOOLI (în cadru)** | „Ursuleți, Iepurași… ascultați-o pe doamna Ioana!” | 13 |
| R07 | 0:39,2 – 0:44,8 | NARATOR | „Dumneavoastră citiți, copiii aleg. Fără cronometru, fără învinși: la final, aplauze pentru toți.” | 14–15 |
| R08 | 0:45,4 – 0:46,8 | **KOOLI (în cadru)** | „Bravo, tuturor!” | 16 |
| R09 | 0:47,4 – 0:53,8 | NARATOR | „Apoi, piese de construit: fișe pe vârste, pe măsuțe sau pas cu pas pe tablă.” | 17–18 |
| R10 | 0:54,4 – 1:06,6 | NARATOR | „Raportul de seară, în câteva minute: atingeți cum a fost ziua, iar aplicația vă propune rândurile pentru părinți: două întrebări și un joc pentru acasă. Citiți, schimbați, trimiteți.” | 19–22 |
| R11 | 1:07,2 – 1:20,4 | NARATOR | „În birou: porțiile pentru mâine, hrana pe lună cu absențele reportate, pontajul. La privat: taxa, opționalele, situația de plată. Iar părinții văd singuri cât au de plată.” | 23–26 |
| R12 | 1:21,0 – 1:27,4 | NARATOR | „Seara, părintele știe ce să întrebe. Iar cu sKOOLplay acasă, copilul găsește aceeași temă.” | 27–28 |
| R13 | 1:28,0 – 1:31,6 | NARATOR | „Mai puține hârtii. Mai mult timp pentru copii.” | 29–30 |
| R14 | 1:32,0 – 1:33,4 | **KOOLI (în cadru)** | „Hai la joacă!” | 30 |
| R15 | 1:34,0 – ~1:38,0 | NARATOR | „sKOOLplay. Grădinița și casa, în același pas.” (**schimbată**: scriptul avea „sKOOLplay, de la sKOOLvers. …”; fără sKOOLvers, la cererea lui Flavian) | 31–32 |

Numărătoarea: NARATOR 183 de cuvinte (186 în script, minus „de la sKOOLvers”), KOOLI 11 cuvinte; 194 de cuvinte. Reclama rămâne de **99,0 s**.

Împărțirea replicilor lungi (pentru așezarea vocii pe imagine):
- R10: „Raportul de seară, în câteva minute:” 0:54,4–0:57,0 · „atingeți cum a fost ziua,” 0:57,4–0:59,4 · „iar aplicația vă propune rândurile pentru părinți:” 0:59,8–1:02,4 · „două întrebări și un joc pentru acasă.” 1:02,6–1:04,6 · „Citiți, schimbați, trimiteți.” 1:04,8–1:06,6.
- R11: „În birou: porțiile pentru mâine,” 1:07,2–1:09,4 · „hrana pe lună cu absențele reportate, pontajul.” 1:09,8–1:12,8 · „La privat: taxa, opționalele, situația de plată.” 1:13,4–1:16,8 · „Iar părinții văd singuri cât au de plată.” 1:17,2–1:20,4.
- R12: „Seara, părintele știe ce să întrebe.” 1:21,0–1:23,6 · „Iar cu sKOOLplay acasă, copilul găsește aceeași temă.” 1:24,0–1:27,4.
- R15 (nouă): „sKOOLplay.” 1:34,0–1:34,8 · pauză · „Grădinița și casa, în același pas.” 1:35,4–1:38,0 (rar, cald; cel târziu 1:38,4, înainte de nota finală).

### 4.2 Regia vocilor

- **Naratorul:** bărbat, ~45 de ani, cald, calm, de încredere, ca un director cu experiență care îi spune unei colege „uite cum se poate”. Rar (~2,0 cuvinte pe secundă), fără ton de vânzător. Nu apare niciodată în imagine. **Altă voce decât a lui Kooli** (nu Geo): una matură, aleasă din bibliotecă.
- **Kooli:** hotărârea lui Flavian (30.12.2026): **vocea Geo**, vocea de băiat din povești (ElevenLabs, id `flT7eoDJclYSobTEQL4e`, setările din `server/kooli-voci.json`: stability 0,5, similarity 0,75, style 0, speed 0,95). Caldă, jucăușă; rar și clar.
- **Pronunție** (scrie așa în ElevenLabs, nu în textul de pe ecran): „sKOOLplay” → „Skul-plei”; „Kooli” → „Kuli”; „7:45” → „Șapte și patruzeci și cinci”.
- Înregistrezi fiecare replică separat (R01 … R15), cu 0,5 s de liniște la capete; alegi varianta cea mai caldă.

### 4.3 Lip-sync

Doar în cadrele **13** (R06), **16** (R08) și **30** (R14), doar pe fața lui Kooli. Folosești o unealtă de lip-sync care lucrează pe o zonă aleasă (mască pe gura lui Kooli). După lip-sync verifici că niciun om din cadru nu mișcă buzele.

### 4.4 Muzica

Bibliotecă fără drepturi, **92 BPM**, sub voce la **−12 dB**: 0:00,0 pian + ukulele, dimineață liniștită · 0:29,4 intră xilofonul și bătăile din palme (jocul) · 0:47,4 rămâne ukulele vesel (construim) · 0:54,2 pian moale, după-amiaza · 1:07,0 același pian, puțin mai sus · 1:21,0 cald, seara (pian + celestă) · 1:27,8 tema întreagă, toate instrumentele · 1:38,4 nota finală de xilofon, care se stinge la 1:39,0.

### 4.5 Efectele, cadru cu cadru

**Fără râsete sau voci de copii** pe banda de sunet în cadrele cu copii (copiii au gura închisă). Fără tonuri de apel de marcă.

- **Cadrul 01** (0:00,0 – 0:03,2): 0:00,0 pornește muzica (pian + ukulele, foarte încet); ticăitul ceasului; 0:00,4 clanța ușii; 0:01,8 clic de întrerupător și un bâzâit scurt, cald, de lampă.
- **Cadrul 02** (0:03,2 – 0:06,2): 0:03,8 foșnet de hârtie; 0:04,0 foaia care cade (fâșâit moale); muzica continuă la −12 dB.
- **Cadrul 03** (0:06,2 – 0:08,6): 0:06,4 pași mici de copii pe parchet, foarte încet; 0:06,8 foșnet de dosare care alunecă; 0:08,0 clic moale de pornire a tabletei.
- **Cadrul 04** (0:08,6 – 0:11,6): 4 clicuri moi la 0:09,0 / 0:09,8 / 0:10,4 / 0:11,0; la 0:11,0 un „tic” mai luminos de salvare.
- **Cadrul 05** (0:11,6 – 0:13,6): clinchet discret de cuburi de lemn; muzica continuă. Fără voci și fără râsete de copii.
- **Cadrul 06** (0:13,6 – 0:15,6): 0:13,8 vibrație scurtă de telefon (fără ton de apel de marcă); murmur de birou foarte încet, fără cuvinte.
- **Cadrul 07** (0:15,6 – 0:18,4): 0:16,2 un „ding” moale, de atenționare blândă (nu alarmă); 0:17,6 clic moale.
- **Cadrul 08** (0:18,4 – 0:21,4): 0:19,0 cana pusă pe masă (clinchet de ceramică); muzica continuă.
- **Cadrul 09** (0:21,4 – 0:25,0): 0:22,0 clic moale; 0:22,4 – 0:23,6 un „fâș” discret de glisare; 0:23,6 „tic” de așezare.
- **Cadrul 10** (0:25,0 – 0:29,4): 0:26,8 clic moale; 0:27,6 clinchet de cub de lemn; muzica continuă.
- **Cadrul 11** (0:29,4 – 0:32,4): 0:29,4 muzica se ridică: intră xilofonul și bătăile din palme; 4 clicuri moi, pe ritm.
- **Cadrul 12** (0:32,4 – 0:35,4): 0:32,8 bâzâit moale de ventilator de proiector; 0:33,2 un „vuuum” cald de pornire; muzica cu xilofon.
- **Cadrul 13** (0:35,4 – 0:38,8): 0:35,4 efectul „sclipit”; 0:36,0 o atingere moale de aterizare; muzica la −12 dB sub voce.
- **Cadrul 14** (0:38,8 – 0:41,8): foșnet de haine la ridicarea mâinilor; muzica. Fără voci de copii.
- **Cadrul 15** (0:41,8 – 0:44,8): 0:43,2 atingere moale; 0:43,4 clopoțel de răspuns corect; muzica.
- **Cadrul 16** (0:44,8 – 0:47,4): 0:45,0 aplauze de copii (doar palme, fără voci); 0:46,4 bufnet moale de sărituri; muzica.
- **Cadrul 17** (0:47,4 – 0:50,6): clicuri de piese la 0:48,0 și 0:49,6; muzica: ukulele vesel.
- **Cadrul 18** (0:50,6 – 0:54,2): 0:51,2 clic de piesă; 0:53,0 „sclipit” invers (ca o aspirare scurtă de clopoței); muzica.
- **Cadrul 19** (0:54,2 – 0:57,4): 0:54,2 muzica trece pe pian moale; 0:55,6 clic moale; clinchet discret de oale de jucărie.
- **Cadrul 20** (0:57,4 – 1:00,6): cinci clicuri moi; pian moale.
- **Cadrul 21** (1:00,6 – 1:03,8): 1:00,6 clic; 1:01,2 un „sclipit” foarte mic și discret (doar apariția textului, nu magie); 1:02,4 câteva clicuri de tastatură moale.
- **Cadrul 22** (1:03,8 – 1:07,0): 1:06,0 un „uuș” moale de trimitere; pian.
- **Cadrul 23** (1:07,0 – 1:09,6): 1:07,0 muzica: același pian, puțin mai sus; 1:07,4 și 1:08,8 clicuri de touchpad.
- **Cadrul 24** (1:09,6 – 1:13,4): 1:11,0 clic, urmat de un „clanc” moale de lacăt (se închide luna); 1:12,0 clic.
- **Cadrul 25** (1:13,4 – 1:17,0): două clicuri; pian.
- **Cadrul 26** (1:17,0 – 1:21,0): pași în hol; muzica.
- **Cadrul 27** (1:21,0 – 1:24,0): 1:21,0 muzica trece pe pian + celestă, cald; foșnetul mănușii; FĂRĂ râsete cu voce.
- **Cadrul 28** (1:24,0 – 1:27,8): 1:24,6 clic moale; 1:26,0 clopoțel moale de răspuns bun; pian + celestă.
- **Cadrul 29** (1:27,8 – 1:30,8): 1:27,8 muzica: tema întreagă (pian, ukulele, xilofon, palme).
- **Cadrul 30** (1:30,8 – 1:33,6): 1:31,0 „sclipit”; 1:32,6 bufnet moale de sărituri; muzica la −12 dB sub voce.
- **Cadrul 31** (1:33,6 – 1:36,6): 1:33,6 „sclipit”; 1:34,2 un „pop” moale la apariția siglei sKOOLplay; muzica crește ușor spre final.
- **Cadrul 32** (1:36,6 – 1:39,0): 1:38,4 nota finală de xilofon, care se stinge la 1:39,0.

---

## 5. Montajul și cadrul final

### 5.1 Ordinea de asamblare

1. Pui clipurile 01–32 pe linia de timp, tăiate exact la timpii din titluri (fără goluri: 0:00,0 → 1:39,0).
2. Pui capturile din aplicație pe ecranele verzi (chroma key), cu perspectiva ecranului; recolorezi lumina verde care cade pe fețe (cadrele 12–18) în culorile capturii.
3. Așezi vocile (capitolul 4), apoi faci lip-sync-ul lui Kooli în 13, 16 și 30.
4. Muzica (−12 dB sub voce) și efectele.
5. Textele de pe ecran (5.2) și cadrul final (5.4).
6. Exporți 16:9 (1920×1080), apoi varianta 9:16 (5.3).

### 5.2 Textele de pe ecran

Fontul aplicației (rotunjit), **alb cu contur albastru** (#1E4FD8); etichetele de funcție sunt „pastile” albe cu text albastru, colțuri rotunjite, cu emoji-ul din aplicație. Toate stau în fereastra 9:16 (centrul cadrului), în treimea de jos, la 80 px deasupra marginii de jos (cele „sus-centru” stau sus, tot în fereastră); apar cu o săltare scurtă (0,2 s) și dispar cu fade (0,2 s). Diacritice cu virgulă (ș, ț).

| # | Timp | Text exact | Poziție |
|---|---|---|---|
| T01 | 0:00,6 – 0:03,0 | **7:45** | sus-centru, mare |
| T02 | 0:09,0 – 0:11,4 | **📋 Prezența** | pastilă, jos-centru |
| T03 | 0:16,2 – 0:18,2 | **⚠️ Alergii la meniul de azi** | pastilă, jos-centru |
| T04 | 0:21,8 – 0:24,8 | **🗓️ Anul grupei · 36 de săptămâni** | pastilă, jos-centru |
| T05 | 0:25,4 – 0:28,8 | **📅 Programul pe tot anul** | pastilă, jos-centru |
| T06 | 0:29,8 – 0:32,2 | **🎲 Jocul grupei** | pastilă, jos-centru |
| T07 | 0:47,6 – 0:50,4 | **🔧 Piese de construit** | pastilă, jos-centru |
| T08 | 0:54,4 – 0:57,2 | **16:00** | sus-centru, mare |
| T09 | 0:55,6 – 0:57,2 | **🌙 Raportul de seară** | pastilă, jos-centru |
| T10 | 1:07,4 – 1:09,4 | **🍲 Porțiile pentru mâine** | pastilă, jos-centru |
| T11 | 1:10,0 – 1:12,0 | **💰 Hrana pe lună** | pastilă, jos-centru |
| T12 | 1:12,2 – 1:13,2 | **⏱️ Pontaj** | pastilă, jos-centru |
| T13 | 1:13,6 – 1:16,8 | **La grădinița privată** | sus-centru, mediu |
| T14 | 1:15,8 – 1:16,8 | **📚 Opționalele** | pastilă, jos-centru |
| T15 | 1:17,8 – 1:20,6 | **💰 Cât aveți de plată** | pastilă, jos-centru |
| T16 | 1:21,0 – 1:23,0 | **Seara** | sus-centru, mare |
| T17 | 1:24,8 – 1:27,4 | **Azi la grădiniță** | pastilă, jos-centru |
| T18 | 1:27,9 – 1:29,6 | **A doua zi, 7:45** | sus-centru, mare |
| T19 | 1:34,2 – 1:39,0 | **sigla sKOOLplay (fișierul `sigla-skoolplay.png`)** | cadrul final |
| T22 | 1:37,4 – 1:39,0 | **Fără reclame, fără străini** | cadrul final, sub siglă, 40 px, albastru #1E4FD8 |

Scoase față de script: T20 (sigla sKOOLvers) și T21 („Mai puține hârtii. Mai mult timp pentru copii.” pe cadrul final), pentru că cadrul final are acum doar sigla sKOOLplay și promisiunea (vezi „De verificat”). Nu apar pe ecran: adrese web, „45 de zile gratuit”, „AI”, prețuri inventate, nume de mărci, sKOOLvers.

### 5.3 Varianta 9:16 (TikTok, Reels, Shorts)

- Decupezi fâșia din mijloc, 608×1080 (x = 656 … 1264), și o duci la 1080×1920.
- Verifici fiecare cadru: fețele, mâinile, ecranele și Kooli intră în fâșie (scrie la fiecare cadru, la „Zona sigură 9:16”). Unde nu intră, muți decupajul stânga-dreapta (cadrul 01: urmărește-o pe Ioana de la ușă spre centru).
- Textele rămân în fâșie, deci se văd la fel.
- Cadrul final în 9:16: sigla sKOOLplay sus, „Fără reclame, fără străini” sub ea, Kooli jos, pe centru.

### 5.4 Cadrul final (1:33,6 – 1:39,0)

- **Fundal:** crem cald, margini albastru-deschis, fulgi de hârtie care plutesc (cadrele 31–32, generate).
- **16:9:** în stânga centrului, **sigla sKOOLplay** (lățime ~520 px), de la 1:34,2; sub ea, de la 1:37,4, rândul **„Fără reclame, fără străini”** (40 px, albastru #1E4FD8). În dreapta centrului, Kooli (generat 3D). Totul în fereastra 9:16.
- **Fără sKOOLvers** (nici siglă, nici nume în voce): cerința lui Flavian.
- **Nu apare:** adresă web, „45 de zile gratuit” (oferta e doar pentru școli), preț, număr de telefon.
- „Fără reclame, fără străini” apare pentru că reclama arată copilul acasă, în aplicație (cadrul 28).
- **Sunetul:** naratorul R15 (1:34,0 – ~1:38,0); nota finală de xilofon se stinge la 1:39,0. Kooli tace.

---

## 6. Lista de verificare finală (înainte de export)

- [ ] 32 de cadre, de la 0:00,0 la 1:39,0, fără goluri și fără suprapuneri; durata totală 99,0 s.
- [ ] **Doar Kooli vorbește în cadru**, doar în 13, 16 și 30, și doar el are lip-sync. În 14, 15, 18, 31 și 32 Kooli e în cadru, dar tace.
- [ ] Niciun om (Ioana, Doina, Ana, Maria, Luca, copiii) nu mișcă buzele în niciun cadru; Ioana nu murmură la citit (21); Doina doar privește camera (25).
- [ ] Copiii nu au gura deschisă nicăieri; pe banda de sunet nu sunt râsete sau voci de copii.
- [ ] Kooli e la fel peste tot: insigna pe pieptul LUI stâng (în dreapta ta), deasupra scrisului „Kooli”; flacăra cu trei vârfuri spre stânga imaginii; ochelari galben-aurii; 4 degete; manșete și tălpi galbene; 45 cm.
- [ ] Ioana, Doina, Ana, Maria, Luca și grupa arată la fel în toate cadrele (aceleași fețe, aceleași haine ca în foi).
- [ ] Sala grupei e aceeași: covorul ocru (stânga) / crem (dreapta), ferestrele în stânga, ușa și biroul în dreapta; în contraplanul 14, ocrul e în dreapta cadrului.
- [ ] Toate ecranele au capturi reale din aplicație; nu se vede niciun ecran verde rămas; niciun text generat de AI.
- [ ] Textele de pe ecran T01–T19 și T22, corecte, cu diacritice cu virgulă, în fereastra 9:16.
- [ ] Cadrul final: doar sigla sKOOLplay + „Fără reclame, fără străini”; **fără sKOOLvers**, fără adresă web, fără „45 de zile gratuit”.
- [ ] Nu apar: albumul foto al grupei, plata online, clasamente sau câștigători, sărbători religioase, mărci, bani, „AI”.
- [ ] Muzica la −12 dB sub voce; nota finală se stinge la 1:39,0.
- [ ] Varianta 9:16 verificată cadru cu cadru (fețe, mâini, ecrane, Kooli în fâșie).

---

## De verificat de Flavian

Am păstrat intenția scriptului peste tot. Lucrurile de mai jos sunt fie nepotriviri din script, fie alegeri de detaliu pe
care le-am făcut ca să meargă prompturile. Spune-mi ce schimbi.

**Schimbări cerute de tine, aplicate aici:**
1. **Fără sKOOLvers.** Am scos sigla sKOOLvers din referințe, din cadrul 31 (apărea la 1:35,2; de aceea titlul cadrului 31 e acum „Sigla”, nu „Siglele”) și din cadrul final, iar din
   replica naratorului R15 am scos „de la sKOOLvers”: acum e „sKOOLplay. Grădinița și casa, în același pas.” (1:34,0 – ~1:38,0).
2. **Cadrul final are doar sigla sKOOLplay și „Fără reclame, fără străini”.** Scriptul mai avea pe cadrul final rândul
   „Mai puține hârtii. Mai mult timp pentru copii.” (T21, de la 1:36,8). L-am scos, ca să respect „doar sigla + promisiunea”.
   Dacă îl vrei înapoi, intră la 1:36,8, între siglă și promisiune (naratorul îl spune oricum în cadrele 29–30).

**Nepotriviri în script (le-am lăsat cum sunt scrise):**
3. **Tableta din cadrele 29–30.** În 29 tableta stă pe birou, cu ecranul în jos; în 30 e pe covor, lângă Ioana, cu ecranul în
   sus, și din ea iese Kooli. Ori pui în 29 pe birou doar cana (tableta e deja la Ioana pe covor), ori acceptăm saltul.
4. **Axa din cadrul 14.** Scriptul pune contraplanul cu Ursuleții (ocru) în dreapta cadrului, corect, dar o pune pe Ioana
   „în fundal-dreapta”. În cadrele 12–13 ea stă în dreapta peretelui (privind dinspre copii); în contraplan ar trebui să fie
   în **stânga** cadrului și aproape de cameră, nu în fundal. Și Kooli, care în 13 era în mijloc, apare în 14 la marginea din stânga.
5. **Focusul din cadrul 29.** Scriptul spune „în prim-plan, neclar, biroul” la START, dar și „rack focus birou → covor”.
   Am făcut START-ul cu biroul clar (ca focusul să treacă apoi pe covor); dacă vrei biroul neclar de la început, spune.
6. **Ora din cadrul 23.** Doina apare după raportul de seară de la 16:00 (cadrul 19), dar lumina din script e „după-amiaza
   devreme” (5600 K). Am lăsat-o așa (alt birou, altă fereastră).
7. **Atingerea peretelui (cadrele 15 și 18).** Imaginile proiectate răspund la atingere doar la un videoproiector interactiv;
   în decor e un proiector obișnuit, prins de tavan, cum scrie în script. Știi deja; dacă vrei să fie exact, schimbăm
   proiectorul cu unul interactiv, deasupra peretelui.

**Alegeri de detaliu făcute de mine (nu erau în script sau în biblie):**
8. **Kooli pe cadrele fără el.** Scriptul cerea `kooli.png` atașat la toate cadrele, „ca stil”. Eu îl atașez doar la cadrele cu
   Kooli, pentru că Nano Banana tinde să bage în imagine personajul atașat. Dacă stilul începe să difere, atașează-l și la
   celelalte (caseta spune deja „Kooli does NOT appear”).
9. **Direcția flăcării.** Biblia spune „spre stânga-sus”; în `kooli.png` vârfurile merg spre stânga imaginii (partea dreaptă a
   lui Kooli). Am scris așa, ca în imagine.
10. **Hainele nedefinite:** Ioana: pantaloni gri închis și pantofi plați maro-deschis (scriptul spunea „fusta/pantalonii
    neutri”); Doina: pantaloni bleumarin, pantofi negri; Ana: teniși albi; Maria și Luca: încălțări albe de interior.
11. **Detalii de față:** Ioana: ochelari ovali subțiri, argintii, ochi gri-verzi; Doina: ochelari cu ramă subțire „baga”,
    dreptunghiulară, pe un lănțișor argintiu; Maria: elastice galbene la codițe.
12. **Cei 14 copii fără nume** au acum haine fixe (foaia grupei), ca să arate la fel în toate cadrele; băiatul care îi dă
    cubul Ioanei în 29 e „băiatul cu păr creț, în bluză turcoaz”. Copiii de la măsuțe (08, 17) și din colțul de joacă (19, 22)
    sunt aleși din aceeași foaie.
13. **Tableta Ioanei când bate din palme** (15, 16): am scris-o „sub brațul stâng”, ca să aibă mâinile libere.
14. **Ceasul de 7:45** (01, 29): acul mare pe poziția „9”, acul mic la trei sferturi între 7 și 8 (cadran fără cifre).
15. **Vocea lui Kooli.** Hotărât: Kooli are vocea **Geo** (ca în serial); naratorul are altă voce, matură.
16. **Referința lui Kooli.** Biblia trimite la `public/img/mascote/kooli-512.webp`; aici folosim `docs/reclame/referinte/kooli.png`
    (aceeași imagine, exportată).
