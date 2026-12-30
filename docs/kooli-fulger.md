# ⚡ Kooli Fulger: benzile desenate cu Kooli super-erou

O serie de benzi desenate animate, câte un volum pentru fiecare clasă. Fiecare volum are 10 episoade. În platformă
apare câte un episod nou în fiecare luni, la toate clasele deodată (`public/js/benzi/index.js`, `START`). Ultimul
episod al fiecărui volum se termină cu „Va urma…” (`final: 'va-urma'`) și pregătește volumul următor.

- Cititorul: `public/js/benzi-cititor.js` (acasă: tabla „⚡ Kooli Fulger”; la școală: Povești → „⚡ Kooli Fulger”).
- Datele: `public/js/benzi/v1.js` … `v5.js`. Stilul: `public/css/benzi.css`.
- Vocea: toate textele (casetele, textul de jos, baloanele) le citește Kooli, cu vocea lui înregistrată
  (`node scripts/voci-texte.mjs colecteaza benzi …`).

## Personajele

| Cine | Cum arată | Cum e |
|---|---|---|
| **Kooli** (`p: 'kooli'`) | flacăra albastră cu ochelari, mascota aplicației | curios, bun, puțin stângaci la început; în costum (`erou: true`): pelerină galbenă cu fulger albastru și strălucire |
| **Zum** (`p: 'zum'`) | o scânteie mică, galbenă, în formă de fulger, cu ochi mari | prietena lui Kooli; ea i-a dat puterea; spune regulile puterii |
| **Bombănel** (`p: 'bombanel'`) | un nor gri, bosumflat | singur și trist la început (de aceea suflă în lumini și plouă); din episodul 7 al volumului 1 e prieten |
| **Umbrel** (`p: 'umbrel'`) | o umbră jucăușă cu ochi galbeni | apare la finalul volumului 1; în volumul 2 a luat culorile orașului |
| **Ana** (👧) și **Matei** (🧒) | copiii din Orașul Isteț | prietenii lui Kooli; cresc odată cu cititorii (în fiecare volum sunt cu o clasă mai mari) |
| Mascotele aplicației | `cifo`, `bipo`, `feni`, `labo`, `clepsi`, `globi`, `noti`, `penso`, `semi`, `banu`, `bali`, `bufi`, `frunzi`, `iepu`, `inimi`, `poni`, `sclipi`, `scutu`, `trusi`, `ursi` | locuitorii orașului (Cifo e profesorul de matematică, Labo cercetătorul, Clepsi ceasornicarul, Bipo bibliotecara (fată), Noti muzicianul, Penso pictorul, Globi exploratorul) |

**Puterea fulgerului** (primită în volumul 1, episodul 1):
1. ⚡ **Viteza fulgerului**: aleargă și zboară foarte repede (dar „repede, cu grijă”).
2. 💡 **Lumina fulgerului**: luminează întunericul și repornește ce s-a oprit (felinare, semafoare, ceasuri).
3. 🧠 **Gândul-fulger**: îi vine o idee bună exact când trebuie.

**Regula puterii:** „Puterea este doar pentru a ajuta.” **Puterea obosește** când e folosită mult; Kooli se
**reîncarcă atunci când află ceva nou** (de aici vine legătura cu învățatul: în fiecare volum, copiii îl ajută să
afle lucruri din programa clasei lor).

## Regulile poveștilor

- Fără sânge, fără moarte, fără răni, fără bătăi, fără arme. Nimeni nu e „rău”: cei care fac pozne au un motiv
  (sunt singuri, triști, nu știu ceva) și se împacă la final. Tristețea are mereu un motiv.
- Problemele se rezolvă cu curaj, idei, prietenie și ce am învățat, nu cu forța.
- Suspans blând, mult umor; un mister care se leagă de la un episod la altul.
- Texte originale, scrise pentru sKOOLplay. Limba română corectă, cu diacritice; numerele scrise în litere.
- În text nu folosim emoji (le citește vocea). Ghilimele românești: „…”.

## Volumele

