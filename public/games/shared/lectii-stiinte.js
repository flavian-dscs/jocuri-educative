/*
 * Explorarea mediului (din „Matematică și explorarea mediului”, I–II) și Științe ale naturii (III–IV).
 * Lecții după programa școlară; exerciții originale, cu explicații.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const E = 'explorare';
  const S = 'stiinte';

  // =================================================================== CLASA I — explorarea mediului
  L.adauga(E, 1, 'Corpul omenesc și sănătatea', [
    ['corpul-1', 'Corpul omenesc', [
      ['Cu ce vedem?', 'cu ochii', 'cu urechile|cu nasul|cu mâinile', '👀'],
      ['Cu ce auzim?', 'cu urechile', 'cu ochii|cu limba|cu picioarele', '👂'],
      ['Cu ce simțim mirosul florilor?', 'cu nasul', 'cu ochii|cu urechile|cu genunchii', '👃'],
      ['Cu ce simțim gustul mâncării?', 'cu limba', 'cu nasul|cu ochii|cu urechile', '👅'],
      ['Câte degete are o mână?', '5', '4|10|6', '✋'],
      ['Ce organ simte dacă un obiect este cald sau rece?', 'pielea', 'urechea|ochiul|nasul', '🖐️', 'Pielea ne ajută să simțim caldul, recele, moale, aspru.'],
    ]],
    ['igiena', 'Igiena și alimentația sănătoasă', [
      ['Când ne spălăm pe mâini?', 'înainte de masă și după toaletă', 'doar duminica|niciodată|doar iarna', '🧼'],
      ['De câte ori pe zi ne spălăm pe dinți?', 'de cel puțin 2 ori', 'o dată pe săptămână|niciodată|o dată pe lună', '🪥'],
      ['Care aliment este cel mai sănătos?', 'mărul', 'chipsurile|bomboanele|sucul acidulat', '🍎'],
      ['Ce bem cel mai des, ca să fim sănătoși?', 'apă', 'suc acidulat|cafea|sirop', '💧'],
      ['Câte ore ar trebui să doarmă un copil de clasa I?', 'aproximativ 10 ore', '2 ore|4 ore|nu are nevoie de somn', '😴'],
      ['Ce facem ca să fim sănătoși?', 'facem mișcare în aer liber', 'stăm toată ziua la televizor|mâncăm doar dulciuri|nu ne spălăm', '🚴'],
    ]],
  ]);
  L.adauga(E, 1, 'Plante și animale', [
    ['plantele-1', 'Plantele', [
      ['Ce parte a plantei se află în pământ?', 'rădăcina', 'floarea|frunza|fructul', '🌱', 'Rădăcina ține planta în pământ și ia apa din sol.'],
      ['Ce parte a plantei ține frunzele și florile?', 'tulpina', 'rădăcina|sămânța|fructul', '🌿'],
      ['De ce are nevoie o plantă ca să crească?', 'apă, lumină și aer', 'doar întuneric|sare|zahăr', '☀️'],
      ['Din ce crește o plantă nouă?', 'din sămânță', 'din piatră|din nisip|din apă', '🌰'],
      ['Ce culoare au de obicei frunzele vara?', 'verde', 'albastru|negru|mov', '🍃'],
      ['Ce fruct crește într-un pom?', 'cireașa', 'morcovul|cartoful|ceapa', '🍒'],
    ]],
    ['animalele-1', 'Animalele', [
      ['Care animal este domestic?', 'vaca', 'lupul|ursul|vulpea', '🐄', 'Animalele domestice trăiesc pe lângă casa omului.'],
      ['Care animal este sălbatic?', 'ursul', 'găina|oaia|calul', '🐻', 'Animalele sălbatice trăiesc în natură, nu în gospodărie.'],
      ['Ce ne dă găina?', 'ouă', 'lână|lapte|miere', '🐔'],
      ['Ce ne dă oaia?', 'lână și lapte', 'ouă|miere|pene', '🐑'],
      ['Cum se numește puiul vacii?', 'vițel', 'mânz|miel|purcel', '🐮'],
      ['Cum se numește puiul calului?', 'mânz', 'vițel|ied|cățel', '🐴'],
      ['Unde trăiește peștele?', 'în apă', 'în copac|în vizuină|în cuib', '🐟'],
      ['Ce animal are aripi și pene?', 'pasărea', 'pisica|peștele|melcul', '🐦'],
    ]],
  ]);
  L.adauga(E, 1, 'Anotimpuri, Soarele și Pământul', [
    ['anotimpurile', 'Anotimpurile', [
      ['Câte anotimpuri are un an?', '4', '2|3|12', '🗓️', 'Primăvara, vara, toamna și iarna.'],
      ['În ce anotimp ninge?', 'iarna', 'vara|primăvara|toamna', '❄️'],
      ['În ce anotimp cad frunzele copacilor?', 'toamna', 'vara|primăvara|iarna', '🍂'],
      ['În ce anotimp înfloresc ghioceii?', 'primăvara', 'vara|toamna|iarna', '🌼'],
      ['În ce anotimp e cel mai cald?', 'vara', 'iarna|toamna|primăvara', '🌞'],
      ['Ce anotimp urmează după toamnă?', 'iarna', 'vara|primăvara|toamna', '⛄'],
      ['Ce ne punem pe cap când e ger?', 'o căciulă', 'o pălărie de soare|ochelari de înot|nimic', '🧢'],
    ]],
    ['soarele-pamantul', 'Soarele, Pământul, ziua și noaptea', [
      ['Ce ne dă Soarele?', 'lumină și căldură', 'zăpadă|ploaie|întuneric', '☀️'],
      ['Când este întuneric afară?', 'noaptea', 'ziua|la prânz|dimineața devreme vara', '🌙'],
      ['Ce vedem pe cer noaptea?', 'Luna și stelele', 'Soarele la amiază|curcubeul mereu|norii roșii', '🌌'],
      ['Pe ce planetă trăim?', 'Pământ', 'Marte|Soare|Luna', '🌍'],
      ['Ce formă are Pământul?', 'aproape rotundă, ca o minge', 'pătrată|plată ca o masă|de triunghi', '🌍'],
      ['De unde vine ploaia?', 'din nori', 'din Soare|din pământ|din copaci', '🌧️'],
    ]],
  ]);

  // =================================================================== CLASA a II-a — explorarea mediului
  L.adauga(E, 2, 'Viețuitoare și medii de viață', [
    ['plante-2', 'Plantele: părți, nevoi, creștere', [
      ['Ce face frunza pentru plantă?', 'o ajută să-și facă hrana folosind lumina', 'o ține în pământ|o face să zboare|o face să cânte', '🍃'],
      ['Ce se formează din floare?', 'fructul cu semințe', 'rădăcina|tulpina|pământul', '🌸'],
      ['Ce se întâmplă cu o plantă ținută mult la întuneric?', 'se îngălbenește și se ofilește', 'crește mai frumoasă|face mai multe flori|nu se schimbă', '🥀'],
      ['Care este o plantă cu tulpină lemnoasă?', 'stejarul', 'lalele|grâul|păpădia', '🌳'],
      ['Ce parte a morcovului mâncăm?', 'rădăcina', 'floarea|tulpina|fructul', '🥕'],
      ['Ce parte a salatei mâncăm?', 'frunzele', 'rădăcina|floarea|sămânța', '🥬'],
    ]],
    ['animale-2', 'Animalele: hrană și mediu de viață', [
      ['Ce mănâncă iepurele?', 'plante (iarbă, morcovi)', 'alte animale|pește|nimic', '🐇', 'Animalele care mănâncă plante se numesc ierbivore.'],
      ['Ce animal mănâncă alte animale?', 'lupul', 'vaca|oaia|iepurele', '🐺', 'Animalele care mănâncă alte animale se numesc carnivore.'],
      ['Unde trăiește veverița?', 'în pădure', 'în deșert|în mare|în râu', '🐿️'],
      ['Ce animal trăiește în deșert?', 'cămila', 'pinguinul|delfinul|ursul polar', '🐪'],
      ['Ce animal trăiește în ținuturile foarte reci?', 'ursul polar', 'cămila|leul|girafa', '🐻‍❄️'],
      ['Ce animal se naște dintr-un ou?', 'puiul de găină', 'vițelul|cățelul|mielul', '🐣'],
      ['În ce se transformă omida?', 'în fluture', 'în albină|în broască|în melc', '🦋'],
    ]],
  ]);
  L.adauga(E, 2, 'Fenomene ale naturii', [
    ['apa-2', 'Apa și stările ei', [
      ['Ce se întâmplă cu apa pusă la congelator?', 'îngheață și devine gheață', 'fierbe|dispare|devine nisip', '🧊', 'Apa trece din stare lichidă în stare solidă.'],
      ['Ce se întâmplă cu gheața la soare?', 'se topește', 'crește|se face piatră|devine mai rece', '🌞'],
      ['Ce se întâmplă cu apa care fierbe?', 'se transformă în vapori', 'îngheață|se face nisip|se face mai rece', '♨️'],
      ['Care este starea solidă a apei?', 'gheața', 'vaporii|ploaia|roua', '🧊'],
      ['De unde vine roua de pe iarbă dimineața?', 'din vaporii de apă din aer', 'de la stropitoare|din pământ|de la Soare'],
    ]],
    ['magnet-lumina', 'Magneții, lumina, umbra', [
      ['Ce atrage magnetul?', 'o agrafă de fier', 'o gumă de șters|o bucată de lemn|o foaie de hârtie', '🧲'],
      ['Când se formează umbra?', 'când un obiect oprește lumina', 'când e întuneric complet|când plouă|niciodată', '🌤️'],
      ['Ce obiect lasă lumina să treacă prin el?', 'geamul', 'peretele|ușa de lemn|cartea', '🪟', 'Obiectele prin care trece lumina se numesc transparente.'],
      ['Ce se întâmplă cu umbra la amiază, vara?', 'este cea mai scurtă', 'este cea mai lungă|dispare pentru totdeauna|e mereu albastră'],
      ['Care este o sursă de lumină?', 'becul aprins', 'oglinda|luna (fără Soare)|masa', '💡'],
      ['Ce putem folosi ca să aflăm direcția nord?', 'busola', 'termometrul|rigla|cântarul', '🧭', 'Acul busolei este un mic magnet care arată spre nord.'],
    ]],
  ]);

  // =================================================================== CLASA a III-a — științe
  L.adauga(S, 3, 'Corpul omenesc', [
    ['schelet-muschi', 'Scheletul și mușchii', [
      ['Ce organ este protejat de craniu?', 'creierul', 'inima|stomacul|plămânii', '🧠'],
      ['Ce oase protejează inima și plămânii?', 'coastele', 'oasele mâinii|oasele piciorului|craniul', '🫁'],
      ['Ce ne ajută să ne mișcăm, împreună cu oasele?', 'mușchii', 'părul|unghiile|dinții', '💪'],
      ['Cum se numește „stâlpul” corpului, format din vertebre?', 'coloana vertebrală', 'craniul|coastele|bazinul', '🦴'],
      ['Ce ne ajută să avem oase puternice?', 'laptele, brânza și mișcarea', 'dulciurile|sucurile acidulate|statul în casă', '🥛'],
    ]],
    ['organe-3', 'Inima, plămânii, stomacul', [
      ['Ce organ pompează sângele în corp?', 'inima', 'plămânii|stomacul|ficatul', '❤️'],
      ['Cu ce organe respirăm?', 'cu plămânii', 'cu stomacul|cu inima|cu rinichii', '🫁'],
      ['Unde ajunge mâncarea după ce o înghițim?', 'în stomac', 'în plămâni|în inimă|în creier', '🍽️'],
      ['Ce gaz luăm din aer când respirăm?', 'oxigen', 'fum|praf|abur'],
      ['Ce se întâmplă cu inima când alergăm?', 'bate mai repede', 'se oprește|bate mai încet|nu se schimbă', '🏃'],
    ]],
  ]);
  L.adauga(S, 3, 'Plante și animale', [
    ['ciclul-plantelor', 'Ciclul de viață al plantelor', [
      ['Care este ordinea corectă?', 'sămânță → plantă → floare → fruct', 'fruct → floare → sămânță → plantă|floare → sămânță → fruct → plantă|plantă → sămânță → fruct → floare', '🌱'],
      ['Ce ajută la polenizarea florilor?', 'albinele și vântul', 'zăpada|pietrele|întunericul', '🐝'],
      ['Cum se numește încolțirea seminței?', 'germinație', 'polenizare|înflorire|uscare', '🌱'],
      ['Ce face planta cu lumina Soarelui?', 'își produce hrana', 'se încălzește doar|o păstrează în rădăcină|o transformă în apă', '☀️'],
      ['Ce plantă se înmulțește prin tubercul (cartof)?', 'cartoful', 'mărul|grâul|trandafirul', '🥔'],
    ]],
    ['ciclul-animalelor', 'Ciclul de viață al animalelor', [
      ['Care este ordinea corectă la fluture?', 'ou → omidă → crisalidă (pupă) → fluture', 'omidă → ou → fluture → crisalidă|fluture → omidă → ou → crisalidă|ou → fluture → omidă → crisalidă', '🦋'],
      ['Ce iese din oul de broască?', 'mormolocul', 'puiul de pește|melcul|omida', '🐸', 'Mormolocul trăiește în apă și apoi devine broască.'],
      ['Care animal hrănește puii cu lapte?', 'vaca', 'găina|peștele|șarpele', '🐄', 'Animalele care își hrănesc puii cu lapte se numesc mamifere.'],
      ['Ce animal este o pasăre?', 'barza', 'liliacul|fluturele|delfinul', '🕊️'],
      ['Ce animal este o insectă?', 'albina', 'păianjenul|melcul|râma', '🐝', 'Insectele au 6 picioare; păianjenul are 8.'],
    ]],
  ]);
  L.adauga(S, 3, 'Materiale, forțe și energie', [
    ['materiale', 'Materiale și proprietățile lor', [
      ['Din ce material este făcut un geam?', 'sticlă', 'lemn|lână|hârtie', '🪟'],
      ['Ce material plutește pe apă?', 'lemnul', 'piatra|fierul|sticla plină cu nisip', '🪵'],
      ['Ce material conduce bine căldura?', 'metalul', 'lemnul|plasticul|lâna', '🍳', 'De aceea mânerele tigăilor sunt din plastic sau lemn.'],
      ['Care material este natural?', 'lâna', 'plasticul|sticla|hârtia', '🐑'],
      ['Ce putem recicla?', 'hârtia, plasticul și sticla', 'resturile de mâncare în coșul de hârtie|bateriile la gunoiul menajer|nimic', '♻️'],
    ]],
    ['forte-miscare', 'Forțe și mișcare', [
      ['Ce face ca mingea aruncată în sus să cadă înapoi?', 'atracția Pământului (gravitația)', 'vântul|magnetul|lumina', '⚽'],
      ['Ce trebuie să facem ca să mișcăm un cărucior?', 'să-l împingem sau să-l tragem', 'să-l privim|să-l luminăm|să-l udăm', '🛒'],
      ['Pe ce suprafață alunecă mai ușor o sanie?', 'pe zăpadă', 'pe asfalt|pe nisip|pe iarbă uscată', '🛷', 'Pe zăpadă frecarea este mai mică.'],
      ['Ce se întâmplă cu sunetul când ne depărtăm de sursă?', 'se aude mai încet', 'se aude mai tare|se schimbă în lumină|nu se schimbă'],
      ['Cum se propagă sunetul?', 'prin vibrații', 'prin culori|prin umbră|nu se propagă', '🔊'],
    ]],
    ['pamantul-3', 'Pământul, Soarele, Luna', [
      ['În cât timp se învârte Pământul în jurul lui însuși?', 'o zi (24 de ore)', 'o lună|un an|o oră', '🌍', 'Mișcarea de rotație dă ziua și noaptea.'],
      ['În cât timp face Pământul o rotație completă în jurul Soarelui?', 'un an', 'o zi|o săptămână|o lună', '☀️'],
      ['Ce este Luna?', 'satelitul natural al Pământului', 'o stea|o planetă mare|o cometă', '🌙'],
      ['Ce este Soarele?', 'o stea', 'o planetă|un satelit|un nor', '☀️'],
      ['Ce provoacă alternanța zi–noapte?', 'rotația Pământului în jurul axei sale', 'mișcarea Lunii|norii|vântul'],
    ]],
  ]);

  // =================================================================== CLASA a IV-a — științe
  L.adauga(S, 4, 'Corpul omenesc', [
    ['sisteme-4', 'Sistemele corpului omenesc', [
      ['Ce sistem transportă sângele în corp?', 'sistemul circulator', 'sistemul digestiv|sistemul respirator|sistemul osos', '❤️'],
      ['Ce sistem transformă hrana în substanțe folositoare?', 'sistemul digestiv', 'sistemul circulator|sistemul nervos|sistemul respirator', '🍽️'],
      ['Ce sistem coordonează tot corpul?', 'sistemul nervos (creierul și nervii)', 'sistemul digestiv|sistemul osos|sistemul muscular', '🧠'],
      ['Din ce sistem fac parte plămânii?', 'sistemul respirator', 'sistemul circulator|sistemul digestiv|sistemul nervos', '🫁'],
      ['Ce transportă sângele către organe?', 'oxigen și hrană', 'aer rece|pietre|numai apă'],
      ['Ce organ filtrează sângele și formează urina?', 'rinichii', 'plămânii|inima|stomacul'],
    ]],
    ['sanatate-4', 'Sănătatea și prevenirea bolilor', [
      ['Cum ne protejăm de microbi?', 'ne spălăm des pe mâini', 'nu ne spălăm|împărțim periuța de dinți|mâncăm de pe jos', '🧼'],
      ['Ce ne ajută să ne apărăm de unele boli?', 'vaccinurile și o alimentație sănătoasă', 'dulciurile|statul fără somn|sucurile acidulate', '💉'],
      ['Ce face fumatul?', 'îmbolnăvește plămânii', 'întărește plămânii|ajută la creștere|nu are efect', '🚭'],
      ['De ce avem nevoie de vitamine?', 'ca organismul să funcționeze bine', 'ca să ne crească părul albastru|ca să nu mai dormim|de nimic'],
      ['Ce alimente conțin multe vitamine?', 'fructele și legumele', 'chipsurile|bomboanele|băuturile acidulate', '🥦'],
    ]],
  ]);
  L.adauga(S, 4, 'Mediul de viață și ecosisteme', [
    ['lanturi-trofice', 'Lanțuri trofice', [
      ['Care este un lanț trofic corect?', 'iarbă → iepure → vulpe', 'vulpe → iarbă → iepure|iepure → vulpe → iarbă|iarbă → vulpe → iepure', '🦊', 'Săgeata arată „este mâncat de”: iarba e mâncată de iepure, iepurele de vulpe.'],
      ['Cu ce începe orice lanț trofic?', 'cu o plantă', 'cu un animal mare|cu un pește|cu o pasăre răpitoare', '🌿', 'Plantele își fac singure hrana, de aceea stau la începutul lanțului.'],
      ['Ce animal este omnivor (mănâncă și plante, și animale)?', 'ursul', 'iepurele|vaca|leul', '🐻'],
      ['Ce s-ar întâmpla dacă ar dispărea toți iepurii dintr-o pădure?', 'vulpile ar avea mai puțină hrană', 'ar crește mai multe vulpi|nimic|ar dispărea copacii imediat'],
      ['Ce este un ecosistem?', 'locul și toate viețuitoarele care trăiesc împreună acolo', 'o singură plantă|un singur animal|o piatră'],
    ]],
    ['protectia-mediului', 'Protecția mediului', [
      ['Ce putem face pentru natură?', 'să colectăm selectiv deșeurile', 'să aruncăm gunoaie în râu|să rupem crengile|să lăsăm apa să curgă', '♻️'],
      ['În ce container punem sticlele de plastic?', 'în cel galben (plastic și metal)', 'în cel verde (sticlă)|în cel albastru (hârtie)|oriunde', '🟨'],
      ['În ce container punem ziarele vechi?', 'în cel albastru (hârtie)', 'în cel galben|în cel verde|în cel maro', '🟦'],
      ['Ce poluează aerul?', 'fumul fabricilor și al mașinilor', 'copacii|florile|ploaia', '🏭'],
      ['Ce înseamnă o specie ocrotită de lege?', 'o specie pe care nu avem voie să o vânăm sau să o culegem', 'o specie foarte numeroasă|o specie care nu mai există|un animal domestic', '🌼', 'De exemplu, floarea de colț.'],
    ]],
  ]);
  L.adauga(S, 4, 'Transformări și energie', [
    ['transformari', 'Transformări ale materialelor', [
      ['Ce transformare are loc când se topește ciocolata?', 'trece din solid în lichid', 'trece din lichid în gaz|devine alt material|nu se transformă', '🍫'],
      ['Care este o transformare care NU se mai poate întoarce?', 'arderea lemnului', 'topirea gheții|înghețarea apei|îndoirea sârmei', '🔥'],
      ['Ce se întâmplă cu fierul lăsat mult în ploaie?', 'ruginește', 'se topește|devine lemn|devine mai strălucitor'],
      ['Ce se întâmplă cu sarea pusă în apă și amestecată?', 'se dizolvă', 'plutește|devine gheață|arde', '🧂'],
      ['Cum separăm nisipul de apă?', 'prin filtrare', 'prin înghețare|prin amestecare|nu se poate', '⏳'],
    ]],
    ['electricitate', 'Electricitatea și circuitul electric', [
      ['Ce face becul să lumineze într-un circuit?', 'curentul electric care trece prin el', 'apa|lumina Lunii|magnetul', '💡'],
      ['Ce material conduce curentul electric?', 'cuprul (metalul)', 'lemnul uscat|plasticul|cauciucul', '🔌', 'Materialele care nu conduc curentul (plastic, cauciuc) se numesc izolatoare.'],
      ['De ce cablurile sunt învelite în plastic?', 'ca să ne protejeze de curentul electric', 'ca să fie colorate|ca să fie mai grele|fără motiv'],
      ['Ce sursă de energie este regenerabilă?', 'energia Soarelui', 'cărbunele|petrolul|gazul natural', '☀️'],
      ['Ce facem ca să economisim energia?', 'stingem lumina când ieșim din cameră', 'lăsăm televizorul pornit toată ziua|deschidem frigiderul des|lăsăm becurile aprinse'],
    ]],
  ]);
})();
