// ☀️ „Ideea zilei” pentru Acasă 3–6 ani: săptămânile 1–4 (corpul meu, familia, toamna, apa).
// Forma și regulile: docs/gradinita/continut-plan.md. Textele pentru copil NU se leagă încă de ecranul copilului:
// Kooli spune doar propoziții înregistrate, iar din acest fișier se scoate lista pentru voce (voce-faza-2.md).
// `idee` se repetă IDENTIC acolo unde e citată (ultima propoziție din `de_ce.explicatie`, în `mic`).
// De verificat de o educatoare înainte de înregistrare.

export const SAPTAMANI = [
  // ───────────────────────────── Săptămâna 1 ─────────────────────────────
  {
    nr: 1, id: 'corpul-meu', titlu: 'Eu și corpul meu', emoji: '🧒', tema_anuala: 'Cine sunt/suntem?',
    pentru_parinte: 'Săptămâna aceasta aflăm împreună cum ne ajută corpul: simțurile, inima, somnul și dinții curați.',
    weekend: {
      titlu: 'Plimbarea celor cinci simțuri',
      cum: 'Faceți o plimbare scurtă prin casă sau prin curte. La fiecare oprire întrebați: „Ce vezi? Ce auzi? Ce miroși? '
        + 'Ce simți cu mâna?” La final, gustați împreună un fruct și spuneți cum e: dulce, acrișor, zemos.',
    },
    zile: [
      {
        zi: 1, id: 'ochii-urechile', emoji: '👀',
        idee: 'Cu ochii vedem, cu urechile auzim.',
        cuvant_nou: 'simțuri',
        de_ce: {
          intrebare: 'De ce avem ochi și urechi?',
          legatura: 'Închide ochii o clipă. Nu mai vezi nimic, dar auzi tot!',
          explicatie: [
            'Ochii prind lumina și culorile din jurul tău.',
            'Urechile prind sunetele: râsul, ploaia, un cântec.',
            'Văzul și auzul sunt simțuri.',
            'Mai avem și alte simțuri: gustul, mirosul și pipăitul.',
            'Simțurile ne spun ce se întâmplă în jurul nostru.',
            'Cu ochii vedem, cu urechile auzim.',
          ],
          pauza: 'Ce crezi, cu ce simți mirosul unei flori?',
          lumea_reala: 'Azi, stai un minut în liniște și numără ce sunete auzi.',
        },
        mic: ['Ochii văd. Urechile aud.', 'Cu ochii vedem, cu urechile auzim.'],
        miscare: 'Pune palmele pe ochi: nu vezi! Ia-le: cucu! Acum pune palmele pe urechi. '
          + 'Ia-le: auzi iar! Mai fă o dată, încet.',
        joc: {
          intrebare: 'Cu ce auzim?',
          variante: [{ emoji: '👃', nume: 'nasul' }, { emoji: '👂', nume: 'urechea' }, { emoji: '👄', nume: 'gura' }],
          corect: 1,
          indiciu: 'Cu ea auzi când cineva te strigă.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Cu ce vedem?',
          variante: [{ emoji: '👂', nume: 'urechile' }, { emoji: '👀', nume: 'ochii' }],
          corect: 1,
        },
        seara: {
          intreaba: 'Ce ai auzit azi și ți-a plăcut cel mai mult?',
          sfat: 'Jucați „Ghici ce sună”: copilul închide ochii, iar dumneavoastră faceți un sunet cu un obiect din casă '
            + '(cheile, o lingură în cană, o hârtie mototolită). Apoi schimbați rolurile.',
        },
      },
      {
        zi: 2, id: 'inima', emoji: '❤️',
        idee: 'Inima e o pompă harnică pentru tot corpul.',
        cuvant_nou: 'pompă',
        de_ce: {
          intrebare: 'De ce ne bate inima?',
          legatura: 'Pune mâna pe piept, puțin spre stânga. Simți ceva? Bum-bum!',
          explicatie: [
            'Acolo e inima ta. E cam cât pumnul tău.',
            'Inima e o pompă: se strânge și împinge, se strânge și împinge.',
            'Prin corp merg niște țevi subțiri, până în vârful degetelor.',
            'La fiecare bătaie, pompa trimite prin ele aer și hrană.',
            'Așa ajung aerul și hrana la mâini, la picioare, peste tot.',
            'Inima e o pompă harnică pentru tot corpul.',
          ],
          pauza: 'Ce crezi, după ce alergi, inima bate mai repede sau mai încet?',
          lumea_reala: 'Azi, sari de zece ori, apoi pune mâna pe inimă.',
        },
        mic: ['Pune mâna aici. Bum-bum!', 'Inima ta bate mereu.', 'Inima e o pompă harnică pentru tot corpul.'],
        miscare: 'Mergi încet pe loc: inima bate liniștit. Acum aleargă pe loc! Inima bate mai repede. '
          + 'Oprește-te și respiră adânc. Pune mâna pe piept și ascultă.',
        joc: {
          intrebare: 'Ce bate în pieptul tău?',
          variante: [{ emoji: '⏰', nume: 'ceasul' }, { emoji: '🥁', nume: 'toba' }, { emoji: '❤️', nume: 'inima' }],
          corect: 2,
          indiciu: 'E o pompă mică și harnică.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Când alergi, inima bate…',
          variante: [{ emoji: '🐇', nume: 'mai repede' }, { emoji: '🐢', nume: 'mai încet' }],
          corect: 0,
        },
        seara: {
          intreaba: 'Unde ți-ai simțit azi inima? Cum bătea?',
          sfat: 'Ascultați-vă pe rând inima: copilul își pune urechea pe pieptul dumneavoastră, apoi invers. '
            + 'Alergați prin cameră 20 de secunde și ascultați din nou: acum bate mai repede.',
        },
      },
      {
        zi: 3, id: 'somnul', emoji: '😴',
        idee: 'Când dormim, corpul se odihnește și crește.',
        cuvant_nou: 'odihnă',
        de_ce: {
          intrebare: 'De ce dormim?',
          legatura: 'Seara, după o zi de joacă, picioarele tale sunt obosite.',
          explicatie: [
            'Corpul tău a lucrat toată ziua.',
            'Noaptea, în somn, el face o pauză lungă: asta e odihna.',
            'În timpul odihnei, corpul prinde putere și crește puțin.',
            'Și mintea ta pune în ordine ce ai aflat azi.',
            'Dimineața, corpul tău are iar putere. Odihna l-a ajutat!',
            'Când dormim, corpul se odihnește și crește.',
          ],
          pauza: 'Ce crezi, și animalele dorm?',
          lumea_reala: 'Diseară, alege o jucărie care să doarmă lângă tine.',
        },
        mic: ['Seara suntem obosiți.', 'Închidem ochii și dormim.', 'Când dormim, corpul se odihnește și crește.'],
        miscare: 'Ghemuiește-te ca un pui care doarme. Respiră încet: inspiră… expiră… Acum te trezești! '
          + 'Întinde-te mare, mare, cu brațele sus. Cască și zâmbește!',
        joc: {
          intrebare: 'Ce facem înainte de somn?',
          variante: [{ emoji: '⚽', nume: 'jucăm fotbal' }, { emoji: '📖', nume: 'citim o poveste' }, { emoji: '🥁', nume: 'batem toba' }],
          corect: 1,
          indiciu: 'Ceva liniștit, care te ajută să adormi.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Ce face corpul când dormi?',
          variante: [{ emoji: '😴', nume: 'se odihnește' }, { emoji: '🏃', nume: 'aleargă' }],
          corect: 0,
        },
        seara: {
          intreaba: 'Ce face corpul tău când dormi?',
          sfat: 'Faceți în fiecare seară aceiași pași, în aceeași ordine: baie, pijama, dinți, poveste, lumina mică. '
            + 'Lăsați copilul să spună el care e pasul următor.',
        },
      },
      {
        zi: 4, id: 'dintii', emoji: '🦷',
        idee: 'Dinții curați sunt dinți sănătoși.',
        cuvant_nou: 'microbi',
        de_ce: {
          intrebare: 'De ce ne spălăm pe dinți?',
          legatura: 'După masă, simți cu limba bucățele mici între dinți?',
          explicatie: [
            'Pe dinți rămân resturi mici de mâncare.',
            'Din ele se hrănesc microbii, niște viețuitoare foarte, foarte mici.',
            'Microbii sunt atât de mici încât nu-i vezi.',
            'Dacă rămân mult acolo, microbii pot face găurele în dinți.',
            'Peria și pasta îi mătură, dimineața și seara.',
            'Dinții curați sunt dinți sănătoși.',
          ],
          pauza: 'Ce crezi, de câte ori pe zi ne spălăm pe dinți?',
          lumea_reala: 'Diseară, perie dinții de sus, apoi dinții de jos, fără grabă.',
        },
        mic: ['Peria freacă dinții. Fâș, fâș!', 'Dimineața și seara.', 'Dinții curați sunt dinți sănătoși.'],
        miscare: 'Fă-te periuță! Mergi sus-jos, sus-jos, cu tot corpul. Acum rotește brațele, ca peria pe dinți. '
          + 'Clătește: bulbuc, bulbuc! Și zâmbește larg!',
        joc: {
          intrebare: 'Cu ce ne spălăm pe dinți?',
          variante: [{ emoji: '🧦', nume: 'cu șoseta' }, { emoji: '🥄', nume: 'cu lingura' }, { emoji: '🪥', nume: 'cu periuța' }],
          corect: 2,
          indiciu: 'Are o coadă lungă și peri moi.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Cum sunt dinții curați?',
          variante: [{ emoji: '😴', nume: 'obosiți' }, { emoji: '😁', nume: 'sănătoși' }],
          corect: 1,
        },
        seara: {
          intreaba: 'Ce mătură peria de pe dinții tăi?',
          sfat: 'Spălați-vă pe dinți în același timp, în fața oglinzii, și lăsați copilul să vă „copieze”. '
            + 'La vârsta aceasta, un adult îl ajută să termine periatul și pune puțină pastă, cât un bob de mazăre.',
        },
      },
      {
        zi: 5, id: 'recapitulare-corpul-meu', emoji: '🌟', recapitulare: true,
        idee: 'Corpul meu e minunat și am grijă de el.',
        intrebari: [
          {
            intrebare: 'Cu ce vedem?',
            variante: [{ emoji: '👂', nume: 'cu urechile' }, { emoji: '👃', nume: 'cu nasul' }, { emoji: '👀', nume: 'cu ochii' }],
            corect: 2,
            indiciu: 'Îi închizi când dormi.',
          },
          {
            intrebare: 'Ce face bum-bum în pieptul tău?',
            variante: [{ emoji: '❤️', nume: 'inima' }, { emoji: '🦶', nume: 'piciorul' }],
            corect: 0,
            indiciu: 'Pune mâna pe piept și ascultă.',
          },
          {
            intrebare: 'Ce faci noaptea, ca să te odihnești și să crești?',
            variante: [{ emoji: '🍦', nume: 'mănânc înghețată' }, { emoji: '😴', nume: 'dorm' }],
            corect: 1,
            indiciu: 'Închizi ochii în pătuc.',
          },
          {
            intrebare: 'Ce ține dinții curați și sănătoși?',
            variante: [{ emoji: '🧸', nume: 'ursulețul' }, { emoji: '🪥', nume: 'periuța' }, { emoji: '🍬', nume: 'bomboana' }],
            corect: 1,
            indiciu: 'O folosești dimineața și seara.',
          },
        ],
        seara: {
          intreaba: 'Ce ți-a plăcut cel mai mult să afli despre corpul tău?',
          sfat: 'Desenați conturul copilului pe o foaie mare (sau pe asfalt, cu cretă) și lăsați-l să deseneze ochii, '
            + 'urechile, inima și un zâmbet cu dinți curați.',
        },
      },
    ],
  },

  // ───────────────────────────── Săptămâna 2 ─────────────────────────────
  {
    nr: 2, id: 'familia', titlu: 'Familia și prietenii mei', emoji: '🏠', tema_anuala: 'Cine sunt/suntem?',
    pentru_parinte: 'Săptămâna aceasta vorbim despre familie și prieteni: cine are grijă de noi, cum ne ajutăm acasă, '
      + 'cum ne facem prieteni și cum așteptăm rândul.',
    weekend: {
      titlu: 'Albumul familiei',
      cum: 'Desenați sau lipiți pe o foaie oamenii din familia copilului (și animalul de companie, dacă aveți). '
        + 'Lângă fiecare, copilul spune un lucru frumos pe care îl faceți împreună. Agățați foaia la vedere.',
    },
    zile: [
      {
        zi: 1, id: 'familia-mea', emoji: '👪',
        idee: 'Familia mea are grijă de mine.',
        cuvant_nou: 'rude',
        de_ce: {
          intrebare: 'De ce avem o familie?',
          legatura: 'Cine te-a îmbrățișat azi sau ți-a spus „Bună dimineața”?',
          explicatie: [
            'Familia sunt oamenii care te iubesc și au grijă de tine.',
            'Unele familii sunt mari, altele sunt mici.',
            'Bunicii, mătușile, unchii și verișorii sunt rudele tale.',
            'Pe unele rude le vezi des, pe altele mai rar.',
            'Și rudele de departe se gândesc la tine.',
            'Familia mea are grijă de mine.',
          ],
          pauza: 'Ce crezi, are și un pui de pisică o familie?',
          lumea_reala: 'Azi, spune-i cuiva din familie: „Mulțumesc că ai grijă de mine!”',
        },
        mic: ['Familia te iubește.', 'Te ține în brațe și te ajută.', 'Familia mea are grijă de mine.'],
        miscare: 'Fă-te mare, mare, cât un copac! Acum fă-te mic, ca un bebeluș. '
          + 'Leagănă un bebeluș în brațe: încet, încet. Și acum o îmbrățișare mare, pentru tine!',
        joc: {
          intrebare: 'Cine e mai mare: bunicul sau bebelușul?',
          variante: [{ emoji: '👶', nume: 'bebelușul' }, { emoji: '👴', nume: 'bunicul' }],
          corect: 1,
          indiciu: 'Bunicul a fost și el bebeluș, demult.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Cum le spunem bunicilor, unchilor și verișorilor?',
          variante: [{ emoji: '👪', nume: 'rude' }, { emoji: '🧸', nume: 'jucării' }],
          corect: 0,
        },
        seara: {
          intreaba: 'Cine din familia ta te-a făcut să râzi azi?',
          sfat: 'Răsfoiți împreună câteva fotografii de familie și spuneți cine e fiecare. Dacă unele rude sunt departe, '
            + 'sunați-le împreună și lăsați copilul să le povestească ce a făcut azi.',
        },
      },
      {
        zi: 2, id: 'ne-ajutam', emoji: '🧹',
        idee: 'Acasă ne ajutăm unii pe alții.',
        cuvant_nou: 'treburi',
        de_ce: {
          intrebare: 'De ce ne ajutăm acasă?',
          legatura: 'Ai pus vreodată lingurile pe masă, înainte de masă?',
          explicatie: [
            'Acasă sunt multe treburi: masa, vasele, hainele, jucăriile.',
            'Dacă le face un singur om, obosește.',
            'Când facem treburile împreună, terminăm mai repede.',
            'Și tu poți face treburi mici: uzi floarea, strângi cuburile.',
            'Apoi rămâne mai mult timp de joacă!',
            'Acasă ne ajutăm unii pe alții.',
          ],
          pauza: 'Ce crezi, ce treabă mică poți face tu azi?',
          lumea_reala: 'Azi, alege o treabă mică și fă-o pentru familia ta.',
        },
        mic: ['Strângem jucăriile împreună.', 'Punem lingurile pe masă.', 'Acasă ne ajutăm unii pe alții.'],
        miscare: 'Hai să facem treburi! Șterge masa: cerc, cerc. Ridică un cub de jos și pune-l sus. '
          + 'Scutură o pătură mare: hop! Gata! Bate din palme: ai ajutat!',
        joc: {
          intrebare: 'Cum poți ajuta la masă?',
          variante: [{ emoji: '🎈', nume: 'umflu un balon' }, { emoji: '🥄', nume: 'pun lingurile pe masă' }],
          corect: 1,
          indiciu: 'Cu ce mâncăm supa?',
        },
        dimineata: {
          intrebare: 'Îți amintești? Ce facem acasă?',
          variante: [{ emoji: '🤝', nume: 'ne ajutăm unii pe alții' }, { emoji: '🙈', nume: 'ne ascundem de treburi' }],
          corect: 0,
        },
        seara: {
          intreaba: 'Pe cine ai ajutat azi și cum?',
          sfat: 'Dați-i copilului o treabă a lui, mică și sigură, în fiecare zi: pune șervețelele pe masă, udă o floare, '
            + 'duce hainele la coș. Mulțumiți-i pentru efort, nu pentru cât de bine a ieșit.',
        },
      },
      {
        zi: 3, id: 'prietenii', emoji: '🤗',
        idee: 'Ne facem prieteni când ne jucăm frumos împreună.',
        cuvant_nou: 'prietenie',
        de_ce: {
          intrebare: 'Cum ne facem prieteni?',
          legatura: 'Te-ai jucat vreodată cu un copil pe care nu-l cunoșteai?',
          explicatie: [
            'Prietenia începe cu un zâmbet și cu „Bună! Cum te cheamă?”',
            'Apoi întrebi: „Vrei să ne jucăm împreună?”',
            'Prietenii se ascultă și sunt buni unii cu alții.',
            'Prietenia crește când vă jucați des împreună.',
            'O prietenie frumoasă te face să zâmbești.',
            'Ne facem prieteni când ne jucăm frumos împreună.',
          ],
          pauza: 'Ce crezi, ce poți spune unui copil nou la joacă?',
          lumea_reala: 'Azi, zâmbește unui copil și întreabă-l cum îl cheamă.',
        },
        mic: ['Zâmbești și spui „Bună!”.', 'Vă jucați împreună.', 'Ne facem prieteni când ne jucăm frumos împreună.'],
        miscare: 'Fă cu mâna: „Bună!”. Bate palma cu un prieten închipuit. Acum dansați împreună: '
          + 'un pas la stânga, un pas la dreapta. Și o îmbrățișare mare!',
        joc: {
          intrebare: 'Ce faci ca să-ți faci un prieten?',
          variante: [{ emoji: '👋', nume: 'zâmbesc și spun „Bună!”' }, { emoji: '🙈', nume: 'mă ascund' }],
          corect: 0,
          indiciu: 'Fă cu mâna și zâmbește!',
        },
        dimineata: {
          intrebare: 'Îți amintești? Cu ce începe o prietenie?',
          variante: [{ emoji: '😠', nume: 'cu o încruntare' }, { emoji: '😊', nume: 'cu un zâmbet' }],
          corect: 1,
        },
        seara: {
          intreaba: 'Cu cine te-ai jucat azi? Ce ați făcut împreună?',
          sfat: 'Exersați acasă, cu jucăriile, cum intri într-un joc: ursulețul spune „Bună! Pot să mă joc și eu?”, '
            + 'iar păpușa răspunde. Copiii mai timizi prind curaj după ce au încercat întâi în joacă.',
        },
      },
      {
        zi: 4, id: 'impartim-asteptam', emoji: '⏳',
        idee: 'Când împărțim și așteptăm rândul, toți se joacă.',
        cuvant_nou: 'rândul',
        de_ce: {
          intrebare: 'De ce așteptăm rândul?',
          legatura: 'Ai fost vreodată la tobogan, unde erau mulți copii?',
          explicatie: [
            'Toboganul e unul singur, dar copiii sunt mulți.',
            'Dacă urcă toți deodată, nu mai merge nimeni.',
            'Așa că stăm unul după altul și așteptăm rândul.',
            'Acum e rândul tău, apoi e rândul prietenului.',
            'Uneori e greu să aștepți, dar rândul tău vine sigur.',
            'Când împărțim și așteptăm rândul, toți se joacă.',
          ],
          pauza: 'Ce crezi, ce poți face cât aștepți?',
          lumea_reala: 'Azi, la joacă, spune: „Acum tu, apoi eu!”',
        },
        mic: ['Acum tu, apoi eu.', 'Așteptăm puțin. Vine rândul!', 'Când împărțim și așteptăm rândul, toți se joacă.'],
        miscare: 'Ridică mâna dreaptă: e rândul ei. Acum mâna stângă: e rândul ei. '
          + 'Acum un picior, apoi celălalt. Fiecare își așteaptă rândul!',
        joc: {
          intrebare: 'Doi copii vor aceeași mașinuță. Ce fac?',
          variante: [{ emoji: '😭', nume: 'plâng amândoi' }, { emoji: '🙈', nume: 'o ascund' }, { emoji: '⏳', nume: 'se joacă pe rând' }],
          corect: 2,
          indiciu: 'Întâi unul, apoi celălalt.',
        },
        dimineata: {
          intrebare: 'Îți amintești? La tobogan, cum urcăm?',
          variante: [{ emoji: '🏃', nume: 'toți deodată, în grabă' }, { emoji: '⏳', nume: 'pe rând, unul după altul' }],
          corect: 1,
        },
        seara: {
          intreaba: 'Ce jucărie ai împărțit azi? Cum a fost?',
          sfat: 'Construiți un turn din cuburi pe rând, spunând de fiecare dată „rândul meu”, „rândul tău”. '
            + 'Așteptarea se învață puțin câte puțin; spuneți-i când ați observat că a așteptat.',
        },
      },
      {
        zi: 5, id: 'recapitulare-familia', emoji: '🌟', recapitulare: true,
        idee: 'Ne iubim, ne ajutăm și ne jucăm împreună.',
        intrebari: [
          {
            intrebare: 'Cine face parte din familie?',
            variante: [{ emoji: '🐻', nume: 'ursul din pădure' }, { emoji: '👵', nume: 'bunica' }],
            corect: 1,
            indiciu: 'Ea are grijă de tine când vii în vizită.',
          },
          {
            intrebare: 'Ce treabă mică poți face acasă?',
            variante: [{ emoji: '🌱', nume: 'ud floarea' }, { emoji: '🚗', nume: 'conduc mașina' }],
            corect: 0,
            indiciu: 'E o treabă pentru mâini mici.',
          },
          {
            intrebare: 'Cum îți faci un prieten nou?',
            variante: [{ emoji: '😠', nume: 'mă încrunt' }, { emoji: '🙈', nume: 'mă ascund' }, { emoji: '😊', nume: 'zâmbesc și spun „Bună!”' }],
            corect: 2,
            indiciu: 'Prietenia începe cu un zâmbet.',
          },
          {
            intrebare: 'Ce facem când vrem toți aceeași jucărie?',
            variante: [{ emoji: '⏳', nume: 'ne jucăm pe rând' }, { emoji: '😭', nume: 'plângem' }],
            corect: 0,
            indiciu: 'Întâi tu, apoi eu.',
          },
        ],
        seara: {
          intreaba: 'Cine sunt prietenii tăi? Ce vă place să faceți împreună?',
          sfat: 'Spuneți-i copilului un lucru pe care l-ați observat săptămâna aceasta: „Am văzut cum ai așteptat rândul '
            + 'la tobogan.” O laudă precisă îl ajută să repete gestul.',
        },
      },
    ],
  },

  // ───────────────────────────── Săptămâna 3 ─────────────────────────────
  {
    nr: 3, id: 'toamna', titlu: 'Toamna', emoji: '🍂', tema_anuala: 'Când, cum și de ce se întâmplă?',
    pentru_parinte: 'Săptămâna aceasta observăm toamna: de ce cad frunzele, ce fructe și legume se coc, '
      + 'de ce pleacă unele păsări și de ce ne îmbrăcăm mai gros.',
    weekend: {
      titlu: 'Colecția de toamnă',
      cum: 'Ieșiți la o plimbare și strângeți într-o pungă de hârtie frunze de culori diferite, o ghindă sau o castană '
        + '(de privit, nu de mâncat). Acasă, sortați-le după culoare sau după mărime și lipiți câteva frunze pe o foaie. '
        + 'Spălați-vă pe mâini după plimbare.',
    },
    zile: [
      {
        zi: 1, id: 'frunzele', emoji: '🍁',
        idee: 'Toamna, copacii își lasă frunzele să cadă.',
        cuvant_nou: 'se îngălbenesc',
        de_ce: {
          intrebare: 'De ce cad frunzele toamna?',
          legatura: 'Ai călcat vreodată pe frunze uscate? Fâș, fâș!',
          explicatie: [
            'Vara, copacul hrănește frunzele, iar ele sunt verzi.',
            'Toamna, zilele se fac mai scurte și mai reci.',
            'Copacul nu mai hrănește frunzele, iar ele se îngălbenesc.',
            'Unele se îngălbenesc, altele se înroșesc, apoi se usucă și cad.',
            'Copacul se odihnește peste iarnă. Primăvara face frunze noi.',
            'Toamna, copacii își lasă frunzele să cadă.',
          ],
          pauza: 'Ce crezi, primăvara copacul va avea iar frunze?',
          lumea_reala: 'Azi, caută o frunză galbenă și una verde. Pune-le una lângă alta.',
        },
        mic: ['Frunzele se îngălbenesc.', 'Fâș, fâș! Frunzele cad.', 'Toamna, copacii își lasă frunzele să cadă.'],
        miscare: 'Fă-te copac: brațele sus, ca niște crengi. Vine vântul! Leagănă-te încet. '
          + 'Acum fă-te frunză: te învârți ușor și cazi încet pe jos. Fâș!',
        joc: {
          intrebare: 'Ce culoare au multe frunze toamna?',
          variante: [{ emoji: '🔵', nume: 'albastre' }, { emoji: '🟣', nume: 'mov' }, { emoji: '🟡', nume: 'galbene' }],
          corect: 2,
          indiciu: 'Au culoarea soarelui.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Ce fac copacii toamna?',
          variante: [{ emoji: '🌸', nume: 'fac flori' }, { emoji: '🍂', nume: 'își lasă frunzele să cadă' }],
          corect: 1,
        },
        seara: {
          intreaba: 'De ce cad frunzele toamna?',
          sfat: 'Puneți o frunză verde și una îngălbenită între filele unei cărți groase. Peste câteva zile, '
            + 'priviți-le împreună: cum s-au schimbat?',
        },
      },
      {
        zi: 2, id: 'fructe-legume', emoji: '🍎',
        idee: 'Toamna se coc multe fructe și legume.',
        cuvant_nou: 'recoltă',
        de_ce: {
          intrebare: 'De ce avem atâtea fructe toamna?',
          legatura: 'Ai mușcat vreodată dintr-un măr zemos? Ronț!',
          explicatie: [
            'Primăvara, pomii au flori. Din flori cresc fructe mici.',
            'Toată vara, soarele le încălzește, iar ele cresc.',
            'Toamna, merele, strugurii și dovlecii sunt copți.',
            'Oamenii îi culeg. Culesul se numește recoltă.',
            'O recoltă bogată umple cămările pentru iarnă.',
            'Toamna se coc multe fructe și legume.',
          ],
          pauza: 'Ce crezi, ce a fost mărul înainte să fie măr?',
          lumea_reala: 'Azi, gustă un fruct de toamnă. Cum e: dulce sau acrișor?',
        },
        mic: ['Mere, pere, struguri. Mmm!', 'Dovleci mari și portocalii.', 'Toamna se coc multe fructe și legume.'],
        miscare: 'Hai la cules! Ridică-te pe vârfuri și culege un măr de sus. Pune-l în coș. '
          + 'Acum apleacă-te și scoate un morcov din pământ: trage, trage, hop! Ce recoltă!',
        joc: {
          intrebare: 'Ce crește într-un pom?',
          variante: [{ emoji: '🥕', nume: 'morcovul' }, { emoji: '🍎', nume: 'mărul' }],
          corect: 1,
          indiciu: 'Atârnă sus, pe o creangă.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Ce se coace toamna?',
          variante: [{ emoji: '🍇', nume: 'strugurii' }, { emoji: '⛄', nume: 'oamenii de zăpadă' }],
          corect: 0,
        },
        seara: {
          intreaba: 'Ce fruct de toamnă îți place cel mai mult?',
          sfat: 'Puneți pe masă câteva fructe și legume de toamnă (un măr, o pară, un morcov, o nucă). Copilul închide ochii, '
            + 'pipăie una și ghicește ce e. Apoi le spălați și gustați împreună din cele care vă plac.',
        },
      },
      {
        zi: 3, id: 'pasarile-calatoare', emoji: '🐦',
        idee: 'Unele păsări zboară toamna spre țări calde.',
        cuvant_nou: 'păsări călătoare',
        de_ce: {
          intrebare: 'De ce pleacă unele păsări toamna?',
          legatura: 'Ai văzut vreodată un stol de păsări zburând sus, pe cer?',
          explicatie: [
            'Rândunelele mănâncă gâze mici, care zboară prin aer.',
            'Toamna se face frig, iar gâzele nu mai zboară.',
            'Așa că rândunelele zboară departe, în țări calde.',
            'De aceea le spunem păsări călătoare.',
            'Primăvara, păsările călătoare se întorc la noi.',
            'Unele păsări zboară toamna spre țări calde.',
          ],
          pauza: 'Ce crezi, vrabia pleacă sau rămâne la noi iarna?',
          lumea_reala: 'Azi, uită-te la cer. Vezi păsări? Încotro zboară?',
        },
        mic: ['Se face frig.', 'Rândunelele pleacă departe, la cald.', 'Unele păsări zboară toamna spre țări calde.'],
        miscare: 'Fă-te rândunică! Desfă aripile larg. Zboară prin cameră, ușor, ușor. E drum lung! '
          + 'Odihnește-te puțin pe o creangă. Și iar zbori, spre soare!',
        joc: {
          intrebare: 'Unde zboară rândunelele toamna?',
          variante: [{ emoji: '☀️', nume: 'unde e cald' }, { emoji: '❄️', nume: 'unde e zăpadă' }],
          corect: 0,
          indiciu: 'Acolo găsesc gâze de mâncat.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Cum le spunem păsărilor care pleacă toamna?',
          variante: [{ emoji: '😴', nume: 'păsări somnoroase' }, { emoji: '🧳', nume: 'păsări călătoare' }],
          corect: 1,
        },
        seara: {
          intreaba: 'De ce pleacă rândunelele toamna?',
          sfat: 'La iarnă, puneți în balcon sau în curte câteva semințe de floarea-soarelui nesărate pentru păsările '
            + 'care rămân (vrăbii, pițigoi) și priviți-le împreună de la fereastră, în liniște.',
        },
      },
      {
        zi: 4, id: 'haine-groase', emoji: '🧥',
        idee: 'Când e frig, ne îmbrăcăm mai gros.',
        cuvant_nou: 'căldură',
        de_ce: {
          intrebare: 'De ce ne îmbrăcăm mai gros toamna?',
          legatura: 'Dimineața, când ieși afară, simți aerul rece pe obraji?',
          explicatie: [
            'Corpul tău face căldură, ca o sobiță mică.',
            'Afară, aerul rece ia din căldura ta.',
            'Haina groasă ține căldura lângă corp.',
            'Haina nu face căldură, doar o păstrează.',
            'Căciula și fularul țin cald capul și gâtul.',
            'Când e frig, ne îmbrăcăm mai gros.',
          ],
          pauza: 'Ce crezi, ce pui pe mâini când e frig?',
          lumea_reala: 'Azi, alege tu haina potrivită pentru vremea de afară.',
        },
        mic: ['Afară e frig. Brrr!', 'Punem haina și căciula.', 'Când e frig, ne îmbrăcăm mai gros.'],
        miscare: 'Hai să ne îmbrăcăm de joacă! Bagă o mână în mânecă, apoi pe cealaltă. Trage fermoarul: zzzip! '
          + 'Pune căciula pe cap. Înfășoară fularul. Gata, ești la cald!',
        joc: {
          intrebare: 'Ce îmbrăcăm când e frig afară?',
          variante: [{ emoji: '🧥', nume: 'o haină groasă' }, { emoji: '👕', nume: 'un tricou subțire' }],
          corect: 0,
          indiciu: 'Are mâneci lungi și ține de cald.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Ce ține căldura lângă corp?',
          variante: [{ emoji: '🧊', nume: 'gheața' }, { emoji: '🧣', nume: 'fularul și haina' }],
          corect: 1,
        },
        seara: {
          intreaba: 'Ce haine ai purtat azi ca să-ți fie cald?',
          sfat: 'Seara, pregătiți împreună hainele pentru a doua zi, așezate în ordinea în care se îmbracă. '
            + 'Lăsați copilul să încerce singur fermoarul și nasturii, chiar dacă durează mai mult.',
        },
      },
      {
        zi: 5, id: 'recapitulare-toamna', emoji: '🌟', recapitulare: true,
        idee: 'Toamna, natura se pregătește de iarnă.',
        intrebari: [
          {
            intrebare: 'Ce fac frunzele toamna?',
            variante: [{ emoji: '🌱', nume: 'cresc mici și verzi' }, { emoji: '🍂', nume: 'se îngălbenesc și cad' }],
            corect: 1,
            indiciu: 'Fâș, fâș! Le calci pe jos.',
          },
          {
            intrebare: 'Ce se coace toamna?',
            variante: [{ emoji: '🍇', nume: 'strugurii' }, { emoji: '🍦', nume: 'înghețata' }, { emoji: '⛄', nume: 'omul de zăpadă' }],
            corect: 0,
            indiciu: 'Crește în ciorchine, pe viță.',
          },
          {
            intrebare: 'Unde zboară rândunelele toamna?',
            variante: [{ emoji: '🧊', nume: 'la gheață' }, { emoji: '☀️', nume: 'la cald' }, { emoji: '🌙', nume: 'pe lună' }],
            corect: 1,
            indiciu: 'Acolo găsesc gâze de mâncat.',
          },
          {
            intrebare: 'Ce pui pe mâini când e frig?',
            variante: [{ emoji: '😎', nume: 'ochelari de soare' }, { emoji: '🧦', nume: 'șosete' }, { emoji: '🧤', nume: 'mănuși' }],
            corect: 2,
            indiciu: 'Au câte un loc pentru fiecare deget.',
          },
        ],
        seara: {
          intreaba: 'Ce ți-a plăcut cel mai mult la toamnă?',
          sfat: 'Pictați împreună un copac de toamnă: copilul își înmoaie degetele în acuarelă galbenă, roșie și maro '
            + 'și „pune” frunzele cu amprentele. Vorbiți despre culorile pe care le-ați văzut afară.',
        },
      },
    ],
  },

  // ───────────────────────────── Săptămâna 4 ─────────────────────────────
  {
    nr: 4, id: 'apa', titlu: 'Apa', emoji: '💧', tema_anuala: 'Când, cum și de ce se întâmplă?',
    pentru_parinte: 'Săptămâna aceasta aflăm despre apă: cum beau plantele apă, de unde vine ploaia, '
      + 'de ce ne spălăm cu apă și săpun și cum respiră peștii în apă.',
    weekend: {
      titlu: 'Plutește sau se scufundă?',
      cum: 'Umpleți un lighean cu apă și strângeți 6–8 obiecte sigure din casă (o lingură, un dop, o frunză, o piatră, '
        + 'o jucărie de plastic). Înainte de fiecare, copilul ghicește: „plutește” sau „se scufundă”, apoi încearcă. '
        + 'Stați tot timpul lângă copil când e apă la mijloc.',
    },
    zile: [
      {
        zi: 1, id: 'plantele-beau-apa', emoji: '🌱',
        idee: 'Plantele beau apă prin rădăcini.',
        cuvant_nou: 'rădăcină',
        de_ce: {
          intrebare: 'De ce udăm florile?',
          legatura: 'Ai văzut vreodată o floare cu frunzele lăsate în jos, obosite?',
          explicatie: [
            'Și plantele au nevoie de apă, ca tine.',
            'Ele nu au gură, dar au rădăcini.',
            'Rădăcina stă ascunsă în pământ.',
            'Rădăcina trage apa din pământ și o duce sus, în frunze.',
            'Cu apă, floarea stă dreaptă și verde.',
            'Plantele beau apă prin rădăcini.',
          ],
          pauza: 'Ce crezi, unde turnăm apa: pe petale sau în pământ?',
          lumea_reala: 'Azi, ajută un adult să ude o floare din casă.',
        },
        mic: ['Floarea are sete.', 'Turnăm apă în pământ.', 'Plantele beau apă prin rădăcini.'],
        miscare: 'Fă-te sămânță: ghemuiește-te jos, cât poți. Vine ploaia: pic, pic! Crești încet: întâi o tulpină, '
          + 'apoi frunze. Ridică brațele sus, spre soare. Ai înflorit!',
        joc: {
          intrebare: 'Ce îi trebuie unei flori ca să crească?',
          variante: [{ emoji: '🍫', nume: 'ciocolată' }, { emoji: '💧', nume: 'apă' }, { emoji: '🧦', nume: 'șosete' }],
          corect: 1,
          indiciu: 'O turnăm din stropitoare.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Unde turnăm apa pentru floare?',
          variante: [{ emoji: '🌱', nume: 'în pământ, la rădăcină' }, { emoji: '🌼', nume: 'pe petale' }],
          corect: 0,
        },
        seara: {
          intreaba: 'Cum bea apă o plantă?',
          sfat: 'Puneți o tulpină de țelină cu frunze sau o floare albă într-un pahar cu apă și câteva picături de colorant '
            + 'alimentar. A doua zi, priviți împreună frunzele colorate: apa a urcat prin tulpină.',
        },
      },
      {
        zi: 2, id: 'ploaia', emoji: '🌧️',
        idee: 'Ploaia e apă care a urcat la cer și a coborât.',
        cuvant_nou: 'abur',
        de_ce: {
          intrebare: 'De ce plouă?',
          legatura: 'Ai văzut cum aburește oglinda la baie, după duș?',
          explicatie: [
            'Soarele încălzește apa din bălți, din râuri și din mări.',
            'Apa caldă se face abur, ușor, și urcă.',
            'Sus e frig. Aburul se răcește și se face picături mici.',
            'Picăturile se adună în nori.',
            'Când picăturile se fac mari și grele, cad: pic, pic! Plouă.',
            'Ploaia e apă care a urcat la cer și a coborât.',
          ],
          pauza: 'Ce crezi, unde ajunge apa după ce plouă?',
          lumea_reala: 'Diseară, la baie, privește oglinda aburită. Desenează pe ea cu degetul.',
        },
        // Ideea are 10 cuvinte (peste limita de 8 la 3 ani): aici sunt doar pașii ei, fără s-o reformulăm.
        mic: ['Apa urcă sus, la cer.', 'Se face nor. Pic, pic!', 'Plouă!'],
        miscare: 'Fă-te picătură: ghemuiește-te jos, în baltă. Vine soarele! Urcă încet, ca aburul, până sus, pe vârfuri. '
          + 'Brrr, e frig sus! Și acum cazi: pic! Pic! Pic!',
        joc: {
          intrebare: 'Ce ne trebuie când plouă?',
          variante: [{ emoji: '☂️', nume: 'umbrela' }, { emoji: '😎', nume: 'ochelarii de soare' }],
          corect: 0,
          indiciu: 'Ne ține uscați, ca un acoperiș mic.',
        },
        dimineata: {
          intrebare: 'Îți amintești? De unde cade ploaia?',
          variante: [{ emoji: '🌳', nume: 'din copac' }, { emoji: '☁️', nume: 'din nori' }, { emoji: '🏠', nume: 'de pe casă' }],
          corect: 1,
        },
        seara: {
          intreaba: 'Unde se duce apa din băltoacă când iese soarele?',
          sfat: 'După duș, desenați împreună cu degetul pe oglinda aburită și spuneți-i: „Aburul s-a făcut picături '
            + 'pe oglinda rece, ca sus, în nori.”',
        },
      },
      {
        zi: 3, id: 'apa-si-sapunul', emoji: '🧼',
        idee: 'Apa și săpunul spală microbii de pe mâini.',
        cuvant_nou: 'spumă',
        de_ce: {
          intrebare: 'De ce ne spălăm cu săpun?',
          legatura: 'După joaca în nisip, cum arată mâinile tale?',
          explicatie: [
            'Pe mâini se lipesc murdăria și microbii, prea mici de văzut.',
            'Doar cu apă, unii rămân lipiți de piele.',
            'Săpunul face spumă și îi desprinde de pe piele.',
            'Apoi apa ia spuma și o duce la scurgere.',
            'Freacă bine, cu multă spumă, cât numeri până la douăzeci.',
            'Apa și săpunul spală microbii de pe mâini.',
          ],
          pauza: 'Ce crezi, ne spălăm pe mâini înainte să mâncăm?',
          lumea_reala: 'Azi, înainte de masă, fă multă spumă pe mâini.',
        },
        mic: ['Apă, săpun, spumă!', 'Frecăm, frecăm, clătim.', 'Apa și săpunul spală microbii de pe mâini.'],
        miscare: 'Hai să ne spălăm de joacă! Deschide robinetul: fâșșș. Freacă palmele, apoi degetele, unul câte unul. '
          + 'Fă spumă și pe spatele mâinilor. Clătește și șterge-te cu prosopul.',
        joc: {
          intrebare: 'Cu ce spălăm microbii de pe mâini?',
          variante: [{ emoji: '🍯', nume: 'cu miere' }, { emoji: '🖍️', nume: 'cu creioane' }, { emoji: '🧼', nume: 'cu apă și săpun' }],
          corect: 2,
          indiciu: 'Face multă spumă.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Ce face săpunul pe mâini?',
          variante: [{ emoji: '🎨', nume: 'face culori' }, { emoji: '🧼', nume: 'face spumă' }],
          corect: 1,
        },
        seara: {
          intreaba: 'Ce fac apa și săpunul pe mâinile tale?',
          sfat: 'Presărați puțin piper măcinat pe apa dintr-o farfurie. Copilul atinge apa cu un deget înmuiat în săpun, '
            + 'iar piperul „fuge” spre margini. E un mic experiment amuzant despre puterea săpunului.',
        },
      },
      {
        zi: 4, id: 'pestii', emoji: '🐟',
        idee: 'Peștii iau aerul din apă cu branhiile.',
        cuvant_nou: 'branhii',
        de_ce: {
          intrebare: 'Cum respiră peștii în apă?',
          legatura: 'Tu respiri aer, cu nasul și cu gura.',
          explicatie: [
            'În apă e și puțin aer, amestecat cu ea.',
            'Peștii au în părțile capului niște deschideri: branhiile.',
            'Peștele ia apă în gură și o trece prin branhii.',
            'Branhiile iau aerul din apă, iar apa iese afară.',
            'De aceea peștii pot sta mereu în apă.',
            'Peștii iau aerul din apă cu branhiile.',
          ],
          pauza: 'Ce crezi, unde mai trăiesc pești, în afară de acvariu?',
          lumea_reala: 'Azi, privește un pește într-o carte sau într-un acvariu. Vezi branhiile?',
        },
        mic: ['Peștele înoată în apă.', 'Face cu gura: bul, bul!', 'Peștii iau aerul din apă cu branhiile.'],
        miscare: 'Fă-te pește! Lipește brațele de corp și unduiește-te încet. Deschide gura și închide-o: bul, bul. '
          + 'Mișcă mâinile lângă cap, ca branhiile. Înoată prin cameră!',
        joc: {
          intrebare: 'Unde trăiește peștele?',
          variante: [{ emoji: '🌳', nume: 'în copac' }, { emoji: '☁️', nume: 'în nori' }, { emoji: '🌊', nume: 'în apă' }],
          corect: 2,
          indiciu: 'Acolo înoată toată ziua.',
        },
        dimineata: {
          intrebare: 'Îți amintești? Cu ce iau peștii aerul din apă?',
          variante: [{ emoji: '🐟', nume: 'cu branhiile' }, { emoji: '👃', nume: 'cu nasul' }],
          corect: 0,
        },
        seara: {
          intreaba: 'Cum respiră peștii în apă?',
          sfat: 'Faceți împreună un „acvariu” dintr-o cutie: copilul desenează pești, alge și pietricele, '
            + 'iar dumneavoastră îl ajutați să le decupeze. Desenați la fiecare pește branhiile: două liniuțe lângă cap.',
        },
      },
      {
        zi: 5, id: 'recapitulare-apa', emoji: '🌟', recapitulare: true,
        idee: 'Plantele, animalele și oamenii au nevoie de apă.',
        intrebari: [
          {
            intrebare: 'Ce bea floarea ca să crească?',
            variante: [{ emoji: '🥛', nume: 'lapte' }, { emoji: '💧', nume: 'apă' }],
            corect: 1,
            indiciu: 'Plantele o beau prin rădăcini.',
          },
          {
            intrebare: 'Ce cade din nori?',
            variante: [{ emoji: '🍎', nume: 'mere' }, { emoji: '🧸', nume: 'jucării' }, { emoji: '🌧️', nume: 'ploaia' }],
            corect: 2,
            indiciu: 'Pic, pic! Ne trebuie umbrela.',
          },
          {
            intrebare: 'Cu ce ne spălăm pe mâini?',
            variante: [{ emoji: '🧼', nume: 'cu apă și săpun' }, { emoji: '🍯', nume: 'cu miere' }],
            corect: 0,
            indiciu: 'Face multă spumă.',
          },
          {
            intrebare: 'Cine are branhii?',
            variante: [{ emoji: '🐱', nume: 'pisica' }, { emoji: '🐟', nume: 'peștele' }, { emoji: '🐦', nume: 'pasărea' }],
            corect: 1,
            indiciu: 'Trăiește în apă și înoată.',
          },
        ],
        seara: {
          intreaba: 'Unde ai văzut apă azi?',
          sfat: 'Căutați împreună apa în jur: la robinet, în cană, în ghiveciul florii, în norii de pe cer, '
            + 'pe geam când plouă. Copilul numără locurile pe degete.',
        },
      },
    ],
  },
];
