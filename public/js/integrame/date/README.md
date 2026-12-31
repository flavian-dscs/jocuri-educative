# Bănci de cuvinte pentru integrame

Cuvintele și definițiile din care motorul de integrame își construiește jocurile, câte un fișier pentru fiecare clasă:
`gradinita.json`, `cp.json`, `cl1.json`, `cl2.json`, `cl3.json`, `cl4.json`.

## Format

```json
{ "clasa": "cp", "materii": { "clr": { "nume": "Comunicare în limba română",
  "cuvinte": [ { "c": "PISICĂ", "d": "Animal de casă care toarce și prinde șoareci." } ] } } }
```

- `c`: un singur cuvânt, cu majuscule și diacritice corecte (Ă Â Î Ș Ț, cu virgulă dedesubt), de 2–9 litere, fără spații sau cratime.
- `d`: o propoziție scurtă (cel mult 70 de caractere), cu punct la final, fără cifre, simboluri, paranteze sau prescurtări, pentru că o citește Kooli cu voce tare.
  Definiția nu conține cuvântul căutat și nici un cuvânt din aceeași familie. La matematică sunt mici exerciții („Trei ori trei.”).
- Niciun cuvânt nu se repetă în aceeași materie. Același cuvânt poate apărea la clase sau materii diferite, cu definiții potrivite vârstei.

## Surse

Materiile și temele urmează programa școlară pentru învățământul primar (clasa pregătitoare – clasa a IV-a) și curriculumul pentru educația timpurie (grădinița, 5–6 ani).
Vocabularul a fost aliniat cu lecțiile animate din aplicație (`public/js/lectii-animate/cp-*`, `cl1-*` … `cl4-*`): litere și silabe, părți de vorbire, texte funcționale,
numere și operații, unități de măsură, corpul omenesc, plante și animale, fenomenele naturii, emoții și meserii, tehnici de artă, elemente de limbaj muzical,
iar la clasa a IV-a domnitori, cetăți, relief, ape, județe și vecini.
Nume proprii apar doar la istorie și geografie, la clasa a IV-a (de exemplu DUNĂREA, CAROL, CARPAȚI).

## Câte cuvinte sunt

| Clasa | Materie (id) | Cuvinte | Caractere în definiții |
|---|---|---:|---:|
| Grădiniță | Lumea din jur (`lume`) | 65 | 2 301 |
| Grădiniță | Animale (`animale`) | 61 | 2 161 |
| Grădiniță | Culori și forme (`forme`) | 59 | 2 075 |
| CP | Comunicare în limba română (`clr`) | 84 | 2 778 |
| CP | Matematică și explorarea mediului (`mem`) | 86 | 2 536 |
| CP | Dezvoltare personală (`dp`) | 47 | 1 611 |
| CP | Arte vizuale și abilități practice (`avap`) | 45 | 1 524 |
| CP | Muzică și mișcare (`muzica`) | 42 | 1 563 |
| I | Comunicare în limba română (`clr`) | 85 | 2 832 |
| I | Matematică și explorarea mediului (`mem`) | 85 | 2 386 |
| I | Dezvoltare personală (`dp`) | 45 | 1 577 |
| I | Arte vizuale și abilități practice (`avap`) | 45 | 1 535 |
| I | Muzică și mișcare (`muzica`) | 43 | 1 470 |
| II | Comunicare în limba română (`clr`) | 86 | 2 974 |
| II | Matematică și explorarea mediului (`mem`) | 87 | 2 853 |
| II | Dezvoltare personală (`dp`) | 44 | 1 381 |
| II | Arte vizuale și abilități practice (`avap`) | 43 | 1 671 |
| II | Muzică și mișcare (`muzica`) | 44 | 1 574 |
| III | Limba și literatura română (`romana`) | 85 | 3 289 |
| III | Matematică (`mate`) | 87 | 2 819 |
| III | Științe ale naturii (`stiinte`) | 88 | 3 366 |
| III | Educație civică (`civica`) | 42 | 1 545 |
| III | Arte vizuale și abilități practice (`avap`) | 45 | 1 732 |
| III | Muzică și mișcare (`muzica`) | 46 | 1 462 |
| IV | Limba și literatura română (`romana`) | 82 | 3 011 |
| IV | Matematică (`mate`) | 92 | 2 923 |
| IV | Științe ale naturii (`stiinte`) | 88 | 3 384 |
| IV | Istorie (`istorie`) | 82 | 3 160 |
| IV | Geografie (`geografie`) | 86 | 3 299 |
| IV | Educație civică (`civica`) | 42 | 1 438 |
| IV | Arte vizuale și abilități practice (`avap`) | 44 | 1 534 |
| IV | Muzică și mișcare (`muzica`) | 46 | 1 435 |

Pe clase: grădiniță 185 de cuvinte (6 537 de caractere), CP 304 (10 012), clasa I 303 (9 800), clasa a II-a 304 (10 453),
clasa a III-a 393 (14 213), clasa a IV-a 562 (20 184).

**Total: 2 051 de cuvinte, 71 199 de caractere de definiții** (cu spații și semne de punctuație), adică textul de înregistrat dacă Kooli citește fiecare definiție o dată.

## Verificare

Fiecare fișier a fost verificat cu un script: JSON valid, fiecare cuvânt respectă `/^[A-ZĂÂÎȘȚ]{2,9}$/u`, fără dubluri în aceeași materie,
fără cifre sau simboluri în definiții, iar definiția nu conține răspunsul.
