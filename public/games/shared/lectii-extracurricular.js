/*
 * Lecții extracurriculare (aceleași la clasele I–IV): educație rutieră, siguranță și prim ajutor,
 * educație financiară, educație ecologică, siguranță online, cultură generală („Știați că?”).
 * Exercițiile lecțiilor se amestecă în joc cu cele generate în banca-extracurricular.js.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  /** Adaugă aceeași unitate la toate clasele. */
  const toateClasele = (materia, unitate, lista) => [1, 2, 3, 4].forEach((g) => L.adauga(materia, g, unitate, lista));

  // =================================================================== 🚦 EDUCAȚIE RUTIERĂ
  toateClasele('rutiera', 'Pe stradă, în siguranță', [
    ['pieton', 'Pietonul: trotuarul și jocul în siguranță', [
      ['Pe unde merge pietonul în oraș?', 'pe trotuar', 'pe mijlocul străzii|pe pista de biciclete|printre mașini', '🚶'],
      ['Unde ne jucăm cu mingea?', 'în parc sau în curtea școlii', 'pe stradă|lângă calea ferată|în parcare', '⚽'],
      ['Pe ce parte a drumului mergem când nu există trotuar?', 'pe marginea din stânga, cu fața spre mașini', 'pe mijloc|pe marginea din dreapta, cu spatele la mașini|în zigzag', '↩️'],
      ['Cu cine mergem pe stradă când suntem mici?', 'cu un adult, ținându-l de mână', 'singuri, alergând|cu un câine fără lesă|cu un copil mai mic', '👨‍👧'],
      ['Ce facem cu telefonul când mergem pe stradă?', 'îl ținem în buzunar și suntem atenți la drum', 'ne uităm în el tot timpul|ne jucăm pe el pe zebră|ascultăm muzică tare', '📱'],
    ]],
    ['traversarea', 'Semaforul și traversarea străzii', [
      ['Ce înseamnă omulețul roșu de la semafor?', 'stai, nu traversa', 'traversează repede|e voie dacă nu vin mașini|aleargă', '🔴'],
      ['Ce înseamnă omulețul verde?', 'poți traversa, după ce te asiguri', 'stai pe loc|întoarce-te acasă|pornește mașina', '🟢'],
      ['Cum se mai numește trecerea de pietoni?', 'zebra', 'girafa|banda roșie|tunelul', '🦓'],
      ['De ce nu traversăm printre mașinile parcate?', 'șoferii nu ne văd', 'mașinile ne mușcă|e prea departe|e interzis să privim mașinile', '🚗'],
      ['Ce facem înainte să traversăm, chiar la verde?', 'ne uităm în stânga și în dreapta', 'închidem ochii|alergăm|ne legăm șireturile pe zebră', '👀'],
    ]],
  ]);
  toateClasele('rutiera', 'Semne și vehicule', [
    ['indicatoare', 'Indicatoarele rutiere', [
      ['Ce culoare are indicatorul STOP?', 'roșu', 'verde|albastru|galben', '🛑'],
      ['Ce ne arată indicatoarele de pe marginea drumului?', 'reguli și informații pentru cei din trafic', 'reclame la jucării|numele copiilor|vremea de mâine', '🚸'],
      ['Ce arată indicatorul cu doi copii care merg?', 'atenție, copii (școală în apropiere)', 'loc de joacă interzis|parcare pentru părinți|magazin de jucării', '🚸'],
      ['Ce formă au indicatoarele de avertizare?', 'triunghi', 'cerc|pătrat|stea', '⚠️'],
      ['Ce formă au indicatoarele de obligare?', 'cerc albastru', 'triunghi roșu|octogon|pătrat galben', '🔵'],
    ]],
    ['bicicleta', 'Biciclistul și pasagerul', [
      ['Ce purtăm pe cap când mergem cu bicicleta?', 'casca', 'căciula|coroana|șapca întoarsă', '⛑️'],
      ['Unde mergem cu bicicleta în oraș?', 'pe pista pentru biciclete sau în parc', 'pe trotuarul aglomerat, repede|pe autostradă|pe calea ferată', '🚲'],
      ['Ce trebuie să aibă bicicleta ca să frâneze?', 'frâne bune', 'o sonerie tare|panglici colorate|un coș', '🛑'],
      ['Ce facem în mașină înainte să pornească?', 'ne punem centura', 'deschidem geamul|ne ridicăm în picioare|ne mutăm în față', '🔒'],
      ['Ce facem când auzim sirena unei ambulanțe?', 'ne ferim și o lăsăm să treacă', 'alergăm după ea|traversăm repede prin fața ei|ne astupăm ochii', '🚑'],
    ]],
  ]);

  // =================================================================== 🚨 SIGURANȚĂ ȘI PRIM AJUTOR
  toateClasele('siguranta', 'Situații de urgență', [
    ['urgente', 'Numărul 112 și cererea de ajutor', [
      ['Ce număr formăm în caz de urgență?', '112', '000|999|555', '☎️'],
      ['Ce spunem la 112?', 'ce s-a întâmplat și adresa', 'o poveste|numele jucăriilor|nimic, închidem', '📍'],
      ['Ce facem dacă vedem fum ieșind dintr-o casă?', 'anunțăm un adult sau sunăm la 112', 'ne apropiem să vedem|aruncăm apă pe geam|ne facem că nu vedem', '💨'],
      ['Ce facem dacă ne pierdem de părinți în parc?', 'rămânem pe loc și cerem ajutor unui adult de încredere (de ex. un polițist)', 'plecăm singuri acasă|urcăm în prima mașină|ne ascundem', '🧭'],
      ['De ce e bine să știm adresa de acasă?', 'ca să le-o putem spune salvatorilor', 'ca s-o spunem pe internet|ca s-o scriem pe ghiozdan mare|nu e nevoie', '🏠'],
    ]],
    ['cutremur-incendiu', 'Cutremurul și incendiul', [
      ['Ce facem în clasă când începe un cutremur?', 'ne ghemuim sub bancă și ne protejăm capul', 'fugim pe scări|ne urcăm pe bancă|stăm lângă geam', '🌍'],
      ['Ce NU folosim când ieșim dintr-o clădire în caz de incendiu?', 'liftul', 'scările|ieșirea de urgență|ușa principală', '🛗'],
      ['Ce facem dacă ne iau foc hainele?', 'ne oprim, ne aruncăm pe jos și ne rostogolim', 'alergăm repede|suflăm în foc|sărim în sus', '🔥'],
      ['De ce facem exerciții de evacuare la școală?', 'ca să știm ce să facem calm, în caz de pericol', 'ca să pierdem ora|ca să ne jucăm de-a v-ați ascunselea|pentru o notă', '🏫'],
      ['Unde ne adunăm după ce ieșim din școală la un exercițiu?', 'în locul stabilit, cu învățătoarea', 'acasă|la magazin|fiecare unde vrea', '📍'],
    ]],
  ]);
  toateClasele('siguranta', 'Siguranța mea de zi cu zi', [
    ['prim-ajutor', 'Primul ajutor', [
      ['Ce folosim ca să curățăm o rană mică?', 'apă curată și săpun', 'noroi|suc|pastă de dinți', '🧼'],
      ['Ce facem întâi când un coleg s-a lovit rău?', 'chemăm un adult', 'îl ridicăm forțat|râdem|plecăm', '🆘'],
      ['Ce ne ajută la o arsură mică?', 'apa rece de la robinet', 'untul|uleiul|gheața ținută direct mult timp', '💧'],
      ['Ce ținem într-o trusă de prim ajutor?', 'plasturi și fașă', 'bomboane și jucării|chei|creioane', '🧰'],
      ['Ce facem dacă ne simțim rău la școală?', 'îi spunem învățătoarei', 'nu spunem nimănui|plecăm singuri acasă|luăm medicamente de la colegi', '🤒'],
    ]],
    ['acasa', 'Pericole acasă și străinii', [
      ['De ce nu atingem prizele?', 'putem lua curent (electrocutare)', 'sunt murdare|sunt prea sus|fac zgomot', '🔌'],
      ['Cine are voie să ne dea medicamente?', 'doar părinții sau medicul', 'orice coleg|un necunoscut|oricine are bomboane', '💊'],
      ['Ce facem dacă găsim chibrituri?', 'le dăm unui adult', 'le aprindem|le luăm la școală|ne jucăm cu ele', '🔥'],
      ['Un necunoscut ne cheamă la mașina lui. Ce facem?', 'nu mergem și anunțăm un adult', 'mergem să vedem|îi spunem unde locuim|urcăm în mașină', '🚫'],
      ['Ce facem dacă vedem o sârmă electrică ruptă pe jos?', 'nu ne apropiem și anunțăm un adult', 'o ridicăm|sărim peste ea|o atingem cu un băț', '⚡'],
    ]],
  ]);

  // =================================================================== 💰 EDUCAȚIE FINANCIARĂ
  toateClasele('financiara', 'Banii și cumpărăturile', [
    ['banii', 'Banii românești: lei și bani', [
      ['Care este moneda țării noastre?', 'leul', 'euro|dolarul|lira', '🇷🇴'],
      ['Cum arată banii de hârtie?', 'sunt bancnote', 'sunt monede|sunt cartele|sunt bilete de tren', '💵'],
      ['Cum se numesc banii de metal?', 'monede', 'bancnote|carduri|cecuri', '🪙'],
      ['Ce valoare are mai mult: o bancnotă de 10 lei sau o monedă de 50 de bani?', 'bancnota de 10 lei', 'moneda de 50 de bani|au aceeași valoare|niciuna', '⚖️'],
      ['Ce putem folosi la plată, în locul banilor de hârtie?', 'un card bancar', 'o frunză|un bilețel scris|o poză cu bani', '💳'],
    ]],
    ['cumparaturi', 'La cumpărături: preț și rest', [
      ['Ce arată eticheta de pe un produs?', 'prețul', 'vremea|ora|numele vânzătorului', '🏷️'],
      ['Ce primim dacă dăm mai mulți bani decât costă produsul?', 'rest', 'o amendă|un cadou|nimic', '💰'],
      ['Ai 10 lei și cumperi o carte de 7 lei. Cât rest primești?', '3 lei', '2 lei|4 lei|17 lei', '📘'],
      ['Ce facem înainte să mergem la cumpărături?', 'o listă cu ce avem nevoie', 'nimic|un desen|o petrecere', '📝'],
      ['De ce comparăm prețurile?', 'ca să alegem varianta potrivită și să nu risipim banii', 'ca să ne plictisim|ca să cumpărăm mai mult|ca să stricăm etichetele', '🔍'],
    ]],
  ]);
  toateClasele('financiara', 'Economisim și alegem înțelept', [
    ['economii', 'Economisirea, nevoi și dorințe', [
      ['Unde punem banii strânși de copii?', 'în pușculiță', 'sub preș|în coșul de gunoi|în buzunarul colegului', '🐷'],
      ['Ce înseamnă să economisim?', 'să punem bani deoparte pentru mai târziu', 'să cheltuim totul|să pierdem bani|să împrumutăm mereu', '🏦'],
      ['Care este o nevoie?', 'mâncarea', 'o jucărie nouă|o consolă|bomboanele', '🍞'],
      ['Care este o dorință?', 'un joc video nou', 'apa|haine de iarnă|medicamente', '🎮'],
      ['Ce este un buget?', 'un plan pentru banii pe care îi avem', 'o mașină|un tip de monedă|un magazin', '📊'],
    ]],
  ]);

  // =================================================================== 🌍 EDUCAȚIE ECOLOGICĂ
  toateClasele('ecologie', 'Prietenii naturii', [
    ['reciclarea', 'Reciclarea: containerele colorate', [
      ['În ce container punem hârtia și cartonul?', 'albastru', 'galben|verde|maro', '📦'],
      ['În ce container punem sticlele de plastic?', 'galben', 'albastru|verde|maro', '🧴'],
      ['În ce container punem borcanele de sticlă?', 'verde', 'galben|albastru|maro', '🫙'],
      ['Ce semn arată că un ambalaj se poate recicla?', 'trei săgeți în cerc', 'o inimă|o stea|o coroană', '♻️'],
      ['De ce reciclăm?', 'ca să avem mai puțin gunoi și să protejăm natura', 'ca să umplem gropile de gunoi|ca să cumpărăm mai mult|nu are rost', '🌍'],
    ]],
    ['apa-energie', 'Economisim apa și energia', [
      ['Ce facem cu robinetul cât ne săpunim mâinile?', 'îl închidem', 'îl lăsăm deschis|îl deschidem mai tare|îl stricăm', '🚰'],
      ['Ce facem cu lumina când ieșim din cameră?', 'o stingem', 'o lăsăm aprinsă|aprindem încă una|o acoperim', '💡'],
      ['Ce consumă mai puțină apă?', 'un duș scurt', 'o baie în cada plină|apa lăsată să curgă|spălatul jucăriilor sub robinet ore întregi', '🚿'],
      ['Ce sursă de energie nu poluează?', 'soarele', 'cărbunele|benzina|petrolul', '☀️'],
      ['Ce putem face cu apa de la spălatul legumelor?', 'să udăm florile', 's-o bem|s-o aruncăm în stradă|nimic', '🪴'],
    ]],
    ['natura', 'Natura ocrotită: plante și animale', [
      ['Ce animal ocrotit este simbolul multor parcuri din România?', 'zimbrul', 'leul|pinguinul|zebra', '🦬'],
      ['Ce nu rupem niciodată de pe munte, fiindcă e ocrotită?', 'floarea de colț', 'iarba|o frunză căzută|un fir de păpădie din curte', '🌼'],
      ['Unde trăiesc pelicanii din România?', 'în Delta Dunării', 'în Carpați|în București|în peșteri', '🦩'],
      ['Ce facem cu gunoiul după un picnic?', 'îl luăm cu noi și îl aruncăm la coș', 'îl lăsăm în iarbă|îl îngropăm|îl aruncăm în râu', '🧺'],
      ['Ce putem face pentru păsări iarna?', 'să le punem semințe în căsuțe', 'să le alungăm|să le distrugem cuiburile|nimic', '🐦'],
    ]],
  ]);

  // =================================================================== 🔐 SIGURANȚĂ ONLINE
  toateClasele('online', 'Internetul, în siguranță', [
    ['parolele', 'Parole și conturi', [
      ['Cui spunem parola?', 'doar părinților', 'colegilor|oricui o cere|pe internet', '🔐'],
      ['Cum este o parolă bună?', 'lungă, cu litere, cifre și semne', 'scurtă, ca 1234|numele nostru|„parola”', '💪'],
      ['Ce facem dacă uităm parola?', 'cerem ajutorul unui părinte', 'încercăm parolele colegilor|ne supărăm|spargem tableta', '🧑‍🤝‍🧑'],
      ['De ce nu folosim aceeași parolă peste tot?', 'dacă o află cineva, intră în toate conturile', 'pentru că se termină|pentru că e interzis să o repetăm|nu contează', '🔑'],
      ['Ce facem pe un calculator al altcuiva, după ce terminăm?', 'ieșim din cont (ne deconectăm)', 'lăsăm contul deschis|salvăm parola acolo|o scriem pe ecran', '🚪'],
    ]],
    ['datele', 'Datele mele personale', [
      ['Ce sunt datele personale?', 'informații despre noi: nume, adresă, telefon', 'jocurile preferate|culorile curcubeului|numele planetelor', '🪪'],
      ['Spunem adresa de acasă unui necunoscut din joc?', 'nu', 'da|doar dacă e drăguț|doar duminica', '🏠'],
      ['Postăm o poză în care se vede numele școlii?', 'nu, fiindcă arată unde ne găsim', 'da, oricând|da, dacă e frumoasă|da, cu adresa', '📸'],
      ['Cine poate vedea ce postăm public pe internet?', 'oricine, chiar și necunoscuți', 'doar mama|doar prietenii|nimeni', '🌐'],
      ['Ce facem dacă un joc ne cere numărul de telefon?', 'întrebăm un părinte', 'îl scriem repede|scriem numărul unui coleg|scriem adresa', '📵'],
    ]],
    ['comportament', 'Comportamentul online', [
      ['Cum vorbim cu colegii pe grupul clasei?', 'politicos, la fel ca față în față', 'cu jigniri|cu mesaje urâte|cu glume despre alții', '💬'],
      ['Ce facem dacă cineva ne trimite un mesaj care ne sperie?', 'spunem imediat unui adult de încredere', 'ținem secret|răspundem urât|îl trimitem mai departe', '😟'],
      ['Ce facem înainte să descărcăm un joc?', 'cerem voie părinților', 'apăsăm pe orice buton|dăm datele cardului|descarcăm de pe orice site', '⬇️'],
      ['E adevărat tot ce scrie pe internet?', 'nu, trebuie să verificăm', 'da, întotdeauna|da, dacă are poze|da, dacă e scris cu majuscule', '📰'],
      ['De ce facem pauze de la ecran?', 'ca să ne odihnim ochii și să ne mișcăm', 'ca să se încarce internetul|ca să se supere tableta|nu e nevoie', '👀'],
    ]],
  ]);

  // =================================================================== 💡 CULTURĂ GENERALĂ
  toateClasele('cultura', 'Știați că?', [
    ['spatiul', 'Soarele, Luna și planetele', [
      ['Pe ce planetă locuim?', 'Pământul', 'Marte|Jupiter|Luna', '🌍'],
      ['Ce luminează Pământul ziua?', 'Soarele', 'Luna|stelele|becurile', '☀️'],
      ['Ce vedem noaptea pe cer, care își schimbă forma (fazele)?', 'Luna', 'Soarele|norii|curcubeul', '🌙'],
      ['Care planetă este cea mai apropiată de Soare?', 'Mercur', 'Neptun|Pământ|Jupiter', '☀️'],
      ['Cum se numește omul care zboară în spațiu?', 'astronaut (cosmonaut)', 'pilot de curse|scafandru|marinar', '👩‍🚀'],
    ]],
    ['animale', 'Lumea minunată a animalelor', [
      ['Câte picioare are o insectă?', '6', '4|8|10', '🐞'],
      ['Ce animal are gâtul cel mai lung?', 'girafa', 'elefantul|calul|câinele', '🦒'],
      ['Ce pasăre nu poate zbura, dar înoată foarte bine?', 'pinguinul', 'vrabia|vulturul|rândunica', '🐧'],
      ['Ce animal face pânză?', 'păianjenul', 'albina|furnica|melcul', '🕸️'],
      ['Ce animal își poartă casa în spate?', 'melcul', 'iepurele|vulpea|veverița', '🐌'],
    ]],
    ['romani', 'Români care au schimbat lumea', [
      ['Ce a inventat Petrache Poenaru?', 'stiloul', 'avionul|telefonul|becul', '🖋️'],
      ['Cu ce a zburat Aurel Vlaicu?', 'cu un avion construit de el', 'cu o rachetă|cu un balon de săpun|cu o barcă', '✈️'],
      ['Ce sportivă româncă a obținut primul 10 la gimnastică, la Olimpiadă?', 'Nadia Comăneci', 'Simona Halep|Ana Aslan|Elena Văcărescu', '🤸'],
      ['Ce medic român a descoperit insulina?', 'Nicolae Paulescu', 'Victor Babeș|Henri Coandă|Traian Vuia', '💉'],
      ['Cine a fost primul român care a zburat în spațiu?', 'Dumitru Prunariu', 'Aurel Vlaicu|Gheorghe Hagi|Ion Creangă', '🚀'],
    ]],
    ['lumea', 'Lumea mare și corpul nostru', [
      ['Pe ce continent se află România?', 'Europa', 'Asia|Africa|America', '🌍'],
      ['Care este capitala României?', 'București', 'Cluj-Napoca|Iași|Timișoara', '🇷🇴'],
      ['Ce organ ne ajută să gândim?', 'creierul', 'stomacul|genunchiul|cotul', '🧠'],
      ['Cu ce măsurăm temperatura?', 'cu termometrul', 'cu rigla|cu ceasul|cu cântarul', '🌡️'],
      ['Ce este Everest?', 'cel mai înalt munte din lume', 'un oraș|un râu|o planetă', '🏔️'],
    ]],
  ]);
  // =================================================================== ♟️ ȘAH PENTRU ÎNCEPĂTORI
  toateClasele('sah', 'Tabla și piesele', [
    ['tabla', 'Tabla de șah', [
      ['Câte câmpuri are tabla de șah?', '64', '32|100|48', '♟️', 'Tabla are 8 rânduri a câte 8 câmpuri: 8 × 8 = 64.'],
      ['Ce culoare are câmpul din colțul din dreapta-jos, la fiecare jucător?', 'alb (deschis)', 'negru (închis)|roșu|depinde de joc', '⬜', 'Regula: „alb la dreapta”.'],
      ['Cu ce litere sunt notate coloanele tablei?', 'de la a la h', 'de la a la z|de la 1 la 8|de la A la D', '🔤'],
      ['Cu ce sunt notate rândurile tablei?', 'cu numerele de la 1 la 8', 'cu literele a–h|cu numerele 1–10|cu culori', '🔢'],
      ['Ce culori au câmpurile tablei?', 'deschise și închise, pe rând', 'toate albe|toate negre|roșii și verzi', '🏁'],
    ]],
    ['piesele', 'Piesele de șah', [
      ['Câte piese are fiecare jucător la începutul jocului?', '16', '8|32|12', '♙', '8 pioni, 2 turnuri, 2 cai, 2 nebuni, o damă și un rege.'],
      ['Câți pioni are fiecare jucător?', '8', '6|10|16', '♙'],
      ['Care este cea mai importantă piesă?', 'regele', 'dama|turnul|pionul', '♔', 'Dacă regele nu mai poate scăpa, partida e pierdută.'],
      ['Care este cea mai puternică piesă?', 'dama (regina)', 'pionul|calul|regele', '♕'],
      ['Cine mută primul într-o partidă de șah?', 'jucătorul cu piesele albe', 'jucătorul cu piesele negre|cel mai mic|cel care câștigă la zaruri', '♔'],
    ]],
  ]);
  toateClasele('sah', 'Cum se mută piesele', [
    ['mutari-1', 'Pionul, turnul și nebunul', [
      ['Cum se mută pionul?', 'înainte, câte un câmp (la prima mutare poate 2)', 'înapoi|în orice direcție|în formă de L', '♙'],
      ['Cum ia (capturează) pionul o piesă?', 'pe diagonală, înainte', 'drept înainte|înapoi|sărind peste ea', '♙'],
      ['Cum se mută turnul?', 'în linie dreaptă: înainte, înapoi sau lateral', 'doar pe diagonală|în formă de L|doar un câmp', '♖'],
      ['Cum se mută nebunul?', 'pe diagonală, oricâte câmpuri libere', 'drept înainte|în formă de L|doar un câmp', '♗'],
      ['Pe ce câmpuri rămâne mereu un nebun?', 'pe câmpuri de aceeași culoare', 'doar pe margine|pe orice culoare|doar în colțuri', '♗', 'Mergând pe diagonală, nebunul nu își schimbă niciodată culoarea câmpului.'],
    ]],
    ['mutari-2', 'Calul, dama și regele', [
      ['Cum se mută calul?', 'în formă de L (2 câmpuri într-o parte și 1 în lateral)', 'pe diagonală|în linie dreaptă|doar un câmp', '♘'],
      ['Ce piesă poate sări peste alte piese?', 'calul', 'turnul|nebunul|dama', '♘'],
      ['Cum se mută dama?', 'ca turnul și ca nebunul: drept și pe diagonală', 'doar în L|doar un câmp|doar înainte', '♕'],
      ['Cum se mută regele?', 'câte un singur câmp, în orice direcție', 'oricâte câmpuri|în formă de L|doar pe diagonală', '♔'],
      ['Poate regele să meargă pe un câmp atacat de adversar?', 'nu, niciodată', 'da, oricând|doar la început|doar dacă e alb', '♔'],
    ]],
  ]);
  toateClasele('sah', 'Primele reguli', [
    ['reguli', 'Șah, mat și pat', [
      ['Ce înseamnă „șah” în timpul partidei?', 'regele este atacat', 'partida s-a terminat|ai câștigat o damă|e rândul tău de două ori', '⚠️'],
      ['Ce înseamnă „șah mat”?', 'regele este atacat și nu mai poate scăpa', 'regele a ajuns în colț|e remiză|ai pierdut un pion', '🏆'],
      ['Ce este „patul”?', 'jucătorul nu e în șah, dar nu mai poate muta nimic', 'un fel de șah mat|o piesă nouă|mutarea calului', '🤝', 'Patul se încheie cu remiză (egalitate).'],
      ['Cum se numește o partidă terminată la egalitate?', 'remiză', 'mat|șah|rocadă', '🤝'],
      ['Ce faci când îți e regele în șah?', 'îl scoți din șah chiar la mutarea următoare', 'nu faci nimic|muți alt pion oarecare|ceri să muți de două ori', '♔'],
    ]],
    ['speciale', 'Rocada și transformarea pionului', [
      ['Ce este rocada?', 'o mutare a regelui împreună cu un turn', 'o mutare a calului|o săritură a pionului|un fel de remiză', '🏰'],
      ['Cu câte câmpuri se mută regele la rocadă?', '2', '1|3|4', '♔'],
      ['Ce se întâmplă cu pionul care ajunge pe ultimul rând?', 'se transformă într-o altă piesă (de obicei damă)', 'iese din joc|se întoarce la început|devine rege', '♙'],
      ['Când NU ai voie să faci rocada?', 'când regele sau turnul s-au mutat deja', 'când ai mutat un pion|la prima mutare|când e sâmbătă', '🏰'],
      ['Câți pioni valorează un turn?', '5', '3|1|9', '♖', 'Valori: pion 1, cal 3, nebun 3, turn 5, damă 9.'],
    ]],
  ]);

  // =================================================================== 🎭 TRADIȚII ȘI OBICEIURI ROMÂNEȘTI
  toateClasele('traditii', 'Sărbătorile anului', [
    ['iarna', 'Sărbătorile de iarnă', [
      ['Ce cântă copiii în Ajunul Crăciunului, din casă în casă?', 'colinde', 'imnul|cântece de leagăn|cântece de vacanță', '🎄'],
      ['Ce urare se spune în ultima zi a anului, cu clopoței și bici?', 'Plugușorul', 'Colindul de stea|Hora Unirii|Paparuda', '🔔'],
      ['Ce obicei fac copiii pe 1 ianuarie, cu o crenguță împodobită?', 'Sorcova', 'Mărțișorul|Încondeiatul ouălor|Caloianul', '🌸'],
      ['Ce punem la fereastră în seara de 5 decembrie?', 'ghetuțele curate, pentru Moș Nicolae', 'ouă roșii|un mărțișor|o coroniță de flori', '👢'],
      ['Ce sărbătorim pe 6 ianuarie, când se sfințește apa?', 'Boboteaza', 'Paștele|Sânzienele|Dragobetele', '💧'],
    ]],
    ['primavara-vara', 'Sărbătorile de primăvară și vară', [
      ['Ce dăruim pe 1 martie?', 'mărțișoare', 'ouă roșii|cozonac|colinde', '🌷'],
      ['Ce culori are șnurul de mărțișor?', 'alb și roșu', 'albastru și galben|verde și negru|roz și mov', '🎀'],
      ['Ce vopsim de Paște?', 'ouă', 'brazi|ghetuțe|clopoței', '🥚'],
      ['Ce răspundem la „Hristos a înviat!”?', '„Adevărat a înviat!”', '„La mulți ani!”|„Noapte bună!”|„Poftă bună!”', '🕊️'],
      ['Ce flori se adună de Sânziene, pe 24 iunie?', 'flori galbene de sânziene', 'ghiocei|crizanteme|trandafiri de hârtie', '🌼'],
    ]],
  ]);
  // ediția de iarnă: natura iarna, probleme de iarnă, jocuri și siguranță pe zăpadă
  toateClasele('traditii', 'Iarna, anotimpul sărbătorilor', [
    ['iarna-natura', 'Iarna în natură', [
      ['Din ce se formează fulgii de zăpadă?', 'din apă înghețată în nori', 'din bumbac|din sare|din nisip', '❄', 'Picăturile de apă din nori îngheață și formează cristale de gheață.'],
      ['Câte colțuri (brațe) are, de obicei, un fulg de zăpadă?', '6', '4|5|8', '❄', 'Fulgii de zăpadă au aproape întotdeauna 6 brațe.'],
      ['La ce temperatură îngheață apa?', '0 grade', '10 grade|50 grade|100 grade', '🌡', 'Apa îngheață la 0 grade Celsius și fierbe la 100.'],
      ['Ce fac urșii în timpul iernii?', 'dorm în bârlog', 'zboară spre țările calde|construiesc cuiburi|înoată în mare', '🐻', 'Ursul doarme iarna în bârlog și trăiește din grăsimea strânsă toamna.'],
      ['Ce păsări rămân la noi și iarna?', 'vrăbiile și pițigoii', 'cocorii|rândunelele|berzele', '🐦', 'Păsările călătoare pleacă toamna; vrăbiile și pițigoii rămân și îi putem ajuta cu semințe.'],
      ['Cum se numesc „lumânările” de gheață care atârnă de streașină?', 'țurțuri', 'fulgi|stalactite de sare|picături', '❄'],
    ]],
    ['iarna-joaca', 'Joacă și siguranță pe zăpadă', [
      ['Cu ce ne dăm pe derdeluș?', 'cu sania', 'cu bicicleta|cu trotineta|cu barca', '🛷'],
      ['Unde e bine să ne dăm cu sania?', 'pe o pantă departe de stradă', 'pe stradă, printre mașini|pe lacul înghețat subțire|pe scările blocului', '⛄'],
      ['Putem merge pe gheața unui lac?', 'nu, gheața se poate rupe', 'da, oricând|da, dacă alergăm|da, dacă suntem mulți', '⚠'],
      ['Ce purtăm afară când e ger?', 'căciulă, mănuși și haine groase', 'tricou și sandale|costum de baie|nimic în plus', '🧤'],
      ['Ce sport se practică pe schiuri?', 'schiul', 'înotul|ciclismul|tenisul', '⛷'],
      ['Ce NU aruncăm cu bulgări de zăpadă?', 'spre fața colegilor și spre mașini', 'spre o țintă desenată|într-un om de zăpadă|într-un copac', '❌', 'Bulgării de zăpadă se aruncă doar în joacă, unde nu rănim pe nimeni.'],
    ]],
  ]);
  // problemele de iarnă, pe măsura fiecărei clase
  const PROBLEME_IARNA = {
    1: [
      ['Pe brad sunt 5 globuri roșii și 3 globuri aurii. Câte globuri sunt în total?', '8', '7|9|2', '🎄', '5 + 3 = 8'],
      ['Ana avea 9 bomboane și i-a dat 4 fratelui ei. Câte bomboane i-au rămas?', '5', '4|6|13', '🍬', '9 − 4 = 5'],
      ['Un om de zăpadă are 3 nasturi. Ionuț îi mai pune 2. Câți nasturi are acum?', '5', '4|6|1', '⛄', '3 + 2 = 5'],
      ['Sub brad sunt 10 cadouri. Copiii au deschis 6. Câte cadouri mai sunt de deschis?', '4', '3|5|16', '🎁', '10 − 6 = 4'],
      ['Ce lună vine după decembrie?', 'ianuarie', 'noiembrie|februarie|martie', '📅'],
      ['Pe geam sunt 7 fulgi de hârtie. Maria mai lipește 3. Câți fulgi sunt pe geam?', '10', '9|11|4', '❄', '7 + 3 = 10'],
    ],
    2: [
      ['Pe brad sunt 18 globuri roșii și 15 globuri aurii. Câte globuri sunt în total?', '33', '32|23|43', '🎄', '18 + 15 = 33'],
      ['Moș Crăciun avea 50 de cadouri și a lăsat 24 într-un sat. Câte cadouri i-au mai rămas?', '26', '24|36|74', '🎁', '50 − 24 = 26'],
      ['Un om de zăpadă are 3 bulgări. Câți bulgări au 4 oameni de zăpadă?', '12', '7|9|16', '⛄', '4 × 3 = 12'],
      ['Sunt 9 colindători. Fiecare primește 2 covrigi. Câți covrigi se dau în total?', '18', '11|16|20', '🥨', '9 × 2 = 18'],
      ['Vacanța durează 2 săptămâni. Câte zile are vacanța?', '14', '7|12|21', '📅', '2 × 7 = 14'],
      ['Ana are 40 de fulgi de hârtie. A lipit pe geam 25. Câți fulgi i-au mai rămas?', '15', '25|65|5', '❄', '40 − 25 = 15'],
    ],
    3: [
      ['Pe brad sunt 6 șiruri cu câte 8 beculețe. Câte beculețe sunt?', '48', '14|42|56', '🎄', '6 × 8 = 48'],
      ['Ana a făcut 24 de fulgi din hârtie și i-a lipit în mod egal pe 4 geamuri. Câți fulgi are fiecare geam?', '6', '4|8|20', '❄', '24 : 4 = 6'],
      ['Un spiriduș face 7 jucării pe zi. Câte jucării face în 9 zile?', '63', '16|56|72', '🎁', '9 × 7 = 63'],
      ['La concertul de colinde au venit 245 de oameni, iar 118 au plecat la pauză. Câți au rămas?', '127', '137|117|363', '🔔', '245 − 118 = 127'],
      ['Vacanța de iarnă are 17 zile. Câte săptămâni întregi sunt și câte zile rămân?', '2 săptămâni și 3 zile', '3 săptămâni și o zi|2 săptămâni și 4 zile|1 săptămână și 10 zile', '📅', '17 = 2 × 7 + 3'],
      ['O cutie are 8 globuri. Câte cutii sunt necesare pentru 56 de globuri?', '7', '6|8|48', '📦', '56 : 8 = 7'],
    ],
    4: [
      ['Un brad mare are 125 de beculețe pe fiecare din cele 4 laturi. Câte beculețe are în total?', '500', '129|400|525', '🎄', '4 × 125 = 500'],
      ['Moș Crăciun are 1 000 de cadouri. A împărțit 368 în prima seară și 457 în a doua. Câte i-au rămas?', '175', '275|825|185', '🎁', '1 000 − 368 − 457 = 175'],
      ['72 de copii merg la patinoar în grupe de câte 8. Câte grupe se formează?', '9', '8|64|80', '⛸', '72 : 8 = 9'],
      ['Un fulg cade 3 metri în fiecare minut. În câte minute ajunge pe pământ de la 45 de metri?', '15', '13|42|135', '❄', '45 : 3 = 15'],
      ['Un pachet are 3 kg de portocale. Câte kilograme sunt în 25 de pachete?', '75', '28|65|85', '🍊', '25 × 3 = 75'],
      ['Ce fracție din pizza a mâncat Ionuț, dacă pizza avea 8 felii și el a mâncat 3?', '3/8', '3/5|5/8|8/3', '🍕', 'A mâncat 3 felii din 8, adică 3/8.'],
    ],
  };
  [1, 2, 3, 4].forEach((g) => L.adauga('traditii', g, 'Iarna, anotimpul sărbătorilor', [['iarna-probleme', 'Probleme de iarnă', PROBLEME_IARNA[g]]]));
  toateClasele('traditii', 'Portul și meșteșugurile', [
    ['port', 'Portul popular', [
      ['Cum se numește cămașa populară albă, cusută cu motive colorate?', 'ia', 'cojocul|catrința|opinca', '👚'],
      ['Ce încălțăminte purtau țăranii, din piele, legată cu sfoară?', 'opincile', 'cizmele de cauciuc|sandalele|adidașii', '👞'],
      ['Ce haină groasă se face din piele de oaie?', 'cojocul', 'ia|brâul|basmaua', '🧥'],
      ['Ce poartă femeile peste fustă, în portul popular?', 'catrința (fota)', 'clopul|opincile|cojocul', '👗'],
      ['Ce pălărie mică poartă bărbații din Maramureș?', 'clopul', 'căciula de blană|basmaua|coroana', '👒'],
    ]],
    ['mestesuguri', 'Meșteșuguri populare', [
      ['Din ce face olarul vasele?', 'din lut', 'din sticlă|din plastic|din fier', '🏺'],
      ['Unde se fac cele mai cunoscute ouă încondeiate?', 'în Bucovina', 'în Delta Dunării|în București|la mare', '🥚'],
      ['Pe ce se țes covoarele?', 'pe războiul de țesut', 'pe roata olarului|pe nicovală|pe strung', '🧶'],
      ['Din ce sunt făcute porțile maramureșene?', 'din lemn sculptat', 'din plastic|din sticlă|din hârtie', '🚪'],
      ['Cu ce se scrie pe ouă când le încondeiem?', 'cu ceară, folosind chișița', 'cu pixul|cu creta|cu cerneală de imprimantă', '🕯️'],
    ]],
  ]);
  toateClasele('traditii', 'România, regiune cu regiune', [
    ['regiuni', 'Regiunile țării', [
      ['În ce regiune este Cimitirul Vesel de la Săpânța?', 'Maramureș', 'Dobrogea|Banat|Oltenia', '✝️'],
      ['În ce regiune sunt mănăstirile pictate pe dinafară (Voroneț)?', 'Bucovina', 'Dobrogea|Banat|Muntenia', '⛪'],
      ['În ce regiune se află Delta Dunării?', 'Dobrogea', 'Maramureș|Crișana|Bucovina', '🦢'],
      ['În ce regiune este Horezu, cu ceramica lui?', 'Oltenia', 'Maramureș|Bucovina|Dobrogea', '🏺'],
      ['În ce regiune este capitala, București?', 'Muntenia', 'Moldova|Transilvania|Banat', '🏙️'],
    ]],
    ['muzica-dansuri', 'Cântece și dansuri populare', [
      ['Ce dans se joacă în cerc, ținându-ne de mână?', 'hora', 'valsul|tangoul|baletul', '💃'],
      ['Ce instrument are mai multe tuburi lipite unul de altul?', 'naiul', 'vioara|toba|țambalul', '🎶'],
      ['Ce instrument lung, din lemn, foloseau ciobanii la munte?', 'buciumul', 'pianul|chitara electrică|trompeta', '📯'],
      ['Ce dans bărbătesc, cu bețe și clopoței, se joacă de Rusalii?', 'călușul (călușarii)', 'hora|valsul|sârba', '🔔'],
      ['Cum se numește cântecul popular de dor și jale?', 'doina', 'colinda|hora|imnul', '🎵'],
    ]],
    ['bucatarie', 'Bucătăria tradițională', [
      ['Din ce se face mămăliga?', 'din făină de porumb', 'din orez|din cartofi|din ciocolată', '🌽'],
      ['Ce sunt sarmalele?', 'foi de varză umplute cu carne și orez', 'prăjituri cu cremă|supă de legume|pâine cu brânză', '🥬'],
      ['Ce cozonac pregătim de sărbători?', 'cozonacul cu nucă', 'cozonacul cu pește|cozonacul cu ceapă|cozonacul cu sare', '🍞'],
      ['Ce prăjitură specială se face pe 9 martie?', 'mucenicii', 'tortul de ciocolată|papanașii|clătitele', '🥨'],
      ['Ce sunt papanașii?', 'gogoși din brânză, cu smântână și dulceață', 'o supă|un fel de sarmale|un dans', '🍩'],
    ]],
  ]);

  // =================================================================== 🏅 SPORT ȘI OLIMPISM
  toateClasele('sport', 'Sporturile', [
    ['sporturi', 'Sporturi și echipament', [
      ['Cu ce se joacă tenisul?', 'cu racheta și mingea', 'cu crosa|cu bâta și cu pucul|doar cu mâinile', '🎾'],
      ['Ce sport se practică pe gheață, cu crosă și puc?', 'hocheiul', 'voleiul|înotul|oina', '🏒'],
      ['Care este sportul național al României, cu minge și bâtă?', 'oina', 'golful|baseballul|hocheiul', '🏏'],
      ['Ce purtăm la înot ca să vedem sub apă?', 'ochelari de înot', 'mănuși de box|cască de schi|ochelari de soare', '🏊'],
      ['Ce sport se practică pe zăpadă, cu clăpari și bețe?', 'schiul', 'boxul|ciclismul|tenisul', '⛷️'],
    ]],
    ['reguli', 'Reguli simple', [
      ['Câți jucători are pe teren o echipă de fotbal?', '11', '5|6|15', '⚽'],
      ['Câți jucători are pe teren o echipă de baschet?', '5', '11|6|7', '🏀'],
      ['Câți jucători are pe teren o echipă de volei?', '6', '5|11|4', '🏐'],
      ['Ce jucător de fotbal are voie să prindă mingea cu mâna (în careu)?', 'portarul', 'atacantul|fundașul|arbitrul', '🧤'],
      ['Cine are grijă ca regulile să fie respectate la meci?', 'arbitrul', 'suporterii|portarul|antrenorul adversarilor', '🧑‍⚖️'],
    ]],
  ]);
  toateClasele('sport', 'Olimpism', [
    ['olimpice', 'Jocurile Olimpice', [
      ['O dată la câți ani au loc Jocurile Olimpice de vară?', '4', '1|2|10', '🏟️'],
      ['În ce țară au început Jocurile Olimpice, în Antichitate?', 'Grecia', 'Italia|Egipt|China', '🏛️'],
      ['Câte inele are steagul olimpic?', '5', '3|4|7', '🔵', 'Cele 5 inele unite arată prietenia dintre continente.'],
      ['Ce medalie primește cel care câștigă locul 1?', 'de aur', 'de argint|de bronz|de lemn', '🥇'],
      ['Ce se aprinde la deschiderea Jocurilor Olimpice?', 'flacăra olimpică', 'un brad|o lumânare de tort|un far', '🔥'],
    ]],
    ['campioni', 'Sportivi români celebri', [
      ['Ce sportivă a primit prima notă de 10 la gimnastică, la Jocurile Olimpice din 1976?', 'Nadia Comăneci', 'Simona Halep|Cristina Neagu|Lia Manoliu', '🤸'],
      ['Ce sport practică Simona Halep?', 'tenis', 'gimnastică|înot|fotbal', '🎾'],
      ['Ce sport a practicat Gheorghe Hagi?', 'fotbal', 'tenis|box|schi', '⚽'],
      ['Ce sport practică David Popovici?', 'înot', 'handbal|ciclism|scrimă', '🏊'],
      ['Ce sport a practicat Ivan Patzaichin?', 'canoe', 'tenis de masă|baschet|patinaj', '🛶'],
    ]],
  ]);
  toateClasele('sport', 'Mișcare și sănătate', [
    ['sanatate', 'Sportul și sănătatea', [
      ['Ce facem înainte de efort, ca să nu ne accidentăm?', 'încălzirea', 'un pui de somn|o masă mare|nimic', '🤸'],
      ['Ce bem în timpul sportului?', 'apă', 'suc acidulat|cafea|nimic toată ziua', '💧'],
      ['Ce înseamnă „fair-play”?', 'joc cinstit, cu respect pentru adversar', 'să câștigi oricum|să te cerți cu arbitrul|să nu dai pasă', '🤝'],
      ['Ce facem după meci cu echipa adversă?', 'dăm mâna și o felicităm', 'ne certăm|plecăm fără să salutăm|râdem de ei', '🤝'],
      ['Cât timp e bine să facă un copil mișcare în fiecare zi?', 'cel puțin o oră', 'cinci minute|deloc|o zi pe lună', '⏱️'],
    ]],
  ]);

  // =================================================================== 🇫🇷 🇩🇪 🇪🇸 🇮🇹 LIMBA FRANCEZĂ, GERMANĂ, SPANIOLĂ ȘI ITALIANĂ
  /**
   * Vocabular comun: română = franceză = germană = spaniolă = italiană = emoji (emoji poate lipsi).
   * Substantivele au articolul hotărât (spaniola din Spania, italiana standard).
   * Îl folosește și banca-extracurricular.js (window.JOCURI_LIMBI_EXTRA).
   */
  const TEME_LIMBI = [
    ['salut', 'Primii pași', 'Salutul și politețea', 0, 'salut=salut=hallo=hola=ciao=👋;bună ziua=bonjour=guten Tag=buenos días=buongiorno=☀️;bună seara=bonsoir=guten Abend=buenas tardes=buonasera=🌆;noapte bună=bonne nuit=gute Nacht=buenas noches=buonanotte=🌙;la revedere=au revoir=auf Wiedersehen=adiós=arrivederci=🖐️;mulțumesc=merci=danke=gracias=grazie=🙏;te rog=s’il te plaît=bitte=por favor=per favore;da=oui=ja=sí=sì=✅;nu=non=nein=no=no=❌;scuze=pardon=Entschuldigung=perdón=scusa;bine=bien=gut=bien=bene=👍;Ce mai faci?=Comment ça va ?=Wie geht’s?=¿Qué tal?=Come stai?;Cum te cheamă?=Comment tu t’appelles ?=Wie heißt du?=¿Cómo te llamas?=Come ti chiami?;Mă numesc…=Je m’appelle…=Ich heiße…=Me llamo…=Mi chiamo…'],
    ['culori', 'Primii pași', 'Culorile', 0, 'roșu=rouge=rot=rojo=rosso=🔴;albastru=bleu=blau=azul=blu=🔵;verde=vert=grün=verde=verde=🟢;galben=jaune=gelb=amarillo=giallo=🟡;negru=noir=schwarz=negro=nero=⚫;alb=blanc=weiß=blanco=bianco=⚪;portocaliu=orange=orange=naranja=arancione=🟠;mov=violet=lila=morado=viola=🟣;maro=marron=braun=marrón=marrone=🟤;roz=rose=rosa=rosa=rosa=🩷;gri=gris=grau=gris=grigio'],
    ['numere', 'Primii pași', 'Numerele', 0, 'zero=zéro=null=cero=zero=0️⃣;unu=un=eins=uno=uno=1️⃣;doi=deux=zwei=dos=due=2️⃣;trei=trois=drei=tres=tre=3️⃣;patru=quatre=vier=cuatro=quattro=4️⃣;cinci=cinq=fünf=cinco=cinque=5️⃣;șase=six=sechs=seis=sei=6️⃣;șapte=sept=sieben=siete=sette=7️⃣;opt=huit=acht=ocho=otto=8️⃣;nouă=neuf=neun=nueve=nove=9️⃣;zece=dix=zehn=diez=dieci=🔟;unsprezece=onze=elf=once=undici;doisprezece=douze=zwölf=doce=dodici;douăzeci=vingt=zwanzig=veinte=venti'],
    ['animale', 'Lumea din jur', 'Animalele', 1, 'pisică=le chat=die Katze=el gato=il gatto=🐱;câine=le chien=der Hund=el perro=il cane=🐶;pasăre=l’oiseau=der Vogel=el pájaro=l’uccello=🐦;pește=le poisson=der Fisch=el pez=il pesce=🐟;vacă=la vache=die Kuh=la vaca=la mucca=🐄;cal=le cheval=das Pferd=el caballo=il cavallo=🐴;porc=le cochon=das Schwein=el cerdo=il maiale=🐷;rață=le canard=die Ente=el pato=l’anatra=🦆;oaie=le mouton=das Schaf=la oveja=la pecora=🐑;iepure=le lapin=der Hase=el conejo=il coniglio=🐰;șoarece=la souris=die Maus=el ratón=il topo=🐭;leu=le lion=der Löwe=el león=il leone=🦁;tigru=le tigre=der Tiger=el tigre=la tigre=🐯;elefant=l’éléphant=der Elefant=el elefante=l’elefante=🐘;maimuță=le singe=der Affe=el mono=la scimmia=🐒;urs=l’ours=der Bär=el oso=l’orso=🐻;broască=la grenouille=der Frosch=la rana=la rana=🐸;șarpe=le serpent=die Schlange=la serpiente=il serpente=🐍;găină=la poule=das Huhn=la gallina=la gallina=🐔;albină=l’abeille=die Biene=la abeja=l’ape=🐝;fluture=le papillon=der Schmetterling=la mariposa=la farfalla=🦋;vulpe=le renard=der Fuchs=el zorro=la volpe=🦊;lup=le loup=der Wolf=el lobo=il lupo=🐺;bufniță=la chouette=die Eule=el búho=il gufo=🦉;girafă=la girafe=die Giraffe=la jirafa=la giraffa=🦒'],
    ['familia', 'Lumea din jur', 'Familia', 1, 'mamă=la mère=die Mutter=la madre=la madre=👩;tată=le père=der Vater=el padre=il padre=👨;soră=la sœur=die Schwester=la hermana=la sorella=👧;frate=le frère=der Bruder=el hermano=il fratello=👦;bunică=la grand-mère=die Großmutter=la abuela=la nonna=👵;bunic=le grand-père=der Großvater=el abuelo=il nonno=👴;bebeluș=le bébé=das Baby=el bebé=il bebè=👶;familie=la famille=die Familie=la familia=la famiglia=👪;prieten=l’ami=der Freund=el amigo=l’amico=🧑‍🤝‍🧑;copil=l’enfant=das Kind=el niño=il bambino=🧒'],
    ['corpul', 'Lumea din jur', 'Corpul', 1, 'cap=la tête=der Kopf=la cabeza=la testa=🙂;ochi=l’œil=das Auge=el ojo=l’occhio=👁️;ureche=l’oreille=das Ohr=la oreja=l’orecchio=👂;nas=le nez=die Nase=la nariz=il naso=👃;gură=la bouche=der Mund=la boca=la bocca=👄;mână=la main=die Hand=la mano=la mano=✋;picior=la jambe=das Bein=la pierna=la gamba=🦵;dinte=la dent=der Zahn=el diente=il dente=🦷;deget=le doigt=der Finger=el dedo=il dito=☝️;braț=le bras=der Arm=el brazo=il braccio=💪;burtă=le ventre=der Bauch=la barriga=la pancia;păr=les cheveux=die Haare=el pelo=i capelli=💇'],
    ['mancare', 'La masă și la școală', 'Fructe și mâncare', 1, 'măr=la pomme=der Apfel=la manzana=la mela=🍎;banană=la banane=die Banane=el plátano=la banana=🍌;pâine=le pain=das Brot=el pan=il pane=🍞;lapte=le lait=die Milch=la leche=il latte=🥛;apă=l’eau=das Wasser=el agua=l’acqua=💧;brânză=le fromage=der Käse=el queso=il formaggio=🧀;ou=l’œuf=das Ei=el huevo=l’uovo=🥚;prăjitură=le gâteau=der Kuchen=la tarta=la torta=🍰;înghețată=la glace=das Eis=el helado=il gelato=🍦;morcov=la carotte=die Karotte=la zanahoria=la carota=🥕;roșie=la tomate=die Tomate=el tomate=il pomodoro=🍅;căpșună=la fraise=die Erdbeere=la fresa=la fragola=🍓;pară=la poire=die Birne=la pera=la pera=🍐;lămâie=le citron=die Zitrone=el limón=il limone=🍋;ciocolată=le chocolat=die Schokolade=el chocolate=il cioccolato=🍫;supă=la soupe=die Suppe=la sopa=la zuppa=🍲;cartof=la pomme de terre=die Kartoffel=la patata=la patata=🥔;cireașă=la cerise=die Kirsche=la cereza=la ciliegia=🍒;suc=le jus=der Saft=el zumo=il succo=🧃'],
    ['scoala', 'La masă și la școală', 'La școală', 1, 'carte=le livre=das Buch=el libro=il libro=📘;pix=le stylo=der Kugelschreiber=el bolígrafo=la penna=🖊️;creion=le crayon=der Bleistift=el lápiz=la matita=✏️;riglă=la règle=das Lineal=la regla=il righello=📏;ghiozdan=le cartable=die Schultasche=la mochila=lo zaino=🎒;caiet=le cahier=das Heft=el cuaderno=il quaderno=📓;foarfecă=les ciseaux=die Schere=las tijeras=le forbici=✂️;gumă de șters=la gomme=der Radiergummi=la goma=la gomma;școală=l’école=die Schule=la escuela=la scuola=🏫;învățătoare=la maîtresse=die Lehrerin=la maestra=la maestra=🧑‍🏫;elev=l’élève=der Schüler=el alumno=l’alunno;tablă=le tableau=die Tafel=la pizarra=la lavagna;clasă=la classe=die Klasse=la clase=la classe;lipici=la colle=der Kleber=el pegamento=la colla;penar=la trousse=das Federmäppchen=el estuche=l’astuccio;masă=la table=der Tisch=la mesa=il tavolo;scaun=la chaise=der Stuhl=la silla=la sedia=🪑'],
  ];
  const VOCAB = TEME_LIMBI.flatMap(([slug, unitate, titlu, substantive, text]) =>
    text.split(';').map((r) => {
      const [ro, fr, de, es, it, emoji] = r.split('=');
      return { slug, unitate, titlu, substantive: !!substantive, ro, fr, de, es, it, emoji };
    }),
  );
  window.JOCURI_LIMBI_EXTRA = { teme: TEME_LIMBI.map(([slug, unitate, titlu, substantive]) => ({ slug, unitate, titlu, substantive: !!substantive })), vocab: VOCAB };

  const LIMBI = { franceza: ['fr', 'franceză'], germana: ['de', 'germană'], spaniola: ['es', 'spaniolă'], italiana: ['it', 'italiană'] };
  for (const [materia, [cod, limba]] of Object.entries(LIMBI)) {
    const unitati = [...new Set(TEME_LIMBI.map((t) => t[1]))];
    for (const unitate of unitati) {
      toateClasele(materia, unitate, TEME_LIMBI.filter((t) => t[1] === unitate).map(([slug, , titlu]) => {
        const cuv = VOCAB.filter((v) => v.slug === slug);
        const items = cuv.slice(0, 6).map((v, i) => {
          const alte = cuv.filter((x) => x !== v);
          const gresite = [1, 2, 3].map((k) => alte[(i + k * 2) % alte.length]);
          return i % 2 === 0
            ? [`Cum se spune în ${limba} „${v.ro}”?`, v[cod], gresite.map((x) => x[cod]).join('|'), v.emoji, `„${v.ro}” = „${v[cod]}”.`]
            : [`Ce înseamnă „${v[cod]}”?`, v.ro, gresite.map((x) => x.ro).join('|'), v.emoji, `„${v[cod]}” = „${v.ro}”.`];
        });
        return [slug, titlu, items];
      }));
    }
  }
})();
