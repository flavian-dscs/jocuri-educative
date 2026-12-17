# Programa școlară și lecțiile animate

Aici ținem evidența: pentru fiecare lecție din programa școlară oficială (clasa pregătitoare – clasa a IV-a,
toate disciplinele, plus opționalele din oferta națională) vrem o lecție animată în platformă.

- **[STADIU.md](STADIU.md)** — lista de bifat, pe clase și discipline. Se generează automat; nu se editează de mână.
- `programe/<clasa>-<materie>.json` — lecțiile din programele de trunchi comun (clasa 0 = pregătitoare).
- `optionale/<clasa>-<materie>.json` — lecțiile din programele opționalelor (oferta națională).
- `verificare.json` — verdictul comparației fiecărei lecții animate cu programa (`ok`, `partial`, `alta clasa`,
  `in afara programei`) și ce trebuie corectat.
- `stadiu.json` — aceleași date ca STADIU.md, pentru aplicație.

## Ordinea de lucru (hotărâre)

1. Întâi **toate materiile obligatorii** (trunchi comun), CP–IV. Prioritate: română și matematică, de la clasa pregătitoare în sus.
2. **Opționalele vin abia după ce sunt gata toate lecțiile obligatorii.** Până atunci nu facem nicio lecție de opțional
   (nici din programele de mai jos, nici din materiile de tip opțional ale platformei: rutieră, financiară, șah etc.).
   Lista lor stă aici doar ca evidență.

## Cum se bifează o lecție

1. În modulul lecției animate (`public/js/lectii-animate/<id>.mjs`), `LECTIE.programa` primește id-urile
   lecțiilor din programă pe care le acoperă, de ex. `programa: ['3-matematica-perimetrul']`.
2. Lecția apare bifată când e publicată (în `LISTA` din `index.mjs`). O lecție scrisă dar nepublicată apare cu 🟡.
3. Rulează `node scripts/curriculum.mjs` și comite STADIU.md și stadiu.json. Testul `test/curriculum.test.js`
   pică dacă ai uitat, sau dacă o lecție trimite la un id care nu există în programă.

## Surse (programele oficiale în vigoare)

Trunchi comun (programele sunt în vigoare; noile programe pentru primar nu au fost încă aprobate):

| Disciplina | Clase | Actul |
|---|---|---|
| Comunicare în limba română; Matematică și explorarea mediului; Dezvoltare personală; Arte vizuale și abilități practice; Educație fizică; Muzică și mișcare; Comunicare în limba modernă | CP, I, II | OMEN nr. 3418/19.03.2013 |
| Limba și literatura română; Matematică; Științe ale naturii; Istorie; Geografie; Educație civică; Arte vizuale și abilități practice; Educație fizică; Joc și mișcare; Muzică și mișcare; Limba modernă | III, IV | OMEN nr. 5003/02.12.2014 |

Planul-cadru (ore pe săptămână): OMEN nr. 3371/12.03.2013. Religia nu e inclusă (programe pe culte).

Opționale din oferta națională, cu programa aici:

| Opționalul | Clase | Actul |
|---|---|---|
| Ora de fotbal | CP–II, III–IV | OMEC nr. 4442/30.06.2025 |
| Educație nutrițională | CP, I, II | OMEC nr. 3595/20.03.2025 |
| Educație prin minibaschet; Minihandbal | III, IV | OMEC nr. 3595/20.03.2025 |
| Viitorii olimpioni | IV | OMEC nr. 3595/20.03.2025 |
| Comunicare relațională | II, III, IV | OME nr. 4165/05.04.2024 |
| Design thinking – eu fac schimbarea! | III, IV | OME nr. 4165/05.04.2024 |
| Start în aventura cunoașterii Universului | un an în CP–II, un an în III/IV | OME nr. 4096/22.06.2022 |
| De-a arhitectura. Educație pentru arhitectură și mediu construit | III sau IV | OMEN nr. 4422/28.08.2014 |
| Educație pentru prevenirea riscului rutier | I, II, III, IV | OMECS nr. 3542/27.03.2015, anexa 2 |
| Educație pentru sănătate (modulele I–II și III–IV) | I–IV | OMEC nr. 4496/11.08.2004 |
| Aventuri în lumea sunetelor (din 2027–2028) | CP | OMEC nr. 6073/16.11.2026, anexa 1 |
| Educație audiovizuală (din 2027–2028) | III sau IV | OMEC nr. 6073/16.11.2026, anexa 2 |

Opționale încă fără programă aici: textul oficial e doar pe ROCNEE
(rocnee.eu/images/rocnee/fisiere/programe_scolare/CDS/), iar site-ul nu răspunde din mediul de lucru.
Se pot descărca din browser și încărca aici:

| Opționalul | Clase | Actul |
|---|---|---|
| Educație pentru societate | CP, I, II | OMEN nr. 4887/26.08.2013 (de confirmat) |
| Filosofie pentru copii | III sau IV | OMEN nr. 4887/2013 |
| Educație financiară | III sau IV | OMEN nr. 4887/2013 |
| Educație prin șah | primar | OMEN nr. 3249/31.03.2014 (de confirmat) |
| Joc și mișcare (opțional) | CP, I, II | OMECS nr. 3542/27.03.2015, anexa 1 |
| Educație europeană | III sau IV | OMEdC nr. 5208/25.09.2006 |
| Consiliere și orientare | I–IV | OMEC nr. 5286/09.10.2006 |
| Creează-ți mediul! | III–IV | ofertă națională din 2008 (ordinul de confirmat) |
| Eu și scena | III sau IV | OMEC nr. 5530/08.09.2020 |
| Limba ebraică (limba modernă) | III–IV | OMECI nr. 5098/2009 (de confirmat) |

## Următorii pași (agreați)

1. Corectăm lecțiile animate publicate marcate ⚠️ în STADIU.md („Lecții animate de corectat”, din `verificare.json`)
   și le refacem vocile; după corectare verdictul devine `ok`.
2. Terminăm lecțiile scrise dar nepublicate (🟡): `cl2-ortograme`, `cl3-substantivul`, `cl3-verbul`, `cl3-fractii`,
   `cl3-perimetru` — voci, verificare vizuală, apoi în `LISTA`.
3. Continuăm cu lecții noi de română și matematică, în ordinea din STADIU.md, de la clasa pregătitoare în sus.
4. În paralel: completăm `optionale/` cu programele tuturor opționalelor din oferta națională (doar lista; lecțiile
   de opțional vin după materiile obligatorii).
