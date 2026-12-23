# sKOOLplay — zona publică pentru profesori

- `/profesori/`: prezentarea produsului, exemple de utilizare și asocierea prudentă cu PRIMII.
- `/profesori/resurse/`: zece demonstrații CP–IV, câte una de literație și una de matematică pe clasă.
- Fiecare detaliu are URL permanent, două întrebări adaptate din lecția existentă, plan de 45 minute și fișă imprimabilă cu barem orientativ (baremul nu se tipărește implicit). Nu necesită cont, nu colectează răspunsuri și nu accesează API-ul.
- Resursele folosesc sigla și mascotele existente. Nu se extinde accesul la conturile școlilor sau la datele copiilor. Portalul rămâne pe rutele existente; în pagina de autentificare este adăugat doar un link spre zona publică. Service worker-ul nu interceptează zona publică, sitemap sau robots. Rutele inexistente din zona publică returnează 404.
- `robots.txt` și `sitemap.xml` sunt fișiere statice, iar sitemap-ul include doar paginile publice noi. OAI-SearchBot urmează regulile generale. Robots nu este mecanism de autentificare. Nu promitem indexare/ranking/recomandări; verificăm accesul anonim după lansare și trimitem sitemap în Search Console.
- Actualizare conținut: modificați `scripts/resurse-profesori.json`, apoi `node scripts/build-profesori.mjs`. Verificați compatibilitatea cu materialul pedagogic existent și legislația/ghidul PRIMII curent. Datele despre grant nu garantează eligibilitatea unei achiziții concrete. Formularele oficiale și datele MATE/SIIIR rămân în fluxurile oficiale.

## Verificare înainte de lansare

`node --test test/public-profesori.test.js` validează generarea, identificatorii reali ai lecțiilor, planurile, sitemap-ul, izolarea service worker, filtrarea și răspunsurile locale. Rulați și `npm test` în checkout-ul complet al proiectului. Deschideți `/profesori/` și toate resursele anonim în Chrome (desktop și mobil), selectați o clasă și materie, răspundeți corect și greșit, imprimați fișa; confirmați `200` la robots și sitemap și `404` la o resursă inexistentă. Verificați separat loginul și deschiderea portalului școlii cu un cont autorizat. Nicio migrare, modificare de DB, setare de licență sau secret necesar.
