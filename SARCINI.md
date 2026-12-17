# Sarcini deschise (în afara listei de lecții)

Lista lecțiilor din programă e în `curriculum/STADIU.md`. Aici notăm restul lucrurilor de făcut.

## La lansare (când spunem „gata, publicăm pe live”)

- [ ] **Pornim limita de 10 minute pe zi pentru conturile gratuite.** Acum e oprită, cât testăm
  (`PERIOADA_DE_TEST = true` în `server/familie.js`). La lansare: `PERIOADA_DE_TEST = false`, apoi PR în `platforma`.
  Merge și fără cod, din Render: variabila `LIMITA_ZILNICA=da` o pornește imediat.

## Personaje

- [ ] **Clepsi (Istorie) devine băiat.** Vocea lui Clepsi este de bărbat (Leon Ciobanu), iar vocea ne place și rămâne.
  Desenul actual are însă gene lungi și trăsături de fetiță. Trebuie refăcută ilustrația ca personaj masculin,
  cu aceleași elemente: clepsidră albastru cu galben, pălăria de explorator cu busola, sulul de pergament, numele „Clepsi” pe soclu.
  Fișierele de înlocuit: `public/img/mascote/clepsi-192.webp` și `clepsi-512.webp` (fundal transparent).

  Prompt pentru generator:
  > Redesenează personajul din imagine (o clepsidră-mascotă pentru copii, numită Clepsi) ca **băiat**: fără gene lungi,
  > sprâncene mai groase, ochi rotunzi prietenoși, zâmbet ștrengăresc. Păstrează exact același stil 3D, aceleași culori
  > (albastru regal și galben-auriu), pălăria de explorator cu busola, sulul de pergament în mâna stângă, mâna dreaptă care salută,
  > nisipul auriu și inscripția „Clepsi” pe soclu. Fundal transparent, personajul întreg, centrat, 1024×1024.

## Jocuri noi pentru acasă (idei aprobate de discutat, după lecțiile obligatorii sau când decidem)

- [ ] **Jocuri pe meserii** („De-a…”): doctor, pompier, mecanic, polițist, vânzător, profesor, pilot, șofer de autobuz,
  bucătar, veterinar, constructor, frizer. Fiecare meserie = o scenă cu personajul copilului îmbrăcat în uniforma ei
  (din Garderobă) și 3–5 sarcini scurte, cu Kooli care explică totul cu voce (merge și pentru cei care nu citesc).
  Fiecare sarcină leagă joaca de o lecție: doctorul numără bătăile inimii (matematică), vânzătorul dă restul (bani),
  pompierul alege numărul 112 (siguranță), șoferul citește stațiile (citire), pilotul alege direcția (orientare).
  Bănuți și insigne pe meserie („Doctor de nivel 2”), uniforme noi de câștigat.
- [ ] **„Traseul meu”** (inspirat din jocurile de construit trasee): copilul își face traseul cu obstacole în editorul de cuburi
  (lavă, trambulină, cub care dispare, punct de control cu întrebare), îl publică pentru prieteni / clasă, ei îl joacă.
- [ ] **„Orășelul sKOOLplay”**: o piață 3D cu porți spre jocuri (și spre clădirile meseriilor: spital, remiză, atelier,
  magazin, școală, aeroport, autogară); prietenii apar ca „umbre”. Apoi, mai târziu, joc împreună în direct.
  Siguranță: fără chat liber (doar replici gata făcute), doar prieteni aprobați de părinți.
