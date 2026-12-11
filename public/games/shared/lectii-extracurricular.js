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
      ['Ce ne arată indicatoarele de pe marginea drumului?', 'reguli și informații pentru cei din trafic', 'reclame la jucării|numele copiilor|vremea de mâine', '🪧'],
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
      ['Ce planetă locuim?', 'Pământul', 'Marte|Jupiter|Luna', '🌍'],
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
})();