| Vol. | Clasa | Titlu | Povestea | Cum arată |
|---|---|---|---|---|
| 1 | CP | Scânteia lui Kooli | Kooli primește puterea, aprinde orașul, îl cunoaște pe Bombănel, cel singur; curcubeul; prietenia. La final: orașul e gri. | un panou pe pagină, o propoziție scurtă jos; imaginile spun povestea |
| 2 | I | Hoțul de culori | Kooli, Zum și Bombănel caută culorile luate de Umbrel. Fiecare episod aduce înapoi o culoare (roșu, galben, albastru, apoi verde, portocaliu, mov din amestecuri). Umbrel locuiește într-o peșteră fără lumină și voia și el culori. La final, ceasul cel mare al orașului se oprește. | 1–2 propoziții jos, primele baloane scurte, onomatopee |
| 3 | a II-a | Ceasul care a stat pe loc | Timpul stă pe loc; doar Kooli și Zum se mai mișcă. Tic-Tac, un șoricel-robot de la ceasornicăria lui Clepsi, a luat rotița de aur ca ziua lui de naștere să nu se termine. Orele, zilele săptămânii, anotimpurile. La final, literele încep să zboare din cărți. | baloane în aproape fiecare panou, gânduri, text mai lung |
| 4 | a III-a | Furtuna de litere | Literele zboară din cărți și orașul uită să citească. Vârtejul Încurcă-Lume amestecă totul pentru că nu știe să citească și îi e rușine. Kooli și copiii îl învață. La final, pe cer apare un mesaj de la familia lui Zum. | pagini cu 2–3 panouri, casete de povestitor, dialog |
| 5 | a IV-a | Orașul din nori | Călătoria în cetatea scânteilor, deasupra furtunii: Marea Scânteie se stinge. Electricitate (și siguranța cu ea), vreme, munca în echipă. Kooli trebuie să aleagă între puterea lui și binele tuturor. „Va urma…” spre sezonul 2. | bandă desenată completă: pagini de 2–4 panouri, casete, baloane, gânduri, strigăte |

## Formatul

```js
export default [
  { id: 'kf2-01', nr: 1, icon: '🎨', titlu: 'Titlul episodului', final: 'va-urma' /* doar la episodul 10 */,
    panouri: [
      { loc: 'oras', actori: [ /* … */ ], efect: 'scantei', centru: [50, 40], sunet: 'ZZAP!',
        caseta: 'Între timp, în parc…', text: 'Textul de jos.', baloane: [{ a: 0, t: 'Ce bine!' }, { a: 1, t: 'Hmm…', fel: 'gand' }] },
      { grila: [ /* 2–4 panouri pe aceeași pagină (volumele 3–5) */ ] },
    ] },
];
```

- **Actori**: `{ p: 'kooli', e: 'fericit', x: 40, y: 92, m: 46, a: 'intra-st', erou: true }` sau `{ em: '👧', x, y, m }`.
  `x` = mijlocul (% din lățime), `y` = unde stau picioarele (% din înălțime), `m` = înălțimea (% din scenă).
  Emoțiile mascotelor: `bravo, curios, fericit, ganditor, repaus, salut, trist` (Kooli are și `doarme`).
  Bombănel: `bosumflat, trist, fericit, mirat`. Zum: `fericit, speriat, mirat, trist`. Umbrel: `siret, trist, fericit`.
  Alte câmpuri: `oglinda: true` (privește spre stânga), `slab: true` (puterea obosită), `intarziere: 0.8` (secunde).
- **Mișcări** (`a`): `intra-st, intra-dr, zboara, zboara-dr, fulger, sare, tremura, pluteste, cade, apare, creste,
  rotire, pleaca-dr, pleaca-st, leagana, alearga`.
- **Locuri** (`loc`): `oras, oras-noapte, oras-gri, furtuna, casa, casa-noapte, gradina, gradina-noapte, parc,
  parc-ploaie, scoala, cer, cer-noapte, nori, turn, piata, piata-noapte, brutarie, iarna, iarna-noapte, biblioteca,
  munte, mare, spatiu, laborator, cetate-nori`. Decor în plus: `decor: [['🎈', x, y, mărime], …]`.
- **Efecte** (`efect`, mai multe despărțite prin spațiu): `fulger, ploaie, ninsoare, intuneric, lumina, viteza,
  scantei, stele, curcubeu, inimi, gri`. `centru: [x, y]` pentru lumină, scântei și inimi; `raza` pentru întuneric.
  `zoom: true` (sau indexul actorului), `zguduie: true`, `sunet: 'BUM!'` cu `sunetPoz: [x, y]`.
- **Baloane**: `{ a: indexActor, t: 'text', fel: 'gand' | 'striga', dx, dy }`.
