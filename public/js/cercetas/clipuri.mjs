// 🎬 Clipurile Cercetașului: scurte (15–40 de secunde), desenate din cod cu motorul ilustrațiilor poveștilor
// (public/js/ilustratii: decorul, personajele, lucrurile), fără video și fără nimic generat. Un clip = câteva cadre;
// fiecare cadru are desenul (scena), textul din bula lui Kooli (t) și, la 3–5 ani, varianta scurtă (mic).
// Camera se mișcă încet pe fiecare cadru (cam: 'aproape' | 'stanga' | 'dreapta' | 'sus'), iar cadrele trec unul în altul.
// Vocea lui Kooli vine mai târziu (aceleași propoziții, înregistrate); până atunci, textul se citește din bulă.
export const CLIPURI = {
  ratacit: {
    titlu: 'Dacă m-am rătăcit',
    cadre: [
      { scena: '@padure 👨 👧 🌲', t: 'Ana merge prin pădure cu tata. Se uită la un fluture și… tata nu se mai vede!', mic: 'Ana e în pădure cu tata.', cam: 'stanga' },
      { scena: '@padure 👧 🌲 😮', t: 'Ana nu fuge și nu se ascunde. Se oprește. Stop!', mic: 'Nu-l mai vede pe tata. Ana se oprește.', cam: 'aproape' },
      { scena: '@padure 👧 🌳 🍂', t: 'Stă pe loc, lângă un copac mare, ca și cum l-ar îmbrățișa.', mic: 'Stă pe loc, lângă un copac.', cam: 'dreapta' },
      { scena: '@padure 👧 fluier-sport 🌳', t: 'Suflă de trei ori în fluier, apoi ascultă. Și iar: trei fluierături.', mic: 'Suflă în fluier: fiu, fiu, fiu!', cam: 'aproape' },
      { scena: '@padure 👨 👧 📣', t: 'Tata o aude și vine repede: „Sunt aici!”', mic: 'Tata o aude și vine.', cam: 'stanga' },
      { scena: '@padure 👨 👧 ❤️', t: 'Stop, stau, strig, copac: regula cercetașului. Bravo, Ana!', mic: 'Bravo, Ana! Ai stat pe loc.', cam: 'sus' },
    ],
  },
  haine: {
    titlu: 'Hainele pentru drum',
    cadre: [
      { scena: '@casa 🧒 🎒 🧥', t: 'Matei pleacă la munte. Ce haine ia?', mic: 'Matei iese afară. Ce haine ia?', cam: 'aproape' },
      { scena: '@munte 🧒 👕 ☀️', t: 'Dimineața e soare: un tricou și șapca pe cap.', mic: 'E soare: pălăria și apa.', cam: 'stanga' },
      { scena: '@munte 🧒 🧥 ☁️', t: 'Sus, pe munte, bate vântul. Pune bluza caldă peste tricou.', mic: 'Bate vântul: pune bluza.', cam: 'dreapta' },
      { scena: '@munte 🧒 ☔ 🌧️', t: 'Începe să plouă. Din rucsac scoate geaca de ploaie.', mic: 'Plouă: haina de ploaie și cizmele.', cam: 'aproape' },
      { scena: '@munte 🧒 🌈 ⛅', t: 'Haine în straturi: le pui și le scoți după vreme. Așa e bine!', mic: 'Gata! Matei e bine îmbrăcat.', cam: 'sus' },
    ],
  },
  'nu-gust': {
    titlu: 'Apa și bobițele',
    cadre: [
      { scena: '@padure 👧 bidon 🌲', t: 'E cald. Ioana bea apă din bidonul adus de acasă.', mic: 'Ioana bea apă din sticla ei.', cam: 'aproape' },
      { scena: '@lac 👧 💧 🌳', t: 'Lângă potecă e un pârâu. Apa pare curată, dar poate avea microbi. Ioana nu bea din el.', mic: 'Apa din pârâu nu o bem.', cam: 'stanga' },
      { scena: '@padure 👧 🫐 🍄', t: 'Vede niște bobițe și o ciupercă roșie. Sunt frumoase, dar pot fi otrăvitoare.', mic: 'Bobițele și ciupercile nu se mănâncă.', cam: 'dreapta' },
      { scena: '@padure 👧 👀 🍄', t: 'Ioana doar se uită la ele. Nu le atinge și nu le gustă.', mic: 'Ioana doar se uită la ele.', cam: 'aproape' },
      { scena: '@padure 👩 👧 🍎', t: 'Gustarea ei e în rucsac: un măr spălat acasă. Poftă bună!', mic: 'Gustarea e în rucsac. Poftă bună!', cam: 'sus' },
    ],
  },
  natura: {
    titlu: 'Natura rămâne curată',
    cadre: [
      { scena: '@padure 👦 🍎 🌳', t: 'Radu a mâncat un măr în pădure. Unde pune cotorul?', mic: 'Radu a mâncat un măr.', cam: 'aproape' },
      { scena: '@padure 👦 🎒 🗑️', t: 'În punga lui, în rucsac. Acasă îl pune la coș.', mic: 'Pune cotorul în pungă, pentru acasă.', cam: 'stanga' },
      { scena: '@gradina 👦 🌼 🦋', t: 'Florile rămân pe câmp, pentru albine și fluturi. Radu doar le miroase.', mic: 'Florile le mirosim, nu le rupem.', cam: 'dreapta' },
      { scena: '@padure 👦 🌳 🐦', t: 'Crengile rămân în copac. Acolo își fac păsările cuiburi.', mic: 'Crengile rămân în copac.', cam: 'sus' },
      { scena: '@padure 👨 👦 🌲', t: 'La plecare, locul e la fel de frumos ca la venire. Lăsăm doar urme de pași!', mic: 'Pădurea e curată. Bravo!', cam: 'aproape' },
    ],
  },
  capuse: {
    titlu: 'Verificarea de căpușe',
    cadre: [
      { scena: '@camp 👧 🌾 capusa', t: 'Căpușele stau în iarba înaltă. Sunt mici, cât o sămânță.', mic: 'Căpușele stau în iarba înaltă.', cam: 'aproape' },
      { scena: '@padure 👧 👖 🧦', t: 'Elena poartă pantaloni lungi, cu șosetele trase peste ei.', mic: 'Elena poartă pantaloni lungi.', cam: 'stanga' },
      { scena: '@padure 👧 🌲 🌿', t: 'Merge pe mijlocul potecii, nu prin iarba înaltă.', mic: 'Merge pe potecă.', cam: 'dreapta' },
      { scena: '@casa 👩 👧 capusa', t: 'Acasă, mama o verifică: după urechi, pe gât, la subraț, în spatele genunchilor.', mic: 'Acasă, mama se uită pe pielea ei.', cam: 'aproape' },
      { scena: '@casa 👩 👧 😊', t: 'Dacă găsește o căpușă, o scoate mama, cu penseta potrivită. Gata, verificarea e făcută!', mic: 'Nicio căpușă. Gata!', cam: 'sus' },
    ],
  },
  urme: {
    titlu: 'Cine a trecut pe aici?',
    cadre: [
      { scena: '@iarna 👦 🐾 ❄️', t: 'A nins peste noapte. Pe zăpadă sunt urme!', mic: 'Pe zăpadă sunt urme!', cam: 'aproape' },
      { scena: '@iarna 🦊 🐾 🌲', t: 'Urme mici, în linie dreaptă: pe aici a trecut o vulpe.', mic: 'Pe aici a trecut o vulpe.', cam: 'stanga' },
      { scena: '@padure 🐿️ 🌲 🌰', t: 'Sub brad sunt conuri roase: veverița și-a luat micul dejun.', mic: 'Aici a mâncat o veveriță.', cam: 'dreapta' },
      { scena: '@padure 👦 binoclu 🦌', t: 'Departe, o căprioară. Andrei o privește prin binoclu, în liniște.', mic: 'O căprioară! O privim de departe.', cam: 'aproape' },
      { scena: '@padure 👦 📔 ✏️', t: 'Desenează urmele în jurnalul de cercetaș. Ce detectiv!', mic: 'Andrei desenează urmele.', cam: 'sus' },
    ],
  },
  rucsac: {
    titlu: 'Ce pun în rucsac',
    cadre: [
      { scena: '@casa 👧 🎒', t: 'Maria își face rucsacul pentru drumeție. Ce pune întâi?', mic: 'Maria face rucsacul.', cam: 'aproape' },
      { scena: '@casa 👧 bidon 🍎', t: 'Apa, cel mai important lucru! Și o gustare: un măr și un sandviș.', mic: 'Apa și un măr.', cam: 'stanga' },
      { scena: '@casa 👧 🧥 🧢', t: 'Geaca de ploaie și șapca. Vremea se poate schimba.', mic: 'Haina de ploaie.', cam: 'dreapta' },
      { scena: '@casa 👧 fluier-sport 🔦', t: 'Fluierul, lanterna mică și un plasture.', mic: 'Fluierul și lanterna.', cam: 'aproape' },
      { scena: '@munte 👨 👧 🎒', t: 'Rucsacul e ușor și gata. La drum, cercetașule!', mic: 'Gata! La drum!', cam: 'sus' },
    ],
  },
  urs: {
    titlu: 'Pe potecă, prin pădurea cu urși',
    cadre: [
      { scena: '@munte 🐻 🌲', t: 'În pădurile Carpaților trăiesc mulți urși. Pădurea e casa lor.', mic: 'În pădurile de la munte trăiesc urși.', cam: 'stanga' },
      { scena: '@padure 👨 👧 👦', t: 'Familia merge în grup, pe potecă, și vorbește tare. Ursul îi aude și pleacă.', mic: 'Mergem împreună și vorbim tare.', cam: 'aproape' },
      { scena: '@padure 👨 👦 🗑️', t: 'Mâncarea stă în rucsac, iar gunoiul pleacă acasă cu ei.', mic: 'Gunoiul îl luăm acasă.', cam: 'dreapta' },
      { scena: '@munte 👩 🧒 departe:🐻', t: 'Departe, un urs! Nimeni nu fuge și nimeni nu se apropie.', mic: 'Un urs, departe! Nu fugim.', cam: 'aproape' },
      { scena: '@munte 👩 🧒 🌲 departe:🐻', t: 'Copiii stau lângă adulți. Se retrag încet, cu fața spre urs, pe unde au venit.', mic: 'Stăm lângă adult și plecăm încet.', cam: 'stanga' },
      { scena: '@padure 👨 👧 👦', t: 'Ursul își vede de drum. Și noi! Bravo, cercetași!', mic: 'Bravo, cercetași!', cam: 'sus' },
    ],
  },
  marcaje: {
    titlu: 'Marcajele de pe potecă',
    cadre: [
      { scena: '@munte 👨 👧 indicator', t: 'La începutul traseului, indicatorul arată semnul potecii și cât durează drumul.', mic: 'Pe potecă sunt semne colorate.', cam: 'aproape' },
      { scena: '@munte 👧 marcaj-banda-rosu', t: 'Azi urmăm banda roșie: o dungă roșie pe un dreptunghi alb.', mic: 'Uite: o dungă roșie pe un copac!', cam: 'stanga' },
      { scena: '@padure 👨 👧 marcaj-banda-rosu', t: 'Din marcaj în marcaj: Ioana îl găsește pe următorul. „Uite-l!”', mic: 'Mergem după semne, cu tata.', cam: 'dreapta' },
      { scena: '@munte 👧 marcaj-triunghi-albastru marcaj-cruce-galben', t: 'Alte trasee au alte semne: triunghi, cruce sau punct, roșii, albastre sau galbene.', mic: 'Sunt și alte semne: triunghi, cruce, punct.', cam: 'aproape' },
      { scena: '@munte 👨 👧 🌲', t: 'Nu mai vedem marcajul de mult? Ne întoarcem la ultimul marcaj văzut.', mic: 'Mergem mereu cu adultul.', cam: 'sus' },
    ],
  },
  busola: {
    titlu: 'Soarele și busola',
    cadre: [
      { scena: '@deal 👦 🌅', t: 'Dimineața, soarele răsare la est.', cam: 'stanga' },
      { scena: '@camp 👦 ☀️ 🌳', t: 'La prânz, în România, soarele e spre sud, iar umbra arată spre nord.', cam: 'aproape' },
      { scena: '@camp 👦 🌇', t: 'Seara, soarele apune la vest.', cam: 'dreapta' },
      { scena: '@padure 👦 🧭 🌲', t: 'Și când e înnorat? Busola! Acul colorat arată mereu spre nord.', cam: 'aproape' },
      { scena: '@munte 👦 🗺️ 🧭', t: 'Pui harta cu nordul în aceeași parte cu acul busolei și știi încotro mergi.', cam: 'sus' },
    ],
  },
  'prim-ajutor': {
    titlu: 'Primul ajutor, cu un adult',
    cadre: [
      { scena: '@parc 👧 🌳', t: 'Sofia aleargă, se împiedică și își zgârie genunchiul.', cam: 'aproape' },
      { scena: '@parc 👩 👧 🩹', t: 'Întâi spune unui adult. Mama spală zgârietura cu apă curată și pune un plasture.', cam: 'stanga' },
      { scena: '@munte 👨 👦 trusa', t: 'Pe munte, Andrei își sucește glezna. Se așază și ține piciorul ridicat. Tata pune ceva rece pe gleznă.', cam: 'dreapta' },
      { scena: '@munte 🧒 📱 ⛑️', t: 'Dacă cineva e rănit grav, se sună la 112. La munte, prin 112 vin și salvamontiștii.', cam: 'aproape' },
      { scena: '@casa 👩 👧 😊', t: 'Spune ce s-a întâmplat și unde ești. Micul salvator păstrează calmul!', cam: 'sus' },
    ],
  },
  furtuna: {
    titlu: 'Când vine furtuna',
    cadre: [
      { scena: '@munte 👨 👦 🌅', t: 'Vara, la munte, plecăm dimineața devreme.', cam: 'stanga' },
      { scena: '@munte 👨 👦 ⛈️', t: 'După-amiaza, norii se adună repede și se aud tunete.', cam: 'aproape' },
      { scena: '@munte 👨 👦 🌩️', t: 'Coborâm de pe creastă. Ne ferim de copacii singuratici și de stâlpi.', cam: 'dreapta' },
      { scena: '@sat 👨 👦 🏠', t: 'Ne adăpostim într-o cabană sau într-o mașină până trece furtuna.', cam: 'aproape' },
      { scena: '@munte 👨 👦 🌫️', t: 'Vine ceața? Stăm aproape unii de alții și rămânem pe potecă.', cam: 'sus' },
    ],
  },
  tabara: {
    titlu: 'Tabăra, cu un adult',
    cadre: [
      { scena: '@munte 👨 👧 ⛺', t: 'Tata alege locul cortului: drept, mai sus, departe de pârâu.', cam: 'stanga' },
      { scena: '@munte 👨 👧 🪢', t: 'Ana îl ajută: ține cortul și îi dă frânghiile.', cam: 'aproape' },
      { scena: '@padure 👨 👧 🔥', t: 'Focul îl face doar tata, în vatra de pietre, acolo unde e voie. Ana stă la doi pași.', cam: 'dreapta' },
      { scena: '@padure 👨 👧 🪣', t: 'Lângă focul tatei stă găleata cu apă. La plecare, tata stinge focul până nu mai iese fum.', cam: 'aproape' },
      { scena: '@munte 👨 👧 🌙', t: 'Seara, ascultă greierii. Ce tabără frumoasă, cu un adult!', cam: 'sus' },
    ],
  },
  noduri: {
    titlu: 'Nodurile cercetașului',
    cadre: [
      { scena: '@casa 👦 🪢', t: 'Luca învață noduri, pe un băț și pe un scaun.', cam: 'aproape' },
      { scena: '@casa 👦 🪢 🪑', t: 'Nodul simplu: un ochi, iar capătul trece prin el. Sfoara nu se mai destramă.', cam: 'stanga' },
      { scena: '@casa 👦 🪢 📦', t: 'Nodul drept: dreapta peste stânga, apoi stânga peste dreapta. Pachetul e legat!', cam: 'dreapta' },
      { scena: '@casa 👦 🪢 🚫', t: 'Regula cercetașului: sfoara nu se pune niciodată în jurul gâtului, al nimănui.', cam: 'aproape' },
      { scena: '@casa 👨 👦 🪢', t: 'Tata îi verifică nodurile. Bravo, meșterul nodurilor!', cam: 'sus' },
    ],
  },
  stele: {
    titlu: 'Steaua care arată nordul',
    cadre: [
      { scena: '@munte 👨 👧 🌙', t: 'O seară senină, departe de luminile orașului.', cam: 'sus' },
      { scena: '@munte 👧 carul-mare', t: 'Uite Carul Mare: patru stele fac cutia, trei fac oiștea.', cam: 'aproape' },
      { scena: '@munte 👧 carul-mare 🔭', t: 'De la cele două stele din spatele cutiei sărim de cinci ori mai departe…', cam: 'dreapta' },
      { scena: '@munte 👨 👧 carul-mare', t: '…și ajungem la Steaua Polară. Sub ea e nordul.', cam: 'aproape' },
      { scena: '@camp 👨 👧 🌕', t: 'Luna își schimbă forma în fiecare seară. Diseară e lună plină!', cam: 'stanga' },
    ],
  },
  'plan-tura': {
    titlu: 'Planul de tură',
    cadre: [
      { scena: '@casa 👩 👦 🗺️', t: 'Înainte de tură, mama spune bunicii traseul și ora de întoarcere.', cam: 'aproape' },
      { scena: '@casa 👩 👦 📱', t: 'Se uită la prognoza vremii și încarcă telefonul.', cam: 'stanga' },
      { scena: '@munte 👩 👦 ⛅', t: 'Pe traseu, norii se îngroașă. Se întorc: muntele rămâne acolo și data viitoare.', cam: 'dreapta' },
      { scena: '@munte 🧑 ⛑️ 📱', t: 'La nevoie, salvamontiștii vin prin 112. Le spui traseul și ultimul marcaj văzut.', cam: 'aproape' },
      { scena: '@casa 👩 👦 😊', t: 'Acasă la timp. Bunica știa unde sunt. Așa fac cercetașii!', cam: 'sus' },
    ],
  },
};
