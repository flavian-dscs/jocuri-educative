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
