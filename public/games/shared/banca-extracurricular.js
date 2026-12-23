/*
 * Domenii extracurriculare (clasele I–IV): educație rutieră, siguranță și prim ajutor, educație financiară,
 * educație ecologică, siguranță online, cultură generală („Știați că?”), șah, tradiții românești,
 * sport și olimpism, limba franceză, limba germană.
 * Întrebări originale; generatoarele sunt legate de lecțiile din lectii-extracurricular.js.
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  const { pick, shuffle, sample, range, ex, gen, grupa, potrivire } = B.u;
  const TOATE = [1, 2, 3, 4];
  /** Id-urile lecției la toate clasele (lecțiile extracurriculare sunt la fel pentru I–IV). */
  const lectie = (s, slug) => TOATE.map((g) => `${g}-${s}-${slug}`);

  /** Întrebări scrise de mână: [întrebare, corect, 'greșit|greșit|greșit', emoji, explicație]. */
  function qa(id, subject, topic, grades, items, lectii) {
    return gen(id, subject, topic, grades, (rng) => {
      const [prompt, corect, gresite, visual, explicatie] = pick(rng, items);
      return ex(subject, topic, prompt, corect, gresite.split('|'), rng, { visual, explicatie });
    }, lectii);
  }

  /**
   * Grupe folosite în ambele sensuri: „Din ce grupă face parte X?” și „Care dintre acestea este <grupă>?”.
   * inversa(grupa) dă întrebarea pentru sensul al doilea.
   */
  function dubla(id, subject, topic, grades, grupe, lectii, { intrebare, eticheta = (g) => g, inversa, visual }) {
    grupa(id, subject, topic, grades, grupe, lectii, { intrebare, eticheta });
    return gen(`${id}-invers`, subject, topic, grades, (rng) => {
      const g = pick(rng, Object.keys(grupe));
      const alte = Object.keys(grupe).filter((k) => k !== g).flatMap((k) => grupe[k]);
      return ex(subject, topic, inversa(g), pick(rng, grupe[g]), sample(rng, alte, 3), rng, { visual });
    }, lectii);
  }

  /** „Ce alegi?” dintr-o listă de perechi [bine, rău]: întreabă fie varianta bună, fie pe cea rea. */
  function alegeri(id, subject, topic, grades, perechi, lectii, { bine, rau, visual }) {
    return gen(id, subject, topic, grades, (rng) => {
      const i = range(0, perechi.length - 1, rng);
      const buna = rng() < 0.6;
      const corect = perechi[i][buna ? 0 : 1];
      const altele = sample(rng, perechi.filter((_, j) => j !== i), 3).map((p) => p[buna ? 1 : 0]);
      return ex(subject, topic, buna ? bine : rau, corect, [perechi[i][buna ? 1 : 0], ...altele], rng, { visual });
    }, lectii);
  }

  // =================================================================== 🚦 EDUCAȚIE RUTIERĂ
  const R = 'rutiera';
  const INDICATOARE = {
    'de avertizare (triunghi cu margine roșie)': ['Atenție, copii!', 'Trecere de pietoni (avertizare)', 'Drum alunecos', 'Lucrări pe drum', 'Curbă periculoasă', 'Animale domestice', 'Trecere la nivel cu calea ferată', 'Semafor în față'],
    'de interzicere (cerc cu margine roșie)': ['Accesul interzis', 'Accesul interzis bicicletelor', 'Accesul interzis pietonilor', 'Oprirea interzisă', 'Staționarea interzisă', 'Depășirea interzisă', 'Limitare de viteză', 'Întoarcerea interzisă'],
    'de obligare (cerc albastru)': ['Pistă pentru biciclete', 'Drum pentru pietoni', 'Înainte', 'Ocolire prin dreapta', 'Viraj obligatoriu la dreapta', 'Sens giratoriu'],
    'de informare (pătrat sau dreptunghi albastru)': ['Trecere pentru pietoni', 'Parcare', 'Stație de autobuz', 'Spital', 'Stație de alimentare cu carburant', 'Drum cu sens unic'],
  };
  dubla('ru-indicatoare', R, 'Indicatoarele rutiere', TOATE, INDICATOARE, lectie(R, 'indicatoare'), { intrebare: (x) => `Ce fel de indicator este „${x}”?`, inversa: (g) => `Care dintre acestea este un indicator ${g.split(' (')[0]}?`, visual: '🚸' });
  qa('ru-semne', R, 'Indicatoarele rutiere', TOATE, [
    ['Ce formă are indicatorul STOP?', 'octogon roșu (opt laturi)', 'cerc albastru|triunghi galben|pătrat verde', '🛑', 'La STOP oprim obligatoriu, chiar dacă nu vine nimeni.'],
    ['Ce înseamnă indicatorul STOP?', 'oprire obligatorie', 'mergi mai repede|parcare|drum închis pentru totdeauna', '🛑'],
    ['Ce formă are indicatorul „Cedează trecerea”?', 'triunghi cu vârful în jos', 'cerc albastru|octogon|pătrat verde', '🔻'],
    ['Ce ne anunță indicatorul „Atenție, copii!”?', 'că în apropiere este o școală sau un loc de joacă', 'că drumul se termină|că urmează o benzinărie|că putem merge repede', '🚸'],
    ['Ce arată indicatorul albastru cu litera P?', 'loc de parcare', 'poliție|piață|pistă de biciclete', '🅿️'],
    ['Ce arată indicatorul cu o bicicletă albă pe cerc albastru?', 'pistă pentru biciclete', 'bicicletele sunt interzise|magazin de biciclete|concurs de ciclism', '🚲'],
    ['Ce culoare au indicatoarele de interzicere pe margine?', 'roșie', 'verde|albastră|galbenă', '⛔'],
    ['Ce indicator arată un loc unde pietonii traversează strada?', 'Trecere pentru pietoni', 'Drum alunecos|Parcare|Sens giratoriu', '🚶'],
    ['Ce ne arată indicatorul „Lucrări pe drum”?', 'că se repară drumul și trebuie atenție', 'că drumul e gol|că e voie la joacă|că urmează un parc', '🚧'],
    ['Ce indicator ne cere să nu intrăm deloc pe o stradă cu mașina?', 'Accesul interzis', 'Parcare|Stație de autobuz|Spital', '⛔'],
    ['Ce culoare au indicatoarele de informare?', 'albastră', 'roșie|neagră|maro', 'ℹ️'],
    ['Ce indicator arată unde oprește autobuzul?', 'Stație de autobuz', 'Drum alunecos|Depășirea interzisă|Curbă periculoasă', '🚏'],
    ['Ce ne anunță indicatorul cu o mașină care derapează?', 'drum alunecos', 'spălătorie auto|concurs de mașini|parcare', '🚗'],
    ['Ce arată indicatorul cu săgeți care se învârt în cerc?', 'sens giratoriu', 'spălătorie|loc de joacă|stație de taxi', '🔄'],
    ['Ce indicator arată că pe o stradă mașinile merg doar într-o direcție?', 'Drum cu sens unic', 'Accesul interzis bicicletelor|Spital|Parcare', '➡️'],
    ['Ce arată indicatorul cu un tren sau o locomotivă?', 'trecere la nivel cu calea ferată', 'gară de jucărie|muzeu|stație de autobuz', '🚂'],
    ['Ce arată indicatorul cu un pieton tăiat cu o linie roșie?', 'accesul interzis pietonilor', 'trecere pentru pietoni|loc de joacă|trotuar larg', '🚷'],
    ['Ce arată indicatorul cu o bicicletă tăiată cu o linie roșie?', 'accesul interzis bicicletelor', 'pistă pentru biciclete|reparații biciclete|concurs de biciclete', '🚳'],
  ], lectie(R, 'indicatoare'));
  qa('ru-semafor', R, 'Semaforul și traversarea', TOATE, [
    ['Ce facem când semaforul pentru pietoni este roșu?', 'așteptăm pe trotuar', 'traversăm repede|alergăm|traversăm printre mașini', '🔴'],
    ['Când traversăm la semafor?', 'când omulețul este verde și ne-am asigurat', 'când e roșu|când e galben pentru mașini|oricând', '🟢'],
    ['Câte culori are semaforul pentru mașini?', '3', '2|4|5', '🚦', 'Roșu, galben și verde.'],
    ['Câte culori are semaforul pentru pietoni?', '2', '3|1|4', '🚥', 'Roșu (stai) și verde (treci).'],
    ['Ce facem dacă omulețul verde începe să clipească înainte să pornim?', 'așteptăm următorul verde', 'alergăm să prindem verdele|traversăm pe diagonală|ne oprim în mijlocul străzii', '🚥'],
    ['Pe unde traversăm strada?', 'pe trecerea de pietoni (zebra)', 'printre mașinile parcate|prin curbă|pe unde e mai aproape', '🦓'],
    ['Încotro privim mai întâi înainte să traversăm, în România?', 'la stânga, apoi la dreapta, apoi iar la stânga', 'doar în sus|doar la dreapta|nu privim', '👀'],
    ['Cum traversăm strada?', 'mergând, fără să alergăm, pe drumul cel mai scurt', 'alergând în zigzag|uitându-ne în telefon|cu spatele', '🚶'],
    ['Cine are prioritate când semaforul nu funcționează și un polițist dirijează?', 'semnalele polițistului', 'semnul de pe stâlp|cine e mai grăbit|mașinile mari', '👮'],
    ['Ce înseamnă culoarea galbenă la semaforul pentru mașini?', 'atenție, urmează schimbarea culorii', 'grăbește-te|parcare|drum liber pentru pietoni', '🟡'],
  ], lectie(R, 'traversarea'));
  dubla('ru-sigur', R, 'Comportamentul pe stradă', TOATE, {
    sigur: ['să mergi pe trotuar', 'să traversezi pe zebră, la verde', 'să ții un adult de mână pe stradă', 'să porți cască pe bicicletă', 'să porți haine luminoase seara', 'să cobori din mașină pe partea trotuarului', 'să stai în scaunul de mașină pentru copii', 'să-ți pui centura de siguranță', 'să aștepți autobuzul în stație', 'să te joci în parc, departe de stradă', 'să te asiguri înainte să traversezi', 'să mergi pe marginea din stânga a drumului, acolo unde nu e trotuar', 'să folosești pista pentru biciclete', 'să ai lumini la bicicletă noaptea', 'să urci în autobuz după ce a oprit', 'să traversezi la pasajul subteran', 'să asculți semnalele polițistului', 'să-ți legi șireturile înainte să traversezi', 'să lași telefonul în buzunar când traversezi', 'să aștepți să treacă ambulanța'],
    periculos: ['să te joci cu mingea lângă stradă', 'să traversezi printre mașini parcate', 'să alergi peste stradă', 'să traversezi pe roșu', 'să mergi cu căștile în urechi pe zebră', 'să te uiți în telefon când traversezi', 'să traversezi prin curbă', 'să mergi cu bicicleta fără cască', 'să te agăți de mașini cu patinele', 'să cobori din mașină spre stradă', 'să stai în picioare pe bancheta mașinii', 'să deschizi ușa mașinii fără să te uiți', 'să te urci în tren în mers', 'să te joci pe calea ferată', 'să traversezi pe sub bariera coborâtă', 'să mergi pe trotinetă printre mașini', 'să mergi seara pe drum în haine închise la culoare', 'să sari din autobuz înainte să oprească', 'să deranjezi șoferul cât conduce', 'să mergi pe bicicletă cu doi copii pe ea', 'să te ascunzi după o mașină parcată', 'să alergi după minge pe carosabil', 'să mergi pe bordura trotuarului ca pe o sârmă', 'să traversezi când vezi o mașină aproape', 'să ieși dintre tufișuri direct în stradă', 'să faci cu trotineta curse pe trotuarul aglomerat', 'să te așezi pe marginea drumului', 'să scoți mâna pe geamul mașinii', 'să te joci cu ușile autobuzului', 'să stai prea aproape de marginea peronului'],
  }, lectie(R, 'pieton'), { intrebare: (x) => `Este sigur sau periculos ${x}?`, eticheta: (g) => (g === 'sigur' ? 'sigur ✅' : 'periculos ⚠️'), inversa: (g) => (g === 'sigur' ? 'Ce este sigur pe stradă?' : 'Ce este periculos pe stradă?'), visual: '🚸' });
  dubla('ru-transport', R, 'Mijloace de transport', TOATE, {
    'pe șosea': ['autobuzul', 'mașina', 'camionul', 'motocicleta', 'bicicleta', 'microbuzul școlar', 'taxiul'],
    'pe calea ferată': ['trenul', 'locomotiva', 'vagonul de marfă', 'metroul'],
    'pe apă': ['vaporul', 'barca', 'bacul', 'caiacul', 'submarinul', 'iahtul'],
    'prin aer': ['avionul', 'elicopterul', 'balonul cu aer cald', 'parapanta', 'hidroavionul în zbor'],
  }, lectie(R, 'bicicleta'), { intrebare: (x) => `Pe unde circulă ${x}?`, inversa: (g) => `Ce mijloc de transport circulă ${g}?`, visual: '🚌' });
  dubla('ru-prioritate', R, 'Biciclist și pasager', TOATE, {
    'are prioritate cu girofarul pornit': ['ambulanța', 'mașina de pompieri', 'mașina de poliție', 'mașina de jandarmerie', 'mașina SMURD'],
    'nu are prioritate specială': ['autobuzul școlar', 'taxiul', 'camionul de mobilă', 'mașina de livrări', 'bicicleta', 'tractorul', 'mașina de gunoi'],
  }, lectie(R, 'bicicleta'), { intrebare: (x) => `Ce putem spune despre ${x}, în trafic?`, inversa: (g) => (g.startsWith('are') ? 'Ce vehicul are prioritate când are girofarul și sirena pornite?' : 'Care dintre aceste vehicule NU are girofar și sirenă, deci nu are prioritate specială?'), visual: '🚨' });
  qa('ru-bicicleta', R, 'Biciclist și pasager', TOATE, [
    ['Ce protejează capul biciclistului?', 'casca', 'șapca|fularul|ochelarii de soare', '⛑️'],
    ['Ce lumină are bicicleta în față, noaptea?', 'albă', 'roșie|verde|violet', '🚲'],
    ['Ce lumină are bicicleta în spate?', 'roșie', 'albă|albastră|verde', '🔴'],
    ['La ce folosesc catadioptrii (ochii de pisică) de la bicicletă?', 'ca bicicleta să fie văzută noaptea', 'ca să meargă mai repede|ca să fie mai frumoasă|ca să sune', '✨'],
    ['La ce folosește soneria bicicletei?', 'ca să-i anunțăm pe ceilalți', 'ca să cântăm|ca să frânăm|ca să pornim lumina', '🔔'],
    ['De la ce vârstă poți merge singur cu bicicleta pe drumurile publice, în România?', 'de la 14 ani', 'de la 5 ani|de la 8 ani|de la 30 de ani', '🚲', 'Până atunci, copiii merg cu bicicleta în parc, pe pistă sau însoțiți de un adult.'],
    ['Unde stau copiii mici în mașină?', 'în scaunul special pentru copii, pe bancheta din spate', 'în brațele șoferului|pe bord|în portbagaj', '🚗'],
    ['Ce ne punem imediat ce ne așezăm în mașină?', 'centura de siguranță', 'căștile|mănușile|ochelarii', '🔒'],
    ['Pe ce parte coborâm din mașină?', 'pe partea dinspre trotuar', 'pe partea dinspre stradă|pe geam|pe oricare', '🚪'],
    ['Ce facem în autobuz?', 'ne ținem de bară și stăm liniștiți', 'alergăm pe culoar|scoatem capul pe geam|vorbim cu șoferul', '🚌'],
    ['Ce vehicule au prioritate când au girofarul și sirena pornite?', 'ambulanța, pompierii și poliția', 'mașinile roșii|autobuzele goale|bicicletele', '🚑'],
    ['Ce purtăm pe drum seara, ca să fim văzuți?', 'o vestă sau o bandă reflectorizantă', 'haine negre|o pălărie|nimic', '🦺'],
  ], lectie(R, 'bicicleta'));
  qa('ru-reguli', R, 'Comportamentul pe stradă', TOATE, [
    ['Ce este carosabilul?', 'partea străzii pe care circulă mașinile', 'trotuarul|parcul|curtea școlii', '🛣️'],
    ['Ce este trotuarul?', 'partea străzii pentru pietoni', 'drumul mașinilor|pista avioanelor|calea ferată', '🚶'],
    ['Ce facem când așteptăm să traversăm?', 'stăm pe trotuar, nu pe marginea bordurii', 'stăm pe carosabil|ne jucăm cu mingea|alergăm în cerc', '⏳'],
    ['De ce nu traversăm prin spatele autobuzului oprit?', 'șoferii mașinilor care vin nu ne pot vedea', 'autobuzul pleacă înapoi|e prea zgomotos|e interzis să ne uităm la autobuz', '🚌'],
    ['Ce facem când coborâm din autobuz și vrem să traversăm?', 'așteptăm să plece autobuzul, apoi traversăm pe zebră', 'traversăm prin fața autobuzului|alergăm pe după el|traversăm imediat', '🚏'],
    ['Ce înseamnă când o mașină are semnalizarea pornită (lumina care clipește)?', 'că va face la stânga sau la dreapta', 'că e stricată|că salută|că se oprește din motor', '🚘'],
    ['Ce face bariera coborâtă la calea ferată?', 'ne arată că vine trenul și nu avem voie să trecem', 'ne invită să trecem repede|arată că trenul a plecat demult|e doar decor', '🚧'],
    ['Ce facem dacă mingea ne scapă în stradă?', 'nu alergăm după ea; chemăm un adult', 'alergăm repede după ea|ne aruncăm după ea|traversăm printre mașini', '⚽'],
    ['Cum ne îmbrăcăm când mergem seara pe drum?', 'în haine deschise la culoare sau cu elemente reflectorizante', 'în haine negre|în pijama|cu glugă pe ochi', '🌙'],
    ['Pe ce parte a drumului circulă mașinile în România?', 'pe partea dreaptă', 'pe partea stângă|pe mijloc|pe unde vor', '➡️'],
    ['Ce înseamnă când polițistul ridică mâna în sus?', 'atenție, toți se opresc', 'toți pot merge|e ora de prânz|salută copiii', '👮'],
    ['Ce facem pe trotineta electrică, dacă suntem copii mici?', 'nu o folosim pe stradă; ne jucăm doar cu trotineta simplă, în parc', 'mergem pe stradă cu viteză|luăm un prieten cu noi|mergem pe trecerea de pietoni în viteză', '🛴'],
    ['Ce facem dacă un prieten vrea să traverseze pe roșu?', 'îl oprim și îi explicăm că e periculos', 'mergem și noi cu el|îl împingem|râdem', '🛑'],
    ['Unde așteptăm autobuzul școlar?', 'în stație, pe trotuar, departe de marginea drumului', 'pe carosabil|în mijlocul străzii|pe bordură, aplecați', '🚌'],
    ['Ce purtăm când mergem cu rolele?', 'cască, cotiere și genunchiere', 'doar ochelari de soare|nimic|o geacă groasă', '🛼'],
    ['Ce verificăm la bicicletă înainte de plimbare?', 'frânele, roțile și lumina', 'culoarea sonerie|cât de nouă e|numele bicicletei', '🔧'],
    ['Ce facem cu centura de siguranță pe un drum scurt?', 'o punem oricum', 'nu o punem|o punem doar pe autostradă|o ținem în mână', '🔒'],
    ['Ce facem când ușa autobuzului se închide?', 'ne îndepărtăm de ea', 'punem mâna să o oprim|ne sprijinim de ea|sărim prin ea', '🚪'],
    ['Cum traversăm când e o curbă și nu vedem mașinile?', 'nu traversăm acolo; căutăm un loc cu vizibilitate bună', 'alergăm repede|traversăm cu ochii închiși|strigăm tare', '↪️'],
    ['De ce nu ne jucăm în parcare?', 'șoferii care dau înapoi nu ne pot vedea', 'mașinile sunt murdare|e prea cald|e interzis să privim mașini', '🅿️'],
    ['Ce facem când un câine se apropie de noi pe trotuar?', 'stăm liniștiți și lăsăm stăpânul să-l țină', 'alergăm în stradă|țipăm și fugim|îl lovim', '🐕'],
    ['Cine ne ajută să traversăm în fața școlii, dimineața?', 'polițistul sau patrula școlară', 'vânzătorul|un necunoscut|șoferul de taxi', '🦺'],
    ['Ce facem pe un drum fără trotuar, la țară?', 'mergem pe partea stângă, unul după altul', 'mergem câte cinci în rând|mergem pe mijloc|ne jucăm pe drum', '🌾'],
    ['De ce nu ne uităm în telefon când traversăm?', 'nu vedem și nu auzim mașinile', 'se descarcă bateria|se sparge ecranul|ne obosesc degetele', '📱'],
    ['Ce face scaunul auto pentru copii?', 'ne ține în siguranță la o frână bruscă', 'ne face mai înalți pentru poze|ne încălzește|ne adoarme', '🪑'],
    ['Ce vehicul are coș în față, unde sunt cumpărăturile?', 'bicicleta de oraș', 'avionul|trenul|vaporul', '🚲'],
    ['Ce facem când vedem un indicator pe care nu-l cunoaștem?', 'întrebăm un adult ce înseamnă', 'îl ignorăm|îl lovim|îl rupem', '❓'],
    ['Ce facem la trecerea de cale ferată fără barieră?', 'ne oprim, ne uităm și ascultăm dacă vine trenul', 'trecem în fugă fără să ne uităm|ne oprim pe șine|ne jucăm pe șine', '🚂'],
    ['De ce mergem pe pista de biciclete doar cu bicicleta?', 'pentru că e făcută pentru bicicliști', 'pentru că e mai frumoasă|ca să ne plimbăm câinele|ca să stăm pe ea la poze', '🚲'],
    ['Ce faci dacă un șofer îți face semn să traversezi, dar e roșu pentru tine?', 'aștept verdele', 'traversez imediat|alerg|mă supăr pe șofer', '🔴'],
    ['Ce facem când mergem în grup cu clasa pe stradă?', 'mergem câte doi, după învățătoare', 'alergăm înainte|ne răspândim pe stradă|ne oprim la fiecare vitrină', '👫'],
    ['Ce facem cu trotineta când traversăm pe zebră?', 'coborâm și o împingem pe lângă noi', 'trecem în viteză|o lăsăm pe zebră|o aruncăm', '🛴'],
    ['Ce înseamnă sunetul unui claxon?', 'un șofer vrea să atragă atenția', 'a început o melodie|a plecat trenul|s-a terminat ora', '📯'],
  ], lectie(R, 'traversarea'));
  potrivire('pt-rutiera', R, 'Educație rutieră', TOATE, [
    ['trotuarul', 'locul pe unde merg pietonii'], ['zebra', 'trecerea pentru pietoni'], ['semaforul', 'arată când putem trece'], ['casca', 'protejează capul biciclistului'], ['centura', 'ne ține în siguranță în mașină'], ['girofarul', 'lumina care se rotește pe ambulanță'], ['indicatorul STOP', 'oprire obligatorie'], ['vesta reflectorizantă', 'ne face vizibili noaptea'], ['stația de autobuz', 'locul unde așteptăm autobuzul'], ['pista de biciclete', 'drumul pentru bicicliști'],
  ], lectie(R, 'pieton'), { coloane: ['Cuvântul', 'Ce este'] });

  // =================================================================== 🚨 SIGURANȚĂ ȘI PRIM AJUTOR
  const S = 'siguranta';
  const SITUATII = {
    'la cutremur': {
      bine: ['ne ghemuim sub o masă solidă și ne protejăm capul', 'stăm departe de geamuri și dulapuri înalte', 'rămânem pe loc până se oprește', 'ascultăm indicațiile învățătoarei', 'ieșim calm, după ce s-a oprit, fără să alergăm'],
      cand: ['ne ghemuim sub o masă solidă și ne protejăm capul', 'rămânem pe loc până se oprește pământul să se miște'],
      rau: ['fugim pe scări în timpul cutremurului', 'luăm liftul', 'ne ascundem lângă geam', 'sărim pe fereastră'],
      emoji: '🌍',
    },
    'la incendiu': {
      bine: ['sunăm la 112 (sau anunțăm un adult)', 'ieșim din clădire pe drumul cel mai scurt', 'ne mișcăm aplecați, aproape de podea, dacă e fum', 'ne acoperim nasul și gura cu o cârpă udă', 'atingem ușa cu dosul palmei, să vedem dacă e fierbinte'],
      cand: ['ne mișcăm aplecați, aproape de podea, dacă e fum', 'ne acoperim nasul și gura cu o cârpă udă', 'atingem ușa cu dosul palmei, să vedem dacă e fierbinte'],
      rau: ['ne ascundem sub pat sau în dulap', 'luăm liftul', 'ne întoarcem după jucării', 'deschidem larg toate geamurile'],
      emoji: '🔥',
    },
    'la furtună cu fulgere': {
      bine: ['intrăm într-o clădire', 'stăm departe de copacii înalți', 'ieșim din apă dacă suntem la scăldat', 'stăm departe de stâlpi și sârme'],
      cand: ['stăm departe de copacii înalți când tună', 'ieșim din apă dacă suntem la scăldat și tună'],
      rau: ['ne adăpostim sub un copac singuratic', 'înotăm în lac', 'ținem o umbrelă de metal pe câmp', 'urcăm pe un deal înalt'],
      emoji: '⛈️',
    },
    'la caniculă (căldură mare)': {
      bine: ['bem multă apă', 'stăm la umbră între orele 11 și 17', 'purtăm pălărie și haine subțiri', 'folosim cremă de protecție solară'],
      cand: ['stăm la umbră între orele 11 și 17', 'purtăm pălărie și haine subțiri', 'folosim cremă de protecție solară'],
      rau: ['alergăm în soare la amiază', 'stăm în mașina închisă', 'bem doar sucuri dulci', 'stăm fără pălărie la soare ore întregi'],
      emoji: '🥵',
    },
    'la inundație': {
      bine: ['urcăm la etaj sau pe un loc mai înalt', 'ascultăm indicațiile salvatorilor', 'stăm departe de apa care curge', 'oprim curentul, cu ajutorul unui adult'],
      cand: ['urcăm la etaj sau pe un loc mai înalt', 'stăm departe de apa care curge'],
      rau: ['ne jucăm în apa de inundație', 'trecem prin apa care curge repede', 'atingem prize când e apă pe jos', 'coborâm în pivniță'],
      emoji: '🌊',
    },
    'la ger mare': {
      bine: ['ne îmbrăcăm în mai multe straturi', 'purtăm căciulă și mănuși', 'intrăm la cald dacă nu ne mai simțim degetele', 'bem ceai cald'],
      cand: ['ne îmbrăcăm în mai multe straturi', 'purtăm căciulă și mănuși', 'intrăm la cald dacă nu ne mai simțim degetele'],
      rau: ['lingem bara de metal înghețată', 'ieșim cu părul ud', 'mergem pe gheața lacului', 'stăm ore întregi afară fără mănuși'],
      emoji: '🥶',
    },
  };
  gen('si-situatii', S, 'Situații de urgență', TOATE, (rng) => {
    const [loc, s] = pick(rng, Object.entries(SITUATII));
    if (rng() < 0.65) return ex(S, 'Situații de urgență', `Ce este corect să facem ${loc}?`, pick(rng, s.bine), sample(rng, s.rau, 3), rng, { visual: s.emoji });
    return ex(S, 'Situații de urgență', `Ce NU trebuie să facem ${loc}?`, pick(rng, s.rau), sample(rng, s.bine, 3), rng, { visual: s.emoji, explicatie: `Corect ${loc}: ${s.bine[0]}.` });
  }, [...lectie(S, 'urgente'), ...lectie(S, 'cutremur-incendiu')]);
  qa('si-112', S, 'Numărul de urgență 112', TOATE, [
    ['Ce număr sunăm în România la o urgență?', '112', '911|100|123', '☎️', 'La 112 răspund pompierii, ambulanța și poliția.'],
    ['Când sunăm la 112?', 'când cineva e în pericol și are nevoie urgentă de ajutor', 'ca să ne jucăm|ca să aflăm ora|când ne plictisim', '🚑'],
    ['Ce spunem mai întâi când sunăm la 112?', 'ce s-a întâmplat și unde suntem', 'ce culoare ne place|cum ne cheamă câinele|o glumă', '📍'],
    ['Ce facem după ce am spus ce s-a întâmplat la 112?', 'rămânem la telefon și răspundem la întrebări', 'închidem imediat|sunăm iar și iar|ne ascundem', '📞'],
    ['Ce este bine să știm pe de rost, pentru urgențe?', 'adresa noastră și numărul de telefon al unui părinte', 'parola de la tabletă a vecinului|numărul de la pizzerie|ziua tuturor colegilor', '🏠'],
    ['Este voie să sunăm la 112 în glumă?', 'nu, e interzis și poate întârzia ajutorul pentru cineva în pericol', 'da, e amuzant|da, dacă suntem mulți|da, în vacanță', '🚫'],
    ['Cine vine când sunăm la 112 pentru un incendiu?', 'pompierii', 'poștașul|brutarul|profesorul', '🚒'],
    ['Cine vine când cineva s-a rănit grav?', 'ambulanța', 'gunoierii|taxiul|vânzătorul', '🚑'],
  ], lectie(S, 'urgente'));
  qa('si-prim-ajutor', S, 'Primul ajutor', TOATE, [
    ['Ce facem întâi cu o zgârietură murdară?', 'o spălăm cu apă curată și săpun', 'o acoperim cu pământ|o lingem|nu facem nimic', '🩹'],
    ['Ce punem pe o zgârietură curățată?', 'un plasture', 'unt|pastă de dinți|lipici', '🩹'],
    ['Ce facem la o arsură mică (de la o cană fierbinte)?', 'ținem locul sub apă rece de la robinet câteva minute', 'punem pastă de dinți|punem unt|o acoperim cu gheață direct', '💧', 'Apa rece (nu gheața) răcește pielea arsă. Anunțăm imediat un adult.'],
    ['Ce facem când ne curge sânge din nas?', 'aplecăm capul ușor în față și strângem nasul', 'dăm capul pe spate|ne culcăm|suflăm tare nasul', '👃'],
    ['Ce punem pe o lovitură ca să nu se umfle?', 'ceva rece, învelit într-un prosop', 'o pernă caldă|sare|nimic, alergăm mai departe', '🧊'],
    ['Ce facem dacă vedem pe cineva rănit?', 'chemăm imediat un adult sau sunăm la 112', 'fugim acasă fără să spunem|facem poze|râdem', '🆘'],
    ['Ce facem dacă ne-a înțepat o albină?', 'anunțăm un adult și punem ceva rece', 'scărpinăm tare|alergăm după albină|punem pământ', '🐝'],
    ['Ce facem dacă un coleg se îneacă cu mâncare, dar poate tuși?', 'îl lăsăm să tușească și chemăm un adult', 'îi dăm repede să mănânce|îl lovim cu putere|îl lăsăm singur', '😮‍💨'],
    ['Cum ne protejăm când ajutăm pe cineva care sângerează?', 'nu atingem sângele cu mâna goală; chemăm un adult cu mănuși', 'atingem rana cu mâna murdară|suflăm pe rană|punem frunze', '🧤'],
    ['Unde găsim lucrurile pentru primul ajutor?', 'în trusa de prim ajutor', 'în penar|în frigider|în ghiozdanul colegului', '🧰'],
  ], lectie(S, 'prim-ajutor'));
  dubla('si-trusa', S, 'Trusa de prim ajutor', TOATE, {
    'este în trusa de prim ajutor': ['plasturii', 'fașa (bandajul)', 'compresele sterile', 'dezinfectantul', 'mănușile de unică folosință', 'foarfeca cu vârf rotunjit', 'termometrul', 'pansamentul', 'leucoplastul', 'folia izotermă'],
    'nu este în trusa de prim ajutor': ['bomboanele', 'creionul colorat', 'mingea', 'telecomanda', 'lipiciul', 'jucăria de pluș', 'sarea', 'cheile de la casă', 'pasta de dinți', 'chibriturile'],
  }, lectie(S, 'prim-ajutor'), { intrebare: (x) => `Unde se potrivește: ${x}?`, inversa: (g) => (g.startsWith('este') ? 'Ce găsim în trusa de prim ajutor?' : 'Ce NU găsim în trusa de prim ajutor?'), visual: '🧰' });
  dubla('si-acasa', S, 'Pericole acasă', TOATE, {
    'sigur ✅': ['să-ți speli mâinile cu apă și săpun', 'să lași medicamentele doar adulților', 'să ceri ajutor ca să ajungi la un raft înalt', 'să ții foarfeca cu vârful în jos', 'să ștergi apa vărsată pe jos', 'să închizi ușa când ești singur acasă', 'să ții jucăriile strânse, ca să nu se împiedice cineva', 'să întrebi un adult înainte să folosești cuptorul', 'să nu deschizi ușa necunoscuților', 'să ții mâinile uscate când atingi un aparat electric', 'să porți cască la role', 'să înoți doar unde e salvamar', 'să te speli pe mâini după ce mângâi animale', 'să cureți fructele înainte să le mănânci', 'să-ți pui vestă de salvare în barcă', 'să ții distanța de un câine care mârâie'],
    'periculos ⚠️': ['să bagi obiecte în priză', 'să te joci cu chibriturile', 'să guști pastile care arată ca bomboanele', 'să te urci pe pervaz', 'să te apleci peste balcon', 'să atingi aragazul aprins', 'să guști detergenți', 'să te joci cu cuțitele', 'să folosești uscătorul de păr lângă cada plină', 'să deschizi ușa unui străin', 'să tragi de firul unui aparat din priză', 'să te urci pe un scaun pus pe masă', 'să atingi fierul de călcat', 'să te joci cu pungile de plastic pe cap', 'să alergi cu creionul în mână', 'să mănânci ciuperci culese de tine', 'să te apropii de un câine necunoscut', 'să sari în apă unde nu știi cât e de adâncă', 'să lași lumânarea aprinsă nesupravegheată', 'să te urci în copaci înalți fără ajutor'],
  }, lectie(S, 'acasa'), { intrebare: (x) => `Este sigur sau periculos ${x}?`, inversa: (g) => (g.startsWith('sigur') ? 'Ce este sigur?' : 'Ce este periculos?'), visual: '🏠' });
  qa('si-straini', S, 'Străinii și siguranța mea', TOATE, [
    ['Un necunoscut îți oferă dulciuri și îți spune să mergi cu el. Ce faci?', 'spun „Nu!”, plec și anunț un adult de încredere', 'merg cu el|iau dulciurile și rămân|îi spun unde locuiesc', '🙅'],
    ['Cineva necunoscut sună la ușă când ești singur acasă. Ce faci?', 'nu deschid și sun un părinte', 'deschid repede|îi spun că sunt singur|îl invit înăuntru', '🚪'],
    ['Te-ai rătăcit într-un magazin mare. Pe cine poți ruga să te ajute?', 'o vânzătoare de la casă sau un paznic', 'pe oricine din parcare|pe nimeni, ies singur pe stradă|un copil mai mic', '🏬'],
    ['Ce este un adult de încredere?', 'un părinte, bunicul, învățătoarea, cineva care te ocrotește', 'orice om care îți dă bomboane|un necunoscut de pe internet|oricine are mașină', '🤝'],
    ['Un secret care te face să te simți rău sau speriat…', 'trebuie spus unui adult de încredere', 'trebuie ținut pentru totdeauna|trebuie spus doar unui străin|trebuie uitat', '💬'],
    ['Ce faci dacă cineva te atinge într-un fel care nu-ți place?', 'spun „Stop!” și spun unui adult de încredere', 'tac și nu spun nimănui|cred că e vina mea|râd', '✋'],
    ['Cu cine pleci de la școală?', 'doar cu persoanele stabilite de părinți', 'cu oricine mă cheamă|cu un necunoscut drăguț|cu oricine are mașină frumoasă', '🏫'],
  ], lectie(S, 'acasa'));
  gen('si-cand', S, 'Situații de urgență', TOATE, (rng) => {
    const [loc, s] = pick(rng, Object.entries(SITUATII));
    return ex(S, 'Situații de urgență', `Când este bine să facem așa: „${pick(rng, s.cand || s.bine)}”?`, loc, Object.keys(SITUATII), rng, { visual: '🧭' });
  }, lectie(S, 'cutremur-incendiu'));
  dubla('si-incredere', S, 'Străinii și siguranța mea', TOATE, {
    'adult de încredere 🤝': ['mama', 'tata', 'bunica', 'învățătoarea', 'polițistul în uniformă', 'medicul școlii', 'directorul școlii', 'vânzătoarea de la casa magazinului', 'antrenorul de la club', 'asistenta de la cabinet'],
    'necunoscut ⚠️': ['un om pe care nu l-ai mai văzut, din parc', 'cineva care îți scrie pe internet', 'un șofer care te cheamă la mașină', 'un om care îți oferă bomboane pe stradă', 'cineva care sună la ușă și nu se prezintă', 'un „prieten” din joc pe care nu l-ai văzut', 'un om care spune că te trimite mama, dar nu știe parola familiei', 'un trecător care îți cere să-l ajuți să-și caute cățelul'],
  }, lectie(S, 'acasa'), { intrebare: (x) => `Cine este ${x}?`, inversa: (g) => (g.startsWith('adult') ? 'Pe cine poți ruga să te ajute dacă te-ai pierdut?' : 'De cine trebuie să fim atenți?'), visual: '🧒' });
  dubla('si-obiecte', S, 'Pericole acasă', TOATE, {
    'periculos, nu ne jucăm cu el ⚠️': ['cuțitul', 'foarfeca ascuțită', 'chibriturile', 'bricheta', 'medicamentele', 'detergentul', 'înălbitorul', 'acul de cusut', 'fierul de călcat', 'petardele', 'sticla spartă', 'cuiele', 'insecticidul', 'priza', 'aragazul', 'lumânarea aprinsă'],
    'bun de joacă ✅': ['mingea moale', 'ursulețul de pluș', 'cuburile mari', 'cartea de colorat', 'puzzle-ul', 'plastilina', 'coarda', 'păpușa', 'creioanele colorate', 'zmeul', 'mașinuța de plastic', 'jocul de societate'],
  }, lectie(S, 'acasa'), { intrebare: (x) => `Cum este ${x} pentru joacă?`, inversa: (g) => (g.startsWith('periculos') ? 'Cu ce NU avem voie să ne jucăm?' : 'Cu ce ne putem juca liniștiți?'), visual: '🧸' });
  potrivire('pt-siguranta', S, 'Siguranță și prim ajutor', TOATE, [
    ['112', 'numărul unic de urgență'], ['plasturele', 'acoperă o zgârietură'], ['pompierii', 'sting incendiile'], ['ambulanța', 'duce bolnavii la spital'], ['cutremurul', 'pământul se mișcă'], ['trusa de prim ajutor', 'cutia cu plasturi și fașă'], ['extinctorul', 'stinge un foc mic'], ['ieșirea de urgență', 'ușa pe unde evacuăm clădirea'], ['detectorul de fum', 'sună când simte fum'], ['apa rece', 'răcește o arsură mică'],
  ], lectie(S, 'urgente'), { coloane: ['Cuvântul', 'Ce este / la ce folosește'] });

  // =================================================================== 💰 EDUCAȚIE FINANCIARĂ
  const F = 'financiara';
  const lei = (n) => (n === 1 ? '1 leu' : `${n} ${n % 100 >= 20 || (n % 100 === 0 && n !== 0) ? 'de ' : ''}lei`);
  const bani = (n) => (n === 1 ? '1 ban' : `${n} ${n % 100 >= 20 ? 'de ' : ''}bani`);
  const LUCRURI = [['un caiet', '📒', 1, 10], ['un creion', '✏️', 1, 5], ['o minge', '⚽', 10, 60], ['o carte', '📘', 10, 60], ['o păpușă', '🪆', 20, 120], ['un suc', '🧃', 2, 9], ['o înghețată', '🍦', 3, 15], ['un covrig', '🥨', 1, 5], ['un penar', '🖍️', 10, 50], ['un ghiozdan', '🎒', 50, 300], ['o pereche de pantofi sport', '👟', 80, 400], ['un joc de societate', '🎲', 30, 200], ['un tricou', '👕', 20, 100], ['o bicicletă', '🚲', 300, 900], ['un puzzle', '🧩', 15, 90], ['un măr', '🍎', 1, 4], ['o pâine', '🍞', 2, 8], ['un buchet de flori', '💐', 15, 80], ['un zmeu', '🪁', 10, 70], ['o cutie de creioane colorate', '🖍️', 8, 40]];
  const maxLei = (grade) => [0, 10, 50, 100, 500][grade];
  const aproapeLei = (n, rng) => shuffle(rng, [n + 1, n - 1, n + 2, n - 2, n + 10, n - 10, n + 5, n - 5].filter((x) => x >= 0 && x !== n)).slice(0, 3).map(lei);
  const pret = (rng, grade, minim = 1) => {
    const l = pick(rng, LUCRURI.filter((x) => x[2] <= maxLei(grade)));
    return [l, range(Math.max(minim, l[2]), Math.min(l[3], maxLei(grade)), rng)];
  };
  gen('fi-rest', F, 'Cumpărături și rest', TOATE, (rng, grade) => {
    const [l, p] = pret(rng, grade);
    const a = range(p, maxLei(grade), rng);
    return ex(F, 'Cumpărături și rest', `Ai ${lei(a)} și cumperi ${l[0]} care costă ${lei(p)}. Câți lei îți rămân?`, lei(a - p), aproapeLei(a - p, rng), rng, { visual: l[1], explicatie: `${a} − ${p} = ${a - p}` });
  }, lectie(F, 'cumparaturi'));
  gen('fi-total', F, 'Cumpărături și rest', TOATE, (rng, grade) => {
    const [a, pa] = pret(rng, grade);
    let [b, pb] = pret(rng, grade);
    for (let i = 0; i < 10 && b[0] === a[0]; i++) [b, pb] = pret(rng, grade);
    if (b[0] === a[0] || pa + pb > maxLei(grade) * 2) return ex(F, 'Cumpărături și rest', `Cât costă două lucruri de câte ${lei(pa)}?`, lei(2 * pa), aproapeLei(2 * pa, rng), rng, { visual: a[1] });
    return ex(F, 'Cumpărături și rest', `Cât costă împreună ${a[0]} (${lei(pa)}) și ${b[0]} (${lei(pb)})?`, lei(pa + pb), aproapeLei(pa + pb, rng), rng, { visual: '🛒', explicatie: `${pa} + ${pb} = ${pa + pb}` });
  }, lectie(F, 'cumparaturi'));
  gen('fi-imi-permit', F, 'Cumpărături și rest', [2, 3, 4], (rng, grade) => {
    const suma = range(Math.ceil(maxLei(grade) / 5), maxLei(grade), rng);
    const ieftine = LUCRURI.filter((x) => x[2] <= suma);
    const scumpe = LUCRURI.filter((x) => x[3] > suma);
    if (!ieftine.length || scumpe.length < 3) return ex(F, 'Cumpărături și rest', 'Ce faci dacă nu ai destui bani pentru ceva ce îți dorești?', 'economisesc până strâng suma', ['iau fără să plătesc', 'mă supăr pe toată lumea', 'cer bani de la străini'], rng, { visual: '🐷' });
    const c = pick(rng, ieftine);
    const pc = range(c[2], Math.min(c[3], suma), rng);
    const gresite = sample(rng, scumpe.filter((x) => x[0] !== c[0]), 3).map((x) => `${x[0]} (${lei(range(Math.max(x[2], suma + 1), Math.max(x[3], suma + 1), rng))})`);
    return ex(F, 'Cumpărături și rest', `Ai ${lei(suma)}. Ce îți poți cumpăra?`, `${c[0]} (${lei(pc)})`, gresite, rng, { visual: '👛' });
  }, lectie(F, 'cumparaturi'));
  gen('fi-economii', F, 'Economisirea', [2, 3, 4], (rng, grade) => {
    const x = range(1, grade === 2 ? 5 : 10, rng) * (grade === 4 ? 5 : 1);
    const n = range(2, grade === 2 ? 5 : 10, rng);
    return ex(F, 'Economisirea', `Pui în pușculiță ${lei(x)} în fiecare săptămână. Câți lei strângi în ${n} săptămâni?`, lei(x * n), aproapeLei(x * n, rng), rng, { visual: '🐷', explicatie: `${x} × ${n} = ${x * n}` });
  }, lectie(F, 'economii'));
  gen('fi-cat-timp', F, 'Economisirea', [3, 4], (rng) => {
    const x = pick(rng, [2, 5, 10, 20]);
    const n = range(2, 10, rng);
    return ex(F, 'Economisirea', `Vrei o jucărie de ${lei(x * n)} și pui deoparte ${lei(x)} pe săptămână. În câte săptămâni strângi banii?`, `${n} săptămâni`, [n - 1, n + 1, n + 2, x].filter((k) => k > 0 && k !== n).map((k) => `${k} ${k === 1 ? 'săptămână' : k >= 20 ? 'de săptămâni' : 'săptămâni'}`), rng, { visual: '📅', explicatie: `${x * n} : ${x} = ${n}` });
  }, lectie(F, 'economii'));
  gen('fi-monede', F, 'Banii românești', [2, 3, 4], (rng) => {
    const m = sample(rng, [1, 5, 10, 50], range(1, 2, rng));
    const k = m.map(() => range(1, 4, rng));
    const total = m.reduce((s, v, i) => s + v * k[i], 0);
    const text = m.map((v, i) => `${k[i]} ${k[i] === 1 ? 'monedă' : 'monede'} de ${bani(v)}`).join(' și ');
    const fmt = (t) => (t >= 100 ? (t % 100 ? `${lei(Math.floor(t / 100))} și ${bani(t % 100)}` : lei(t / 100)) : bani(t));
    const gr = [total + 5, total - 5, total + 10, total - 10, total + 1].filter((x) => x > 0 && x !== total);
    return ex(F, 'Banii românești', `Câți bani ai, dacă ai ${text}?`, fmt(total), [...new Set(gr.map(fmt))].filter((x) => x !== fmt(total)), rng, { visual: '🪙', explicatie: '1 leu = 100 de bani.' });
  }, lectie(F, 'banii'));
  const BANCNOTE = [['1 leu', 'Nicolae Iorga'], ['5 lei', 'George Enescu'], ['10 lei', 'Nicolae Grigorescu'], ['50 de lei', 'Aurel Vlaicu'], ['100 de lei', 'Ion Luca Caragiale'], ['200 de lei', 'Lucian Blaga'], ['500 de lei', 'Mihai Eminescu']];
  gen('fi-bancnote', F, 'Banii românești', [3, 4], (rng) => {
    const [b, p] = pick(rng, BANCNOTE);
    if (rng() < 0.5) return ex(F, 'Banii românești', `Cine apare pe bancnota de ${b}?`, p, BANCNOTE.map((x) => x[1]), rng, { visual: '💵' });
    return ex(F, 'Banii românești', `Pe ce bancnotă apare ${p}?`, b, BANCNOTE.map((x) => x[0]), rng, { visual: '💵' });
  }, lectie(F, 'banii'));
  qa('fi-notiuni', F, 'Banii românești', TOATE, [
    ['Cum se numește moneda României?', 'leul', 'euro|dolarul|lira', '🇷🇴'],
    ['Câți bani are un leu?', '100 de bani', '10 bani|50 de bani|1.000 de bani', '🪙'],
    ['Care este cea mai mare bancnotă românească?', '500 de lei', '100 de lei|1.000 de lei|200 de lei', '💵'],
    ['Ce monede românești folosim?', '1, 5, 10 și 50 de bani', '2, 3, 4 bani|1, 2, 3 lei|20 și 30 de bani', '🪙'],
    ['Ce primim de la casă după ce plătim?', 'bonul (chitanța) și restul', 'o jucărie gratuită|banii înapoi pe toți|nimic', '🧾'],
    ['Cum se numește moneda folosită în multe țări din Europa?', 'euro', 'leul|rubla|yenul', '💶'],
    ['Ce este un card bancar?', 'o cartelă cu care plătim din banii din cont', 'o carte poștală|un bilet de autobuz|un joc de cărți', '💳'],
    ['De unde vin banii unei familii, de obicei?', 'din munca părinților (salariu)', 'din copaci|din imprimanta de acasă|din magazin, gratuit', '💼'],
  ], lectie(F, 'banii'));
  grupa('fi-nevoi', F, 'Nevoi și dorințe', TOATE, {
    'nevoie (ne trebuie ca să trăim)': ['mâncarea', 'apa', 'o casă', 'hainele de iarnă', 'medicamentele când suntem bolnavi', 'încălțămintea', 'rechizitele pentru școală', 'căldura în casă', 'săpunul', 'patul pentru dormit'],
    'dorință (ne-ar plăcea, dar putem trăi fără)': ['o consolă de jocuri', 'a zecea mașinuță de jucărie', 'o înghețată în plus', 'o tabletă nouă', 'un costum de supererou', 'o excursie la Disneyland', 'un telefon scump', 'bomboane colorate', 'o minge de colecție', 'un abonament la jocuri online'],
  }, lectie(F, 'economii'), { intrebare: (x) => `Este ${x} o nevoie sau o dorință?` });
  alegeri('fi-alegeri', F, 'Economisirea', TOATE, [
    ['pun o parte din bani în pușculiță', 'cheltui toți banii în prima zi'],
    ['compar prețurile înainte să cumpăr', 'cumpăr primul lucru pe care îl văd'],
    ['îmi fac o listă de cumpărături', 'cumpăr tot ce îmi place la raft'],
    ['am grijă de lucrurile mele, ca să țină mult', 'stric jucăriile și cer altele noi'],
    ['închid lumina când plec din cameră', 'las lumina aprinsă toată ziua'],
    ['repar ce se poate repara', 'arunc tot ce are o mică problemă'],
    ['aștept să strâng banii pentru un lucru dorit', 'cer bani împrumut ca să cumpăr imediat'],
    ['împart o gustare cu fratele', 'cumpăr câte două din toate'],
    ['donez jucăriile pe care nu le mai folosesc', 'arunc jucăriile bune la gunoi'],
    ['închid robinetul cât mă spăl pe dinți', 'las apa să curgă degeaba'],
  ], lectie(F, 'economii'), { bine: 'Ce obicei te ajută să economisești?', rau: 'Ce obicei risipește banii sau lucrurile?', visual: '🐷' });
  potrivire('pt-financiara', F, 'Educație financiară', TOATE, [
    ['pușculița', 'locul unde strângem economii'], ['prețul', 'cât costă un lucru'], ['restul', 'banii primiți înapoi la plată'], ['salariul', 'banii primiți pentru muncă'], ['bonul fiscal', 'hârtia care arată ce am plătit'], ['bugetul', 'planul pentru cum cheltuim banii'], ['banca', 'instituția care păstrează banii în siguranță'], ['reducerea', 'prețul mai mic decât de obicei'], ['economisirea', 'punem bani deoparte pentru mai târziu'], ['donația', 'dăruim pentru cei care au nevoie'],
  ], lectie(F, 'economii'), { coloane: ['Cuvântul', 'Ce înseamnă'] });

  // =================================================================== 🌍 EDUCAȚIE ECOLOGICĂ
  const E = 'ecologie';
  const CONTAINERE = {
    'galben (plastic și metal)': ['sticla de plastic de la apă', 'doza de suc', 'punga de plastic', 'cutia de conserve', 'caserola de plastic', 'capacul de metal', 'flaconul de șampon gol', 'folia de aluminiu curată', 'paharul de iaurt (clătit)', 'cutia de lapte tip tetra pak', 'sticla de detergent goală', 'capacul de la borcan', 'tubul gol de pastă de dinți', 'ambalajul de la biscuiți'],
    'albastru (hârtie și carton)': ['ziarul vechi', 'cutia de carton', 'caietul folosit', 'revista', 'punga de hârtie', 'rola de carton de la prosoape', 'plicul', 'cutia de pantofi', 'cartonul de ouă', 'foaia de desen nefolosită', 'fluturașul de reclamă', 'cutia de cereale', 'calendarul vechi'],
    'verde (sticlă)': ['borcanul de gem gol', 'sticla de sticlă de la suc', 'borcanul de murături', 'sticluța de parfum goală', 'sticla de ulei de sticlă', 'borcanul de miere gol', 'sticla de apă minerală de sticlă', 'borcanul de zacuscă', 'sticluța de sirop'],
    'maro (resturi biodegradabile)': ['coaja de banană', 'cotorul de măr', 'cojile de cartofi', 'zațul de cafea', 'frunzele uscate', 'iarba tăiată', 'cojile de ouă', 'resturile de salată', 'florile ofilite', 'pliculețul de ceai folosit', 'cojile de morcovi', 'resturile de varză', 'miezul de pepene', 'crenguțele tăiate'],
  };
  grupa('ec-container', E, 'Reciclarea', TOATE, CONTAINERE, lectie(E, 'reciclarea'), { intrebare: (x) => `În ce container aruncăm ${x}?` });
  gen('ec-ce-arunc', E, 'Reciclarea', TOATE, (rng) => {
    const [c, l] = pick(rng, Object.entries(CONTAINERE));
    const alte = Object.entries(CONTAINERE).filter(([k]) => k !== c).flatMap(([, x]) => x);
    return ex(E, 'Reciclarea', `Ce aruncăm în containerul ${c.split(' (')[0]}?`, pick(rng, l), sample(rng, alte, 3), rng, { visual: '♻️', explicatie: `Containerul ${c}.` });
  }, lectie(E, 'reciclarea'));
  qa('ec-speciale', E, 'Reciclarea', TOATE, [
    ['Unde ducem bateriile uzate?', 'la punctele speciale de colectare (cutii în magazine, școli)', 'în coșul de gunoi|în râu|în ghiveci', '🔋', 'Bateriile conțin substanțe periculoase pentru pământ și apă.'],
    ['Unde ducem un telefon sau un televizor stricat?', 'la un centru de colectare a aparatelor electrice', 'în pădure|în containerul de hârtie|în toaletă', '📺'],
    ['Ce facem cu uleiul folosit la gătit?', 'îl strângem într-o sticlă și îl ducem la colectare', 'îl turnăm în chiuvetă|îl aruncăm în râu|îl turnăm în iarbă', '🛢️'],
    ['Ce înseamnă să reciclăm?', 'să transformăm deșeurile în lucruri noi', 'să aruncăm totul împreună|să ardem gunoiul|să îngropăm jucării', '♻️'],
    ['Ce înseamnă să refolosim?', 'să folosim un lucru de mai multe ori', 'să-l aruncăm repede|să-l cumpărăm de două ori|să-l stricăm', '🔁'],
    ['Care sunt cei trei „R” ai ecologiei?', 'reducem, refolosim, reciclăm', 'rupem, risipim, ridicăm|râdem, rulăm, reparăm|roșu, roz, rotund', '♻️'],
    ['Ce trebuie să facem cu ambalajele înainte să le reciclăm?', 'să le golim și să le turtim', 'să le umplem cu apă|să le ardem|să le pictăm', '🧴'],
    ['Ce se poate face din hârtia reciclată?', 'hârtie nouă și carton', 'mere|sticlă nouă|baterii', '📄'],
    ['Ce obținem din resturile de fructe și legume puse la compost?', 'îngrășământ natural pentru plante', 'plastic nou|benzină|metal', '🌱'],
  ], lectie(E, 'reciclarea'));
  alegeri('ec-alegeri', E, 'Obiceiuri prietenoase cu natura', TOATE, [
    ['sacoșa de pânză, folosită de multe ori', 'o pungă nouă de plastic la fiecare cumpărătură'],
    ['sticla de apă reutilizabilă', 'sticle de plastic de unică folosință în fiecare zi'],
    ['mersul pe jos sau cu bicicleta pe distanțe mici', 'mașina pentru fiecare drum scurt'],
    ['închid robinetul cât mă spăl pe dinți', 'las apa să curgă tot timpul'],
    ['sting lumina când ies din cameră', 'las luminile aprinse în toată casa'],
    ['scriu pe ambele fețe ale foii', 'rup o foaie nouă pentru fiecare cuvânt'],
    ['fac duș scurt', 'umplu cada de mai multe ori pe zi'],
    ['plantez un copac', 'rup ramurile copacilor din parc'],
    ['arunc gunoiul la coș', 'las gunoiul pe iarbă după picnic'],
    ['repar jucăria stricată', 'arunc jucăria la prima zgârietură'],
    ['opresc televizorul de la buton când nu mă uit', 'las televizorul pornit toată noaptea'],
    ['folosesc tacâmuri lavabile la picnic', 'folosesc tacâmuri de plastic aruncate după o masă'],
    ['merg cu autobuzul în loc de trei mașini', 'fiecare membru al familiei merge cu mașina lui'],
    ['hrănesc păsările iarna cu semințe', 'sperii păsările din cuib'],
    ['dau hainele mici altor copii', 'arunc hainele bune la gunoi'],
    ['las frunzele să se descompună în grădină', 'ard frunzele în curte'],
    ['iau doar cât pot mânca', 'las mâncare în farfurie și o arunc'],
    ['folosesc baterii reîncărcabile', 'arunc bateriile la coșul obișnuit'],
    ['culeg gunoaiele de pe malul râului', 'arunc pietre în cuiburile păsărilor'],
    ['închid geamul când merge încălzirea', 'las geamul deschis iarna cu caloriferul pornit'],
  ], lectie(E, 'apa-energie'), { bine: 'Ce obicei protejează natura?', rau: 'Ce obicei face rău naturii?', visual: '🌍' });
  dubla('ec-energie', E, 'Apa și energia', TOATE, {
    'regenerabilă (nu se termină)': ['energia soarelui', 'energia vântului', 'energia apei care curge', 'energia valurilor', 'căldura din interiorul pământului'],
    'neregenerabilă (se poate termina)': ['cărbunele', 'petrolul', 'gazele naturale', 'benzina', 'motorina'],
  }, lectie(E, 'apa-energie'), { intrebare: (x) => `Ce fel de sursă de energie este ${x}?`, inversa: (g) => (g.startsWith('regen') ? 'Care sursă de energie nu se termină niciodată?' : 'Care sursă de energie se poate termina?'), visual: '⚡' });
  dubla('ec-compost', E, 'Reciclarea', TOATE, {
    'merge la compost ✅': ['coaja de banană', 'cojile de ouă', 'frunzele uscate', 'iarba tăiată', 'cojile de morcovi', 'zațul de cafea', 'resturile de varză', 'pliculețul de ceai din hârtie', 'florile ofilite', 'paiele', 'cotorul de măr', 'cojile de pepene'],
    'nu merge la compost ❌': ['punga de plastic', 'doza de aluminiu', 'bateria', 'borcanul de sticlă', 'jucăria de plastic', 'becul ars', 'sticla de suc', 'folia de aluminiu', 'cutia de vopsea', 'telefonul vechi', 'ambalajul de chipsuri', 'pixul gol'],
  }, lectie(E, 'reciclarea'), { intrebare: (x) => `Punem ${x} la compost?`, inversa: (g) => (g.startsWith('merge') ? 'Ce putem pune la compost?' : 'Ce NU punem niciodată la compost?'), visual: '🪱' });
  dubla('ec-ocrotite', E, 'Natura ocrotită', TOATE, {
    'animal sălbatic ocrotit în România': ['zimbrul', 'râsul', 'capra neagră', 'ursul brun', 'lupul', 'pelicanul', 'acvila de munte', 'vidra', 'castorul', 'sturionul (morunul)'],
    'animal domestic': ['vaca', 'oaia', 'găina', 'porcul', 'calul', 'capra', 'rața', 'iepurele de casă', 'curca', 'gâsca'],
  }, lectie(E, 'natura'), { intrebare: (x) => `Ce fel de animal este ${x}?`, inversa: (g) => (g.startsWith('animal sălbatic') ? 'Care animal este sălbatic și ocrotit de lege în România?' : 'Care animal este domestic?'), visual: '🦬' });
  qa('ec-natura', E, 'Natura ocrotită', TOATE, [
    ['Ce animal mare, ocrotit, trăiește în pădurile din Carpați și seamănă cu un bou sălbatic?', 'zimbrul', 'girafa|cămila|zebra', '🦬'],
    ['Ce floare ocrotită crește pe stâncile munților înalți?', 'floarea de colț', 'trandafirul|lalea|floarea-soarelui', '🌼'],
    ['Ce animal agil, ocrotit, trăiește pe stâncile munților?', 'capra neagră', 'vaca|porcul|oaia', '🐐'],
    ['Ce pasăre mare, cu cioc cu pungă, trăiește în Delta Dunării?', 'pelicanul', 'pinguinul|struțul|papagalul', '🦩'],
    ['Ce este o rezervație naturală?', 'un loc unde plantele și animalele sunt ocrotite de lege', 'o grădină zoologică|un parc de distracții|o fermă', '🏞️'],
    ['Care a fost primul parc național din România?', 'Parcul Național Retezat', 'Parcul Herăstrău|Parcul Cișmigiu|Parcul Central', '⛰️', 'A fost înființat în 1935.'],
    ['Ce facem când ne plimbăm în pădure?', 'mergem pe potecă și nu lăsăm gunoaie', 'aprindem focul oriunde|rupem flori ocrotite|strigăm ca să speriem animalele', '🌲'],
    ['Ce felină sălbatică, cu urechi cu smocuri, trăiește în Carpați?', 'râsul', 'tigrul|leul|ghepardul', '🐈'],
    ['De ce sunt importanți copacii?', 'produc oxigen și sunt casă pentru animale', 'fac zgomot|ne iau aerul|nu au niciun rol', '🌳'],
    ['De ce sunt importante albinele pentru natură?', 'polenizează florile, ca să apară fructe', 'înțeapă oamenii|fac doar zgomot|mănâncă frunze', '🐝'],
    ['Ce este poluarea?', 'murdărirea aerului, apei sau solului', 'curățenia parcului|plantarea de flori|ploaia de vară', '🏭'],
    ['Ce face rău aerului din oraș?', 'fumul de la mașini și fabrici', 'copacii|florile|bicicletele', '💨'],
  ], lectie(E, 'natura'));
  gen('ec-descompunere', E, 'Natura ocrotită', [3, 4], (rng) => {
    const NIVELE = [['coaja de banană', 'cotorul de măr', 'frunza uscată', 'coaja de portocală'], ['ziarul', 'șervețelul de hârtie', 'cutia de carton'], ['sticla de plastic', 'doza de aluminiu', 'punga de plastic'], ['borcanul de sticlă']];
    const i = range(0, 2, rng);
    const corect = pick(rng, NIVELE[i]);
    const gresite = NIVELE.slice(i + 1).flat();
    return ex(E, 'Natura ocrotită', 'Ce se descompune cel mai repede în natură?', corect, sample(rng, gresite, 3), rng, { visual: '⏳', explicatie: 'Resturile de fructe dispar în câteva săptămâni, hârtia în câteva luni, plasticul și metalul în sute de ani, iar sticla în mii de ani.' });
  }, lectie(E, 'natura'));
  qa('ec-extra', E, 'Obiceiuri prietenoase cu natura', TOATE, [
    ['Ce sărbătorim pe 22 aprilie?', 'Ziua Pământului', 'Ziua Copilului|Ziua Mamei|Ziua Unirii', '🌍'],
    ['Ce sărbătorim pe 5 iunie?', 'Ziua Mediului', 'Ziua Copilului|Ziua Educației|Anul Nou', '🌱'],
    ['Ce face un copac pentru aer?', 'îl curăță și produce oxigen', 'îl murdărește|îl încălzește|nimic', '🌳'],
    ['Unde aruncăm gunoiul când suntem în excursie și nu e coș?', 'îl păstrăm într-o pungă până găsim un coș', 'în iarbă|în râu|în pădure, sub o frunză', '🎒'],
    ['Ce este risipa de mâncare?', 'aruncarea mâncării bune la gunoi', 'mâncarea gătită acasă|o gustare sănătoasă|împărțirea mâncării', '🍽️'],
    ['Ce face un panou solar?', 'produce curent din lumina soarelui', 'produce ploaie|încălzește aerul cu fum|răcește pământul', '☀️'],
    ['Ce pune în pericol peștii din râuri?', 'gunoaiele și substanțele aruncate în apă', 'pietrele de pe fund|plantele de apă|ploaia', '🐟'],
    ['De ce nu culegem flori din rezervații?', 'pentru că sunt ocrotite și pot dispărea', 'pentru că sunt urâte|pentru că sunt prea mici|pentru că miros', '🌸'],
    ['Ce putem planta în curtea școlii pentru albine?', 'flori', 'pietre|bucăți de plastic|ciment', '🐝'],
    ['Ce reduce gunoiul de plastic?', 'să folosim sticle și sacoșe refolosibile', 'să cumpărăm multe pungi|să aruncăm plasticul în râu|să ardem plasticul', '♻️'],
    ['Ce înseamnă o pădure tăiată fără să fie replantată?', 'animalele își pierd casa și aerul devine mai murdar', 'mai mult oxigen|mai multe păsări|nimic nu se schimbă', '🪓'],
    ['Ce animal mic ajută la transformarea resturilor în pământ bun?', 'râma', 'țânțarul|musca|păianjenul', '🪱'],
    ['Ce putem face din cutia de ouă?', 'un ghiveci pentru semințe', 'o oală de gătit|o umbrelă|un pahar', '🥚'],
    ['Ce face un om care face voluntariat pentru natură?', 'ajută, fără plată, la curățarea și plantarea locurilor', 'taie copaci|vinde gunoaie|aruncă deșeuri', '🙋'],
    ['Ce consumă mai puțin curent?', 'becul LED', 'becul vechi cu filament|lumina aprinsă degeaba|două becuri aprinse ziua', '💡'],
    ['De ce e bine să mergem cu bicicleta în loc de mașină pe drumuri scurte?', 'nu poluează și facem mișcare', 'e mai poluant|consumă benzină|face fum', '🚲'],
    ['Ce facem cu jucăriile la care nu ne mai jucăm, dar sunt bune?', 'le dăruim altor copii', 'le aruncăm în râu|le ardem|le rupem', '🎁'],
    ['Ce se întâmplă cu punga de plastic aruncată în mare?', 'animalele o pot înghiți și se pot îmbolnăvi', 'se transformă în pește|se topește repede|devine nisip curat', '🐢'],
    ['Ce face o turbină eoliană?', 'produce curent din vânt', 'produce apă|face zăpadă|curăță străzile', '🌬️'],
    ['Ce economisim când închidem frigiderul repede?', 'curent electric', 'apă de ploaie|hârtie|benzină', '🧊'],
    ['Ce este apa potabilă?', 'apa bună de băut', 'apa de mare|apa murdară|apa din bălți', '🚰'],
    ['De unde vine hârtia?', 'din lemnul copacilor', 'din nisip|din petrol|din pietre', '📄'],
    ['De ce reciclăm hârtia?', 'ca să tăiem mai puțini copaci', 'ca să facem mai mult gunoi|ca să poluăm|ca să cumpărăm mai mult', '🌲'],
    ['Din ce se face sticla?', 'din nisip topit', 'din lemn|din hârtie|din plastic', '🫙'],
    ['Ce face o grădină cu legume în curtea școlii?', 'ne învață cum cresc plantele și ce mâncăm sănătos', 'poluează aerul|face gunoi|strică solul', '🥕'],
  ], lectie(E, 'apa-energie'));
  potrivire('pt-ecologie', E, 'Educație ecologică', TOATE, [
    ['containerul galben', 'plastic și metal'], ['containerul albastru', 'hârtie și carton'], ['containerul verde', 'sticlă'], ['compostul', 'resturi vegetale care devin îngrășământ'], ['panoul solar', 'face curent din lumina soarelui'], ['turbina eoliană', 'face curent din vânt'], ['rezervația', 'loc unde natura e ocrotită'], ['poluarea', 'murdărirea mediului'], ['reciclarea', 'deșeuri transformate în lucruri noi'], ['zimbrul', 'animal ocrotit din Carpați'],
  ], lectie(E, 'reciclarea'), { coloane: ['Cuvântul', 'Ce înseamnă'] });

  // =================================================================== 🔐 SIGURANȚĂ ONLINE
  const O = 'online';
  const LITERE = 'abcdefghjkmnpqrstuvwxyz';
  const parolaBuna = (rng) => {
    const cuv = pick(rng, ['Lupul', 'Norul', 'Mărul', 'Zmeul', 'Pisica', 'Racheta', 'Delfinul', 'Castelul', 'Fluturele', 'Dragonul', 'Vulpea', 'Ursulețul', 'Soarele', 'Bradul']).normalize('NFD').replace(/[̀-ͯ]/g, '');
    const cuv2 = pick(rng, ['Verde', 'Zboara', 'Danseaza', 'Albastru', 'Canta', 'Doarme', 'Sare', 'Ride', 'Mic', 'Vesel']);
    return `${cuv}${cuv2}${range(10, 99, rng)}${pick(rng, ['!', '?', '#', '*', '$', '&'])}${LITERE[range(0, LITERE.length - 1, rng)]}`;
  };
  const PAROLE_SLABE = ['123456', 'parola', 'qwerty', '111111', 'abc123', 'numele meu', '000000', 'iloveyou', 'ana2016', 'mama', '12345678', 'fotbal', 'pisica', 'aaaaaa', 'data mea de naștere'];
  gen('on-parola', O, 'Parolele', TOATE, (rng) => ex(O, 'Parolele', 'Care parolă este cea mai sigură?', parolaBuna(rng), sample(rng, PAROLE_SLABE, 3), rng, { visual: '🔐', explicatie: 'O parolă bună e lungă și amestecă litere mari, mici, cifre și semne. Nu conține numele sau data nașterii.' }), lectie(O, 'parolele'));
  qa('on-parole-qa', O, 'Parolele', TOATE, [
    ['Cui spunem parola noastră?', 'doar părinților', 'celui mai bun prieten|tuturor colegilor|oricui o cere pe internet', '🔐'],
    ['De ce nu folosim „123456” ca parolă?', 'pentru că e foarte ușor de ghicit', 'pentru că e prea lungă|pentru că are litere|pentru că e interzisă cifra 6', '🔢'],
    ['Ce facem dacă cineva ne-a aflat parola?', 'o schimbăm împreună cu un părinte', 'o lăsăm așa|îi dăm și alte parole|ștergem tableta', '🔄'],
    ['Ce face un lacăt mic lângă adresa unui site?', 'arată că legătura este protejată', 'arată că site-ul e închis|arată că e un joc|arată că e gratuit', '🔒'],
    ['Ce facem când terminăm de folosit calculatorul școlii?', 'ne deconectăm din cont', 'lăsăm contul deschis|scriem parola pe monitor|o spunem colegilor', '🚪'],
    ['Este bine să scriem parola pe un bilețel lipit de calculator?', 'nu, oricine o poate vedea', 'da, ca s-o vadă toți|da, e mai sigur|da, dacă e colorat', '📝'],
  ], lectie(O, 'parolele'));
  dubla('on-date', O, 'Datele personale', TOATE, {
    'NU spunem unui necunoscut online ❌': ['adresa de acasă', 'parola', 'numărul de telefon', 'numele școlii', 'unde suntem acum', 'când sunt părinții plecați', 'codul de la ușa blocului', 'datele cardului părinților', 'o poză cu casa noastră', 'numele complet'],
    'putem spune, nu e periculos ✅': ['culoarea preferată', 'filmul de desene preferat', 'animalul preferat', 'mâncarea preferată', 'sportul care ne place', 'cartea preferată', 'anotimpul preferat', 'jocul preferat'],
  }, lectie(O, 'datele'), { intrebare: (x) => `Pe internet, unei persoane pe care nu o cunoști: ${x}?`, inversa: (g) => (g.startsWith('NU') ? 'Ce NU spunem niciodată unui necunoscut pe internet?' : 'Ce putem spune liniștiți despre noi într-un joc online?'), visual: '🪪' });
  dubla('on-situatii', O, 'Comportamentul online', TOATE, {
    'corect ✅': ['să ceri voie părinților înainte să descarci un joc', 'să spui unui adult dacă vezi ceva care te sperie', 'să fii politicos în mesaje', 'să faci pauze de la ecran', 'să închizi o fereastră ciudată și să anunți un adult', 'să verifici o știre cu un adult', 'să blochezi pe cineva care te jignește', 'să folosești doar aplicații pentru vârsta ta', 'să ceri voie înainte să postezi poza cuiva', 'să-ți ții camera oprită când nu e nevoie'],
    'greșit ⚠️': ['să te întâlnești cu un prieten de pe internet fără părinți', 'să apeși pe orice link primit', 'să trimiți poze unui necunoscut', 'să râzi de un coleg pe grupul clasei', 'să crezi tot ce citești pe internet', 'să joci pe tabletă până noaptea târziu', 'să descarci jocuri „gratuite” de pe site-uri necunoscute', 'să spui parola unui prieten', 'să postezi adresa de acasă', 'să răspunzi la mesajele unui străin care îți promite cadouri'],
  }, lectie(O, 'comportament'), { intrebare: (x) => `Este corect sau greșit ${x}?`, inversa: (g) => (g.startsWith('corect') ? 'Ce este corect să faci pe internet?' : 'Ce este greșit să faci pe internet?'), visual: '💻' });
  qa('on-qa', O, 'Comportamentul online', TOATE, [
    ['Ce facem dacă cineva ne scrie urât online?', 'nu răspundem, facem o captură și spunem unui adult', 'răspundem la fel de urât|ținem secret|ne ștergem toți prietenii', '💬'],
    ['Ce este hărțuirea online (cyberbullying)?', 'când cineva jignește sau amenință pe altcineva pe internet', 'un joc de echipă|o aplicație de desen|un fel de parolă', '😢'],
    ['Un mesaj spune: „Ai câștigat o tabletă! Apasă aici!”. Ce faci?', 'nu apăs și anunț un adult', 'apăs repede|trimit adresa mea|dau datele cardului', '🎁', 'Astfel de mesaje sunt de obicei capcane (înșelătorii).'],
    ['Cât timp e bine să stea un copil de clasa I–IV la ecran, pentru distracție, pe zi?', 'cel mult o oră-două, cu pauze', 'toată ziua|toată noaptea|cât vrea, fără pauză', '⏰'],
    ['Ce facem înainte să credem o știre ciudată de pe internet?', 'verificăm cu un adult și în alte surse', 'o trimitem imediat tuturor|o credem pe loc|o postăm', '📰'],
    ['Ce este un virus de calculator?', 'un program rău care strică aparatul sau fură date', 'o boală a oamenilor|un joc nou|un mouse stricat', '🦠'],
    ['Ce facem dacă pe ecran apare o fereastră care ne sperie?', 'o închidem și anunțăm un adult', 'apăsăm pe tot ce scrie|o ascundem|trimitem numărul de telefon', '🪟'],
    ['De ce cerem voie înainte să postăm poza unui coleg?', 'pentru că fiecare decide ce poze cu el apar online', 'pentru că pozele se strică|ca să fie mai frumoasă|nu trebuie să cerem', '📸'],
    ['Un „prieten” de pe internet pe care nu l-ai văzut niciodată vrea să vă întâlniți. Ce faci?', 'spun imediat părinților și nu merg', 'merg singur|îi dau adresa mea|merg cu un coleg, fără să spun', '🚫'],
  ], lectie(O, 'comportament'));
  potrivire('pt-online', O, 'Siguranță online', TOATE, [
    ['parola', 'cheia secretă a contului'], ['linkul', 'legătura spre o pagină de internet'], ['virusul', 'program care strică aparatul'], ['spamul', 'mesaje nedorite trimise la mulți'], ['captura de ecran', 'poza a ce se vede pe ecran'], ['antivirusul', 'program care protejează calculatorul'], ['contul', 'locul nostru într-o aplicație'], ['blocarea', 'oprirea mesajelor de la cineva'], ['știrea falsă', 'informație inventată, care pare adevărată'], ['navigatorul (browserul)', 'programul cu care deschidem site-uri'],
  ], lectie(O, 'comportament'), { coloane: ['Cuvântul', 'Ce înseamnă'] });

  // =================================================================== 💡 CULTURĂ GENERALĂ („Știați că?”)
  const C = 'cultura';
  const PLANETE = ['Mercur', 'Venus', 'Pământ', 'Marte', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'];
  const MARIME = ['Jupiter', 'Saturn', 'Uranus', 'Neptun', 'Pământ', 'Venus', 'Marte', 'Mercur'];
  const ORD = ['prima', 'a doua', 'a treia', 'a patra', 'a cincea', 'a șasea', 'a șaptea', 'a opta'];
  gen('cu-planete', C, 'Planetele', TOATE, (rng) => {
    const i = range(0, 7, rng);
    const t = range(0, 3, rng);
    if (t === 0) return ex(C, 'Planetele', `A câta planetă de la Soare este ${PLANETE[i]}?`, ORD[i], ORD, rng, { visual: '🪐', explicatie: `Ordinea: ${PLANETE.join(', ')}.` });
    if (t === 1) return ex(C, 'Planetele', `Care este ${ORD[i]} planetă de la Soare?`, PLANETE[i], PLANETE, rng, { visual: '☀️', explicatie: `Ordinea: ${PLANETE.join(', ')}.` });
    const [a, b] = sample(rng, PLANETE, 2);
    if (t === 2) return ex(C, 'Planetele', `Care planetă este mai aproape de Soare: ${a} sau ${b}?`, PLANETE.indexOf(a) < PLANETE.indexOf(b) ? a : b, [a, b], rng, { visual: '☀️', explicatie: `Ordinea: ${PLANETE.join(', ')}.` });
    return ex(C, 'Planetele', `Care planetă este mai mare: ${a} sau ${b}?`, MARIME.indexOf(a) < MARIME.indexOf(b) ? a : b, [a, b], rng, { visual: '🪐', explicatie: `De la cea mai mare: ${MARIME.join(', ')}.` });
  }, lectie(C, 'spatiul'));
  qa('cu-spatiu', C, 'Planetele', TOATE, [
    ['Câte planete are Sistemul Solar?', '8', '7|9|12', '🪐'],
    ['Care este cea mai mare planetă?', 'Jupiter', 'Pământul|Marte|Mercur', '🪐'],
    ['Ce este Soarele?', 'o stea', 'o planetă|un satelit|o cometă', '☀️'],
    ['Ce este Luna?', 'satelitul natural al Pământului', 'o stea|o planetă|un asteroid', '🌙'],
    ['Ce planetă este numită „planeta roșie”?', 'Marte', 'Venus|Jupiter|Neptun', '🔴'],
    ['Ce planetă are inele mari, ușor de văzut?', 'Saturn', 'Mercur|Pământ|Marte', '🪐'],
    ['Cine a fost primul cosmonaut român (1981)?', 'Dumitru Prunariu', 'Aurel Vlaicu|Traian Vuia|Henri Coandă', '👨‍🚀'],
    ['Cine a fost primul om care a pășit pe Lună (1969)?', 'Neil Armstrong', 'Iuri Gagarin|Dumitru Prunariu|Cristofor Columb', '🌕'],
    ['În cât timp face Pământul o rotație în jurul Soarelui?', 'un an', 'o zi|o lună|o săptămână', '🌍'],
    ['În cât timp se învârte Pământul o dată în jurul lui însuși?', 'o zi (24 de ore)', 'un an|o oră|o lună', '🌍'],
  ], lectie(C, 'spatiul'));
  const INVENTATORI = [['Aurel Vlaicu', 'a construit unul dintre primele avioane românești'], ['Traian Vuia', 'a zburat cu un aparat care a decolat singur (1906)'], ['Henri Coandă', 'a construit primul avion cu reacție'], ['Petrache Poenaru', 'a inventat stiloul'], ['Nicolae Paulescu', 'a descoperit insulina'], ['Hermann Oberth', 'este unul dintre părinții rachetelor spațiale'], ['Ana Aslan', 'a creat un medicament împotriva îmbătrânirii'], ['Victor Babeș', 'a studiat microbii și bolile'], ['Nadia Comăneci', 'a obținut prima notă 10 la gimnastică, la Olimpiadă'], ['Dumitru Prunariu', 'a zburat în spațiu']];
  gen('cu-romani', C, 'Români celebri', TOATE, (rng) => {
    const [n, f] = pick(rng, INVENTATORI);
    if (rng() < 0.5) return ex(C, 'Români celebri', `Ce a făcut ${n}?`, f, INVENTATORI.map((x) => x[1]), rng, { visual: '🇷🇴' });
    return ex(C, 'Români celebri', `Care român celebru ${f}?`, n, INVENTATORI.map((x) => x[0]), rng, { visual: '🇷🇴' });
  }, lectie(C, 'romani'));
  potrivire('pt-cultura', C, 'Români celebri', TOATE, INVENTATORI.map(([n, f]) => [n, f]), lectie(C, 'romani'), { coloane: ['Cine', 'Ce a făcut'] });
  const PICIOARE = [['păianjenul', 8, '🕷️'], ['furnica', 6, '🐜'], ['albina', 6, '🐝'], ['fluturele', 6, '🦋'], ['buburuza', 6, '🐞'], ['gândacul', 6, '🪲'], ['câinele', 4, '🐕'], ['pisica', 4, '🐈'], ['calul', 4, '🐎'], ['vaca', 4, '🐄'], ['găina', 2, '🐔'], ['rața', 2, '🦆'], ['struțul', 2, '🐦'], ['broasca', 4, '🐸'], ['crocodilul', 4, '🐊'], ['racul', 10, '🦞'], ['cangurul', 2, '🦘'], ['ursul', 4, '🐻'], ['vulturul', 2, '🦅'], ['țânțarul', 6, '🦟'], ['scorpionul', 8, '🦂'], ['pinguinul', 2, '🐧'], ['elefantul', 4, '🐘'], ['lăcusta', 6, '🦗']];
  gen('cu-picioare', C, 'Lumea animalelor', TOATE, (rng) => {
    const [a, n, e] = pick(rng, PICIOARE);
    return ex(C, 'Lumea animalelor', `Câte picioare are ${a}?`, String(n), ['2', '4', '6', '8', '10'], rng, { visual: e, explicatie: n === 6 ? 'Insectele au 6 picioare.' : n === 8 ? 'Păianjenii și scorpionii au 8 picioare.' : undefined });
  }, lectie(C, 'animale'));
  qa('cu-recorduri', C, 'Lumea animalelor', TOATE, [
    ['Care este cel mai mare animal de pe Pământ?', 'balena albastră', 'elefantul|girafa|rechinul alb', '🐋'],
    ['Care este cel mai rapid animal pe uscat?', 'ghepardul', 'calul|leul|iepurele', '🐆'],
    ['Care este cel mai înalt animal?', 'girafa', 'elefantul|struțul|ursul', '🦒'],
    ['Care este cea mai mare pasăre?', 'struțul', 'vulturul|pinguinul|lebăda', '🐦'],
    ['Ce animal poate dormi stând în picioare?', 'calul', 'pisica|peștele|șarpele', '🐎'],
    ['Ce animal își schimbă culoarea ca să se ascundă?', 'cameleonul', 'vaca|câinele|găina', '🦎'],
    ['Ce animal are o trompă lungă?', 'elefantul', 'girafa|zebra|ursul', '🐘'],
    ['Ce mamifer poate zbura?', 'liliacul', 'veverița|pisica|iepurele', '🦇'],
    ['Câte inimi are o caracatiță?', '3', '1|2|8', '🐙'],
    ['Ce animal doarme toată iarna (hibernează)?', 'ursul', 'vaca|calul|găina', '🐻'],
    ['Ce face albina din nectarul florilor?', 'miere', 'lapte|ceară de lumânare colorată|zahăr cubic', '🍯'],
    ['Ce animal este numit „corabia deșertului”?', 'cămila', 'calul|elefantul|leul', '🐫'],
  ], lectie(C, 'animale'));
  const PUI = [['vaca', 'vițelul', 'vacii'], ['oaia', 'mielul', 'oii'], ['calul', 'mânzul', 'calului'], ['capra', 'iedul', 'caprei'], ['câinele', 'cățelul', 'câinelui'], ['pisica', 'pisoiul', 'pisicii'], ['porcul', 'purcelul', 'porcului'], ['gâsca', 'bobocul de gâscă', 'gâștei'], ['broasca', 'mormolocul', 'broaștei'], ['ursul', 'ursulețul', 'ursului'], ['găina', 'puișorul', 'găinii']];
  gen('cu-pui', C, 'Lumea animalelor', TOATE, (rng) => {
    const [a, p] = pick(rng, PUI);
    if (rng() < 0.5) return ex(C, 'Lumea animalelor', `Cum se numește puiul ${PUI.find((x) => x[0] === a)[2]}?`, p, PUI.map((x) => x[1]), rng, { visual: '🐣' });
    return ex(C, 'Lumea animalelor', `Al cui pui este ${p.replace(' de gâscă', '')}?`, a, PUI.map((x) => x[0]), rng, { visual: '🐣' });
  }, lectie(C, 'animale'));
  dubla('cu-habitat', C, 'Lumea animalelor', TOATE, {
    'în deșert': ['cămila', 'scorpionul', 'șopârla de deșert', 'vulpea de deșert (fenecul)'],
    'pe gheața de la Polul Nord și Polul Sud': ['ursul polar', 'pinguinul'],
    'în ocean': ['balena', 'delfinul', 'rechinul', 'caracatița', 'steaua de mare', 'calul de mare'],
    'în savană': ['leul', 'girafa', 'zebra', 'elefantul african', 'rinocerul'],
    'în pădurile noastre': ['ursul brun', 'vulpea', 'cerbul', 'veverița', 'mistrețul', 'bufnița'],
  }, lectie(C, 'animale'), { intrebare: (x) => `Unde trăiește ${x}?`, inversa: (g) => `Ce animal trăiește ${g}?`, visual: '🗺️' });
  const CAPITALE = [['Franța', 'Paris'], ['Germania', 'Berlin'], ['Italia', 'Roma'], ['Spania', 'Madrid'], ['Portugalia', 'Lisabona'], ['Marea Britanie', 'Londra'], ['Irlanda', 'Dublin'], ['Belgia', 'Bruxelles'], ['Țările de Jos (Olanda)', 'Amsterdam'], ['Austria', 'Viena'], ['Elveția', 'Berna'], ['Polonia', 'Varșovia'], ['Cehia', 'Praga'], ['Slovacia', 'Bratislava'], ['Ungaria', 'Budapesta'], ['Bulgaria', 'Sofia'], ['Serbia', 'Belgrad'], ['Croația', 'Zagreb'], ['Grecia', 'Atena'], ['Republica Moldova', 'Chișinău'], ['Ucraina', 'Kiev'], ['Norvegia', 'Oslo'], ['Suedia', 'Stockholm'], ['Finlanda', 'Helsinki'], ['Danemarca', 'Copenhaga'], ['România', 'București'], ['Slovenia', 'Ljubljana'], ['Lituania', 'Vilnius'], ['Letonia', 'Riga'], ['Estonia', 'Tallinn'], ['Islanda', 'Reykjavik']];
  gen('cu-capitale', C, 'Țări și capitale', [3, 4], (rng) => {
    const [t, c] = pick(rng, CAPITALE);
    if (rng() < 0.6) return ex(C, 'Țări și capitale', `Care este capitala țării ${t}?`, c, CAPITALE.map((x) => x[1]), rng, { visual: '🏙️' });
    return ex(C, 'Țări și capitale', `Al cărei țări este capitala ${c}?`, t, CAPITALE.map((x) => x[0]), rng, { visual: '🗺️' });
  }, lectie(C, 'lumea'));
  const INSTRUMENTE_MASURA = [['termometrul', 'temperatura'], ['ceasul', 'timpul'], ['cântarul', 'greutatea (masa)'], ['rigla', 'lungimea'], ['busola', 'direcția (punctele cardinale)'], ['cana gradată', 'cantitatea de lichid'], ['vitezometrul', 'viteza mașinii'], ['pluviometrul', 'cantitatea de ploaie']];
  gen('cu-masura', C, 'Lumea din jur', TOATE, (rng) => {
    const [i, m] = pick(rng, INSTRUMENTE_MASURA);
    if (rng() < 0.5) return ex(C, 'Lumea din jur', `Ce măsurăm cu ${i}?`, m, INSTRUMENTE_MASURA.map((x) => x[1]), rng, { visual: '📏' });
    return ex(C, 'Lumea din jur', `Cu ce măsurăm ${m}?`, i, INSTRUMENTE_MASURA.map((x) => x[0]), rng, { visual: '📏' });
  }, lectie(C, 'lumea'));
  qa('cu-lumea', C, 'Lumea din jur', TOATE, [
    ['Câte continente are Pământul?', '7', '5|6|10', '🌍'],
    ['Care este cel mai mare ocean?', 'Oceanul Pacific', 'Oceanul Atlantic|Oceanul Indian|Oceanul Arctic', '🌊'],
    ['Care este cel mai înalt munte din lume?', 'Everest', 'Moldoveanu|Omu|Mont Blanc', '🏔️'],
    ['Care este cel mai înalt vârf din România?', 'Moldoveanu', 'Everest|Omu|Ceahlău', '⛰️', 'Are 2.544 de metri.'],
    ['Ce fluviu se varsă în Marea Neagră, prin Delta Dunării?', 'Dunărea', 'Nilul|Sena|Tamisa', '🌊'],
    ['Câte oase are corpul unui om adult?', '206', '50|100|1.000', '🦴'],
    ['Care este cel mai mare organ al corpului?', 'pielea', 'inima|ochiul|stomacul', '🧍'],
    ['Câți dinți de lapte are un copil?', '20', '10|32|50', '🦷'],
    ['Ce organ pompează sângele în corp?', 'inima', 'plămânii|stomacul|creierul', '❤️'],
    ['Cu ce respirăm?', 'cu plămânii', 'cu stomacul|cu inima|cu ficatul', '🫁'],
    ['La ce temperatură îngheață apa?', '0 grade Celsius', '100 de grade|10 grade|50 de grade', '🧊'],
    ['La ce temperatură fierbe apa?', '100 de grade Celsius', '0 grade|20 de grade|50 de grade', '♨️'],
    ['Câte culori are curcubeul?', '7 culori', '3 culori|2 culori|10 culori', '🌈'],
    ['Care este cel mai mare deșert fierbinte?', 'Sahara', 'Delta Dunării|Bărăganul|Antarctica', '🏜️'],
    ['Câte zile are un an obișnuit?', '365', '300|100|400', '📅'],
    ['Câte ore are o zi?', '24', '12|60|100', '🕛'],
    ['Câte minute are o oră?', '60', '100|30|24', '⏱️'],
    ['Ce animal este pe stema României?', 'acvila', 'ursul|lupul|leul', '🦅'],
    ['Ce culori are steagul României?', 'albastru, galben, roșu', 'roșu, alb, verde|alb, albastru|negru, roșu, galben', '🇷🇴'],
    ['Ce sărbătorim pe 1 Decembrie?', 'Ziua Națională a României', 'Ziua Copilului|Ziua Pământului|Anul Nou', '🇷🇴'],
    ['Ce sărbătorim pe 1 Iunie?', 'Ziua Copilului', 'Ziua Națională|Crăciunul|Ziua Mamei', '🎈'],
    ['Cine a scris „Amintiri din copilărie”?', 'Ion Creangă', 'Mihai Eminescu|George Enescu|Aurel Vlaicu', '📖'],
    ['Cine este numit „poetul național” al României?', 'Mihai Eminescu', 'Ion Creangă|George Coșbuc|Lucian Blaga', '✍️'],
    ['Ce limbă vorbim în România?', 'limba română', 'limba latină|limba engleză|limba italiană', '🗣️'],
    ['Ce mare scaldă țărmul României?', 'Marea Neagră', 'Marea Roșie|Marea Mediterană|Marea Nordului', '🌊'],
    ['Care este cel mai mare animal care trăiește în Carpați?', 'ursul brun', 'vulpea|iepurele|veverița', '🐻'],
  ], lectie(C, 'lumea'));
  // =================================================================== ♟️ ȘAH PENTRU ÎNCEPĂTORI
  const SA = 'sah';
  const COL = 'abcdefgh';
  const camp = (f, r) => COL[f] + (r + 1);
  const PIESE = {
    turnul: { simbol: '♖', dir: [[1, 0], [-1, 0], [0, 1], [0, -1]], lung: true, cum: 'Turnul merge în linie dreaptă, oricâte câmpuri libere.' },
    nebunul: { simbol: '♗', dir: [[1, 1], [1, -1], [-1, 1], [-1, -1]], lung: true, cum: 'Nebunul merge pe diagonală, oricâte câmpuri libere.' },
    dama: { simbol: '♕', dir: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], lung: true, cum: 'Dama merge drept și pe diagonală, oricâte câmpuri.' },
    regele: { simbol: '♔', dir: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], lung: false, cum: 'Regele merge un singur câmp, în orice direcție.' },
    calul: { simbol: '♘', dir: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], lung: false, cum: 'Calul sare în formă de L: 2 câmpuri într-o direcție și 1 în lateral.' },
  };
  const pe = (f, r) => f >= 0 && f < 8 && r >= 0 && r < 8;
  function mutari(piesa, f, r) {
    if (piesa === 'pionul') return r >= 1 && r <= 6 ? (r === 1 ? [[f, 2], [f, 3]] : [[f, r + 1]]) : [];
    const p = PIESE[piesa];
    const rez = [];
    for (const [df, dr] of p.dir) {
      let x = f + df;
      let y = r + dr;
      while (pe(x, y)) {
        rez.push([x, y]);
        if (!p.lung) break;
        x += df;
        y += dr;
      }
    }
    return rez;
  }
  const NUME_PIESE = [...Object.keys(PIESE), 'pionul'];
  const simbol = (p) => (p === 'pionul' ? '♙' : PIESE[p].simbol);
  const cumMerge = (p) => (p === 'pionul' ? 'Pionul alb merge înainte un câmp; de pe rândul 2 poate merge și 2 câmpuri.' : PIESE[p].cum);
  gen('sa-culoare', SA, 'Tabla de șah', TOATE, (rng) => {
    const f = range(0, 7, rng);
    const r = range(0, 7, rng);
    const inchis = (f + r) % 2 === 0;
    return ex(SA, 'Tabla de șah', `Ce culoare are câmpul ${camp(f, r)}?`, inchis ? 'închisă (neagră)' : 'deschisă (albă)', ['închisă (neagră)', 'deschisă (albă)'], rng, { visual: '🏁', explicatie: 'a1 este închis; culorile se schimbă la fiecare pas. „Alb la dreapta”: h1 e deschis.' });
  }, lectie(SA, 'tabla'));
  gen('sa-coordonate', SA, 'Tabla de șah', TOATE, (rng) => {
    const f = range(0, 7, rng);
    const r = range(0, 7, rng);
    if (rng() < 0.5) return ex(SA, 'Tabla de șah', `Pe ce coloană se află câmpul ${camp(f, r)}?`, `coloana ${COL[f]}`, [...COL].map((c) => `coloana ${c}`), rng, { visual: '🔤' });
    return ex(SA, 'Tabla de șah', `Pe ce rând se află câmpul ${camp(f, r)}?`, `rândul ${r + 1}`, [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `rândul ${n}`), rng, { visual: '🔢' });
  }, lectie(SA, 'tabla'));
  for (const piesa of NUME_PIESE) {
    gen(`sa-muta-${piesa.slice(0, 4)}`, SA, 'Cum se mută piesele', TOATE, (rng) => {
      let f;
      let r;
      let legal;
      do {
        f = range(0, 7, rng);
        r = range(0, 7, rng);
        legal = mutari(piesa, f, r);
      } while (!legal.length);
      const chei = new Set(legal.map(([x, y]) => camp(x, y)));
      const ilegale = [];
      for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) if ((x !== f || y !== r) && !chei.has(camp(x, y))) ilegale.push([x, y, Math.max(Math.abs(x - f), Math.abs(y - r))]);
      ilegale.sort((a, b) => a[2] - b[2]);
      const aproape = ilegale.slice(0, 12).map(([x, y]) => camp(x, y));
      const [cx, cy] = pick(rng, legal);
      const cine = piesa === 'pionul' ? 'pionul alb' : piesa;
      return ex(SA, 'Cum se mută piesele', `Pe tabla goală, ${cine} de pe ${camp(f, r)} poate muta pe câmpul:`, camp(cx, cy), sample(rng, aproape, 3), rng, { visual: simbol(piesa), explicatie: cumMerge(piesa) });
    }, lectie(SA, ['turnul', 'nebunul', 'pionul'].includes(piesa) ? 'mutari-1' : 'mutari-2'));
  }
  gen('sa-cate-mutari', SA, 'Cum se mută piesele', [2, 3, 4], (rng) => {
    const piesa = pick(rng, Object.keys(PIESE));
    const f = range(0, 7, rng);
    const r = range(0, 7, rng);
    const n = mutari(piesa, f, r).length;
    return ex(SA, 'Cum se mută piesele', `Pe tabla goală, pe câte câmpuri poate muta ${piesa} de pe ${camp(f, r)}?`, n, [n - 2, n - 1, n + 1, n + 2, n + 3].filter((x) => x > 0), rng, { visual: PIESE[piesa].simbol, explicatie: PIESE[piesa].cum });
  }, lectie(SA, 'mutari-2'));
  const START = [['regele', 'e'], ['dama', 'd'], ['turnul', 'a'], ['turnul', 'h'], ['calul', 'b'], ['calul', 'g'], ['nebunul', 'c'], ['nebunul', 'f']];
  gen('sa-start', SA, 'Piesele de șah', TOATE, (rng) => {
    const alb = rng() < 0.5;
    const rand = alb ? 1 : 8;
    const [piesa, c] = pick(rng, START);
    if (rng() < 0.5) {
      const corecte = START.filter(([p]) => p === piesa).map(([, x]) => x + rand);
      return ex(SA, 'Piesele de șah', `Pe ce câmp stă la începutul partidei ${piesa} ${alb ? 'alb' : 'negru'}?`, c + rand, [...COL].map((x) => x + rand).filter((x) => !corecte.includes(x)).concat([c + (alb ? 8 : 1)]), rng, { visual: simbol(piesa), explicatie: 'Piesele albe stau pe rândul 1, cele negre pe rândul 8. Dama stă pe câmpul de culoarea ei.' });
    }
    return ex(SA, 'Piesele de șah', `Ce piesă ${alb ? 'albă' : 'neagră'} stă la începutul partidei pe câmpul ${c + rand}?`, piesa, ['regele', 'dama', 'turnul', 'calul', 'nebunul', 'pionul'], rng, { visual: '♟️' });
  }, lectie(SA, 'piesele'));
  const VALORI = { pionul: 1, calul: 3, nebunul: 3, turnul: 5, dama: 9 };
  gen('sa-valori', SA, 'Piesele de șah', TOATE, (rng, grade) => {
    const piese = Object.keys(VALORI);
    if (grade <= 2 || rng() < 0.4) {
      const p = pick(rng, piese);
      return ex(SA, 'Piesele de șah', `Câți pioni valorează ${p}?`, VALORI[p], [1, 3, 5, 9, 2], rng, { visual: simbol(p), explicatie: 'Pion 1, cal 3, nebun 3, turn 5, damă 9.' });
    }
    const a = pick(rng, piese);
    const b = pick(rng, piese.filter((x) => x !== a));
    const k = range(1, grade === 3 ? 2 : 3, rng);
    const v = VALORI[a] + k * VALORI[b];
    return ex(SA, 'Piesele de șah', `Cât valorează împreună ${a} și ${k === 1 ? '' : `${k} × `}${b} (în pioni)?`, v, [v - 1, v + 1, v + 2, v - 2, v + 3].filter((x) => x > 0), rng, { visual: '♟️', explicatie: `${VALORI[a]} + ${k} × ${VALORI[b]} = ${v}. Pion 1, cal 3, nebun 3, turn 5, damă 9.` });
  }, lectie(SA, 'speciale'));
  qa('sa-reguli', SA, 'Regulile șahului', TOATE, [
    ['Ce înseamnă „șah”?', 'regele este atacat', 'partida s-a terminat|e remiză|ai câștigat', '⚠️'],
    ['Ce înseamnă „șah mat”?', 'regele e atacat și nu mai poate scăpa', 'regele e în colț|e egalitate|ai pierdut un pion', '🏆'],
    ['Cum se numește egalitatea în șah?', 'remiză', 'mat|rocadă|pat de pion', '🤝'],
    ['Ce este patul?', 'nu ești în șah, dar nu mai ai nicio mutare', 'șah mat cu dama|o mutare a calului|o piesă nouă', '🤝'],
    ['Cum se termină o partidă cu pat?', 'remiză', 'câștigă albul|câștigă negrul|se reia de la început', '🤝'],
    ['Ce piese participă la rocadă?', 'regele și un turn', 'calul și nebunul|dama și un pion|doi pioni', '🏰'],
    ['În ce piesă se transformă de obicei pionul ajuns pe ultimul rând?', 'în damă', 'în rege|în alt pion|în nimic', '♕'],
    ['În ce piesă NU se poate transforma pionul?', 'în rege', 'în damă|în cal|în turn', '♙'],
    ['Pionul se poate mișca înapoi?', 'nu, niciodată', 'da, oricând|doar la final|doar cu un câmp', '♙'],
    ['Pe ce culoare stă dama albă la începutul partidei?', 'pe câmp alb (d1)', 'pe câmp negru (e1)|pe a1|pe h8', '♕', 'Regula: dama stă pe culoarea ei.'],
    ['Ce faci dacă ai atins o piesă a ta (regula „piesă atinsă”)?', 'trebuie să muți piesa atinsă, dacă se poate', 'poți muta alta oricând|pierzi partida|o scoți din joc', '✋'],
    ['Ce piesă își schimbă culoarea câmpului la fiecare mutare?', 'calul', 'nebunul|turnul|regele', '♘'],
    ['Câți cai are fiecare jucător la început?', '2', '1|4|8', '♘'],
    ['Câte dame are fiecare jucător la început?', '1', '2|4|0', '♕'],
    ['Câte piese sunt în total pe tablă la începutul partidei?', '32', '16|64|24', '♟️'],
    ['Pe ce rând stau pionii albi la început?', 'pe rândul 2', 'pe rândul 1|pe rândul 7|pe rândul 4', '♙'],
    ['Pe ce rând stau pionii negri la început?', 'pe rândul 7', 'pe rândul 8|pe rândul 2|pe rândul 5', '♟️'],
    ['Cu ce se măsoară timpul fiecărui jucător la concursuri?', 'cu ceasul de șah', 'cu clepsidra de nisip|cu termometrul|cu rigla', '⏱️'],
    ['Ce faci la începutul și la sfârșitul partidei?', 'dai mâna cu adversarul', 'pleci fără să saluți|ascunzi piesele|râzi de adversar', '🤝'],
    ['Ce literă folosim pentru rege când notăm mutările în română?', 'R', 'D|T|C', '♔'],
    ['Ce literă folosim pentru cal când notăm mutările în română?', 'C', 'R|N|T', '♘'],
    ['Ce literă folosim pentru turn când notăm mutările în română?', 'T', 'R|D|N', '♖'],
  ], lectie(SA, 'reguli'));
  potrivire('pt-sah', SA, 'Piesele de șah', TOATE, [
    ['♔ regele', 'un câmp, în orice direcție'], ['♕ dama', 'drept și pe diagonală, oricât'], ['♖ turnul', 'în linie dreaptă, oricât'], ['♗ nebunul', 'pe diagonală, oricât'], ['♘ calul', 'în formă de L, sărind'], ['♙ pionul', 'înainte, câte un câmp'],
  ], lectie(SA, 'mutari-2'), { coloane: ['Piesa', 'Cum se mută'] });

  // =================================================================== 🎭 TRADIȚII ȘI OBICEIURI ROMÂNEȘTI
  const T = 'traditii';
  const DATE = [
    ['Mica Unire (Hora Unirii)', '24 ianuarie'], ['Boboteaza', '6 ianuarie'], ['Sfântul Ion', '7 ianuarie'], ['Dragobetele', '24 februarie'], ['Mărțișorul', '1 martie'], ['Mucenicii', '9 martie'],
    ['Ziua Copilului', '1 iunie'], ['Sânzienele și Ziua Iei', '24 iunie'], ['Sfântul Andrei', '30 noiembrie'], ['Ziua Națională a României', '1 decembrie'], ['Moș Nicolae', '6 decembrie'], ['Crăciunul', '25 decembrie'], ['Anul Nou', '1 ianuarie'], ['Ziua Limbii Române', '31 august'],
  ];
  gen('tr-date', T, 'Sărbătorile anului', TOATE, (rng) => {
    const [n, d] = pick(rng, DATE);
    if (rng() < 0.5) return ex(T, 'Sărbătorile anului', `Când sărbătorim ${n}?`, d, DATE.map((x) => x[1]), rng, { visual: '📅' });
    return ex(T, 'Sărbătorile anului', `Ce sărbătorim pe ${d}?`, n, DATE.map((x) => x[0]), rng, { visual: '📅' });
  }, [...lectie(T, 'iarna'), ...lectie(T, 'primavara-vara')]);
  const OBICEIURI = {
    'Crăciun': ['colindele', 'bradul împodobit', 'Steaua purtată de colindători', 'sarmalele și cozonacul', 'vizita lui Moș Crăciun'],
    'Anul Nou': ['Plugușorul', 'Sorcova', 'Capra și Ursul', 'măștile populare', 'urarea „La mulți ani!”'],
    'Paște': ['ouăle roșii', 'ciocnitul ouălor', 'pasca', 'drobul de miel', 'salutul „Hristos a înviat!”'],
    'Mărțișor': ['șnurul alb-roșu', 'mărțișorul purtat în piept', 'ghioceii dăruiți', 'Baba Dochia și zilele babelor'],
    'Moș Nicolae': ['ghetuțele curate la fereastră', 'dulciurile primite în ghete', 'nuielușa pentru cei neascultători'],
    'Bobotează': ['sfințirea apei', 'crucea aruncată în apă', 'agheasma'],
    'Sânziene': ['coronițele de flori galbene', 'florile de sânziene', 'ziua iei'],
    'Florii': ['ramurile de salcie', 'mâțișoarele sfințite'],
    'Sfântul Andrei': ['usturoiul pus la ferestre', 'grâul pus la încolțit'],
  };
  dubla('tr-obiceiuri', T, 'Sărbătorile anului', TOATE, OBICEIURI, [...lectie(T, 'iarna'), ...lectie(T, 'primavara-vara')], { intrebare: (x) => `De ce sărbătoare ține obiceiul: ${x}?`, inversa: (g) => `Ce obicei ține de ${g}?`, visual: '🎉' });
  const ANOTIMP = {
    iarna: ['Crăciunul', 'Anul Nou', 'Boboteaza', 'Moș Nicolae', 'Ziua Națională (1 Decembrie)', 'Mica Unire (24 ianuarie)', 'Sfântul Ion'],
    primăvara: ['Mărțișorul', 'Mucenicii', 'Floriile', 'Paștele', 'Ziua Femeii (8 martie)'],
    vara: ['Sânzienele', 'Ziua Iei', 'Ziua Copilului', 'Ziua Limbii Române'],
    toamna: ['culesul viilor', 'Ziua Recoltei', 'Sfântul Andrei', 'Sfântul Dumitru', 'culesul porumbului'],
  };
  dubla('tr-anotimp', T, 'Sărbătorile anului', TOATE, ANOTIMP, [...lectie(T, 'iarna'), ...lectie(T, 'primavara-vara')], { intrebare: (x) => `În ce anotimp are loc: ${x}?`, eticheta: (g) => g, inversa: (g) => `Ce sărbătoare sau obicei are loc ${g}?`, visual: '🗓️' });
  const PORT = {
    'pe cap': ['căciula de blană', 'clopul', 'basmaua (năframa)', 'pălăria de paie', 'cununa de flori'],
    'pe corp': ['ia', 'cămașa bărbătească', 'cojocul', 'pieptarul', 'catrința (fota)', 'brâul', 'traista (pe umăr)'],
    'în picioare': ['opincile', 'cizmele', 'obielele', 'ciorapii de lână'],
  };
  dubla('tr-port', T, 'Portul popular', TOATE, PORT, lectie(T, 'port'), { intrebare: (x) => `Unde se poartă: ${x}?`, inversa: (g) => `Ce piesă din portul popular se poartă ${g}?`, visual: '👚' });
  const MATERIAL = {
    'lut (argilă)': ['oalele', 'ulcioarele', 'farfuriile de Horezu', 'cănile pictate'],
    'lemn': ['porțile maramureșene', 'lingurile sculptate', 'bisericile de lemn', 'fluierele', 'troițele'],
    'lână': ['covoarele', 'cergile', 'ciorapii groși', 'catrințele'],
    'nuiele (răchită)': ['coșurile împletite', 'gardurile de nuiele', 'coșarcele'],
    'piele': ['opincile', 'cojoacele', 'pieptarele', 'curelele'],
  };
  dubla('tr-material', T, 'Meșteșuguri', TOATE, MATERIAL, lectie(T, 'mestesuguri'), { intrebare: (x) => `Din ce material se fac ${x}?`, inversa: (g) => `Ce se face din ${g}?`, visual: '🛠️' });
  const REGIUNI = {
    Maramureș: ['porțile de lemn sculptate', 'Cimitirul Vesel de la Săpânța', 'bisericile de lemn cu turle înalte', 'clopul purtat de bărbați', 'Mocănița de pe Valea Vaserului'],
    Bucovina: ['mănăstirea Voroneț', 'ouăle încondeiate', 'mănăstirile pictate pe dinafară', 'mănăstirea Sucevița'],
    Dobrogea: ['Delta Dunării', 'litoralul Mării Negre', 'cetatea Histria', 'Constanța'],
    Oltenia: ['ceramica de Horezu', 'covoarele oltenești', 'Târgu Jiu și operele lui Brâncuși', 'Craiova'],
    Transilvania: ['Castelul Bran', 'bisericile fortificate săsești', 'Sibiu', 'Cluj-Napoca'],
    Muntenia: ['București', 'Palatul Parlamentului', 'Ploiești', 'Snagov'],
    Moldova: ['Iași și Palatul Culturii', 'casa lui Ion Creangă de la Humulești', 'Cetatea Neamțului', 'Piatra Neamț'],
    Banat: ['Timișoara', 'Cheile Nerei', 'Reșița'],
    Crișana: ['Oradea', 'Peștera Urșilor', 'băile Felix'],
  };
  dubla('tr-regiuni', T, 'Regiunile țării', [2, 3, 4], REGIUNI, lectie(T, 'regiuni'), { intrebare: (x) => `În ce regiune se află: ${x}?`, inversa: (g) => `Ce găsim în ${g}?`, visual: '🗺️' });
  qa('tr-regiuni-mici', T, 'Regiunile țării', [1], [
    ['Unde sunt porțile de lemn sculptate?', 'în Maramureș', 'la mare|în Delta Dunării|în București', '🚪'],
    ['Unde este Delta Dunării?', 'în Dobrogea', 'în Maramureș|în Banat|în Bucovina', '🦢'],
    ['Unde sunt mănăstirile pictate pe dinafară?', 'în Bucovina', 'în Dobrogea|în Oltenia|în Banat', '⛪'],
    ['Unde se face ceramica de Horezu?', 'în Oltenia', 'în Maramureș|în Dobrogea|în Moldova', '🏺'],
    ['Unde este Cimitirul Vesel?', 'la Săpânța, în Maramureș', 'la Constanța|la Iași|la Timișoara', '✝️'],
    ['Unde este Castelul Bran?', 'în Transilvania', 'în Dobrogea|în Oltenia|la mare', '🏰'],
    ['Unde este Palatul Culturii?', 'la Iași, în Moldova', 'la Oradea|la Craiova|la Constanța', '🏛️'],
    ['Unde este casa lui Ion Creangă?', 'la Humulești, în Moldova', 'la Săpânța|la Timișoara|la Constanța', '🏡'],
  ], lectie(T, 'regiuni'));
  const INSTRUMENTE = {
    'de suflat': ['naiul', 'fluierul', 'buciumul', 'cimpoiul', 'taragotul', 'ocarina', 'trompeta'],
    'cu coarde': ['vioara', 'cobza', 'contrabasul', 'chitara'],
    'de percuție (lovite)': ['toba', 'tobele mari', 'toaca', 'clopoțeii'],
  };
  dubla('tr-instrumente', T, 'Cântece și dansuri', TOATE, INSTRUMENTE, lectie(T, 'muzica-dansuri'), { intrebare: (x) => `Ce fel de instrument este ${x}?`, inversa: (g) => `Care este un instrument ${g}?`, visual: '🎶' });
  const MANCARE = {
    'de Crăciun': ['sarmalele', 'cozonacul', 'piftia', 'cârnații de casă', 'tobă'],
    'de Paște': ['ouăle roșii', 'pasca', 'drobul de miel', 'friptura de miel'],
    'pe 9 martie': ['mucenicii'],
    'în fiecare zi, la țară': ['mămăliga', 'ciorba', 'brânza de oaie', 'plăcinta', 'iahnia de fasole'],
  };
  dubla('tr-mancare', T, 'Bucătăria tradițională', TOATE, MANCARE, lectie(T, 'bucatarie'), { intrebare: (x) => `Când se mănâncă mai ales ${x}?`, inversa: (g) => `Ce se pregătește ${g}?`, visual: '🍲' });
  qa('tr-qa', T, 'Tradiții', TOATE, [
    ['Ce dans popular se joacă în cerc, ținându-ne de mână?', 'hora', 'valsul|tangoul|baletul', '💃'],
    ['Ce dans popular este foarte rapid?', 'sârba', 'valsul|doina|colinda', '💃'],
    ['Ce dans ritual se joacă de Rusalii?', 'călușul', 'valsul|hora miresei|tangoul', '🔔'],
    ['Cine este cunoscut în toată lumea pentru cântecele la nai?', 'Gheorghe Zamfir', 'Ion Creangă|Nadia Comăneci|Aurel Vlaicu', '🎶'],
    ['Ce instrument se cântă lovind coardele cu două ciocănele?', 'țambalul', 'naiul|vioara|fluierul', '🎶'],
    ['Ce este doina?', 'un cântec popular de dor și jale', 'o mâncare|un dans rapid|o haină', '🎵'],
    ['Ce este Plugușorul?', 'o urare de Anul Nou, cu clopoței și bici', 'un cântec de leagăn|un dans de vară|o prăjitură', '🔔'],
    ['Ce sunt mărțișoarele?', 'mici obiecte legate cu șnur alb-roșu', 'ouă vopsite|coronițe de sânziene|colinde', '🎀'],
    ['Ce face Baba Dochia, în legendă?', 'urcă la munte cu oile și își leapădă cojoacele', 'împodobește bradul|vopsește ouă|cântă la nai', '👵'],
    ['Ce animale se joacă de Anul Nou, cu oameni mascați?', 'Capra și Ursul', 'Lupul și Vulpea|Calul și Câinele|Leul și Tigrul', '🐐'],
    ['Ce instrument de lemn bat călugării la mănăstire?', 'toaca', 'toba|naiul|vioara', '🪵'],
    ['Ce sunt colindătorii?', 'copii sau tineri care umblă cu colinde', 'pescari|negustori|soldați', '🎄'],
    ['Ce este ia?', 'cămașa populară cusută', 'o mâncare|un instrument|un dans', '👚'],
    ['De ce se numește Cimitirul de la Săpânța „vesel”?', 'are cruci colorate cu versuri amuzante', 'acolo se fac petreceri|e în parc de distracții|are tobogane', '✝️'],
    ['Ce culoare faimoasă are mănăstirea Voroneț?', 'albastru de Voroneț', 'roșu de Voroneț|verde de Voroneț|galben de Voroneț', '⛪'],
    ['Ce sunt ouăle încondeiate?', 'ouă decorate cu modele fine', 'ouă fierte simplu|ouă de ciocolată|ouă de dinozaur', '🥚'],
    ['Cine a sculptat Coloana fără sfârșit de la Târgu Jiu?', 'Constantin Brâncuși', 'Ion Creangă|George Enescu|Mihai Eminescu', '🗿'],
    ['Ce compozitor român a scris Rapsodiile române?', 'George Enescu', 'Gheorghe Hagi|Ion Creangă|Aurel Vlaicu', '🎻'],
    ['Ce facem cu ouăle roșii de Paște?', 'le ciocnim', 'le aruncăm|le plantăm|le punem la fereastră', '🥚'],
    ['Cine aduce daruri în ghetuțe?', 'Moș Nicolae', 'Baba Dochia|Iepurașul de Paște|Moș Martin', '👢'],
    ['Ce se pune în casă de Crăciun și se împodobește?', 'bradul', 'salcia|plopul|stejarul', '🎄'],
    ['Ce sărbătorim pe 24 februarie, la români?', 'Dragobetele, ziua iubirii', 'Ziua Copilului|Crăciunul|Boboteaza', '💕'],
    ['Ce aducem acasă de Florii?', 'ramuri de salcie (mâțișori)', 'brazi|ghiocei de plastic|ouă roșii', '🌿'],
    ['Ce sunt mucenicii?', 'colăcei în formă de 8, cu miere și nucă', 'oameni care cântă|dansuri populare|haine de iarnă', '🥨'],
    ['Ce culori are steagul României?', 'roșu, galben și albastru', 'alb și roșu|verde și galben|negru și alb', '🇷🇴'],
    ['Ce dans se joacă de Ziua Unirii, pe 24 ianuarie?', 'Hora Unirii', 'valsul|tangoul|călușul', '💃'],
    ['Ce este traista?', 'o geantă țesută, purtată pe umăr', 'o pălărie|o mâncare|un instrument', '👜'],
    ['Ce este cojocul?', 'o haină groasă din piele de oaie', 'o pălărie de vară|o farfurie|un dans', '🧥'],
    ['Ce sunt opincile?', 'încălțăminte veche din piele', 'mănuși|pălării|farfurii', '👞'],
    ['Ce este căciula?', 'o pălărie groasă de iarnă, din blană', 'o haină de vară|un instrument|o prăjitură', '🧢'],
    ['Ce este olarul?', 'meșterul care face vase din lut', 'cel care face pâine|cel care repară mașini|cel care pescuiește', '🏺'],
    ['Ce face un țesător?', 'țese covoare și pânză', 'face vase din lut|construiește case|repară pantofi', '🧶'],
    ['Ce este roata olarului?', 'unealta pe care se modelează vasele de lut', 'o roată de car|un joc|o roată de bicicletă', '🏺'],
    ['Ce este mămăliga?', 'o mâncare din făină de porumb', 'o prăjitură cu ciocolată|o supă de pește|un dans', '🌽'],
    ['Ce este cozonacul?', 'un fel de pâine dulce, cu nucă sau rahat', 'o supă|o salată|o băutură', '🍞'],
    ['Ce sunt sarmalele?', 'foi de varză umplute cu carne și orez', 'gogoși|clătite|biscuiți', '🥬'],
    ['Ce sunt colindele?', 'cântece de Crăciun', 'cântece de leagăn|dansuri de vară|ghicitori', '🎄'],
    ['Ce aduce Moș Crăciun?', 'cadouri', 'ouă roșii|mărțișoare|ghiocei', '🎅'],
    ['Ce flori dăruim primăvara, odată cu mărțișorul?', 'ghiocei', 'crizanteme|flori de sânziene|trandafiri de iarnă', '🌱'],
    ['Ce poartă colindătorii cu „Steaua”?', 'o stea mare, împodobită, pe un băț', 'o minge|o lanternă|o umbrelă', '⭐'],
  ], [...lectie(T, 'muzica-dansuri'), ...lectie(T, 'primavara-vara')]);
  potrivire('pt-traditii', T, 'Tradiții', TOATE, [
    ['Mărțișorul', '1 martie'], ['Crăciunul', '25 decembrie'], ['Ziua Națională', '1 decembrie'], ['Moș Nicolae', '6 decembrie'], ['Boboteaza', '6 ianuarie'], ['Sânzienele', '24 iunie'], ['Mucenicii', '9 martie'], ['Dragobetele', '24 februarie'], ['Sfântul Andrei', '30 noiembrie'],
  ], lectie(T, 'iarna'), { coloane: ['Sărbătoarea', 'Data'] });

  // =================================================================== 🏅 SPORT ȘI OLIMPISM
  const SP = 'sport';
  const SPORTURI = {
    'cu mingea': ['fotbalul', 'baschetul', 'voleiul', 'handbalul', 'tenisul', 'rugbyul', 'oina', 'tenisul de masă', 'golful'],
    'în apă': ['înotul', 'canotajul', 'caiac-canoe', 'săriturile în apă', 'surfingul', 'înotul sincron'],
    'pe zăpadă și gheață': ['schiul', 'patinajul', 'hocheiul pe gheață', 'bobul', 'sania', 'biatlonul', 'snowboardul', 'curlingul'],
    'de luptă': ['boxul', 'judo', 'karate', 'luptele', 'scrima', 'taekwondo'],
  };
  dubla('sp-tip', SP, 'Sporturi', TOATE, SPORTURI, lectie(SP, 'sporturi'), { intrebare: (x) => `Ce fel de sport este ${x}?`, eticheta: (g) => `sport ${g}`, inversa: (g) => `Care este un sport ${g}?`, visual: '🏅' });
  const ECHIP = [
    ['tenis', 'racheta', '🎾'], ['hochei', 'crosa și pucul', '🏒'], ['box', 'mănușile de box', '🥊'], ['schi', 'schiurile și bețele', '⛷️'], ['înot', 'ochelarii și casca de înot', '🏊'], ['scrimă', 'floreta (spada)', '🤺'],
    ['golf', 'crosa de golf', '⛳'], ['baschet', 'coșul și mingea portocalie', '🏀'], ['volei', 'mingea de volei și fileul', '🏐'], ['ciclism', 'bicicleta', '🚴'], ['tir cu arcul', 'arcul și săgețile', '🏹'], ['badminton', 'fluturașul (volanul)', '🏸'],
    ['patinaj', 'patinele', '⛸️'], ['oină', 'bâta și mingea mică', '🏏'], ['canotaj', 'barca și vâslele', '🚣'], ['fotbal', 'poarta și mingea', '⚽'], ['alpinism', 'coarda și pioletul', '🧗'], ['gimnastică', 'bârna și paralelele', '🤸'],
  ];
  gen('sp-echipament', SP, 'Sporturi', TOATE, (rng) => {
    const [s, o, e] = pick(rng, ECHIP);
    const alte = ECHIP.filter((x) => x[0] !== s);
    if (rng() < 0.5) return ex(SP, 'Sporturi', `Ce folosim la ${s}?`, o, sample(rng, alte, 3).map((x) => x[1]), rng, { visual: e });
    return ex(SP, 'Sporturi', `La ce sport folosim ${o}?`, s, sample(rng, alte, 3).map((x) => x[0]), rng, { visual: e });
  }, lectie(SP, 'sporturi'));
  const ECHIPE = [['fotbal', 11, '⚽'], ['baschet', 5, '🏀'], ['volei', 6, '🏐'], ['handbal', 7, '🤾'], ['rugby', 15, '🏉'], ['polo pe apă', 7, '🤽'], ['hochei pe gheață', 6, '🏒'], ['oină', 11, '🏏']];
  gen('sp-jucatori', SP, 'Reguli simple', TOATE, (rng, grade) => {
    const [s, n, e] = pick(rng, ECHIPE);
    if (grade <= 1 || rng() < 0.4) return ex(SP, 'Reguli simple', `Câți jucători are pe teren o echipă de ${s}?`, n, [5, 6, 7, 11, 15].filter((x) => x !== n), rng, { visual: e });
    const k = grade === 2 ? 2 : range(2, 4, rng);
    return ex(SP, 'Reguli simple', k === 2 ? `O echipă de ${s} are ${n} jucători pe teren. Câți jucători sunt pe teren la un meci (două echipe)?` : `La un turneu de ${s} vin ${k} echipe, fiecare cu ${n} jucători pe teren. Câți jucători sunt în total?`, k * n, [k * n + 1, k * n - 1, k * n + n, k * n - n, k + n].filter((x) => x > 0 && x !== k * n), rng, { visual: e, explicatie: `${k} × ${n} = ${k * n}.` });
  }, lectie(SP, 'reguli'));
  gen('sp-scor', SP, 'Reguli simple', TOATE, (rng, grade) => {
    if (grade >= 3 && rng() < 0.5) {
      const a = range(2, grade === 3 ? 6 : 12, rng);
      const b = range(1, grade === 3 ? 4 : 8, rng);
      const t = 2 * a + 3 * b;
      return ex(SP, 'Reguli simple', `La baschet, o echipă a reușit ${a} coșuri de 2 puncte și ${b} coșuri de 3 puncte. Câte puncte are?`, t, [t + 1, t - 1, t + 2, 2 * a + 2 * b, 3 * a + 2 * b].filter((x) => x !== t && x > 0), rng, { visual: '🏀', explicatie: `${a} × 2 + ${b} × 3 = ${2 * a} + ${3 * b} = ${t}.` });
    }
    const max = grade <= 1 ? 10 : grade === 2 ? 20 : 40;
    const goluri = (n) => (n === 1 ? 'un gol' : n >= 20 ? `${n} de goluri` : `${n} goluri`);
    const joc = max <= 10 ? '' : 'La handbal, ';
    if (rng() < 0.4) {
      const b = range(0, max - 1, rng);
      const a = range(b + 1, max, rng);
      return ex(SP, 'Reguli simple', `${joc}${joc ? 'e' : 'E'}chipa noastră a marcat ${goluri(a)}, iar adversarii ${b}. Cu câte goluri am câștigat?`, a - b, [a - b + 1, a - b - 1, a - b + 2, a + b].filter((x) => x > 0 && x !== a - b), rng, { visual: '⚽', explicatie: `${a} − ${b} = ${a - b}.` });
    }
    const a = range(0, grade <= 1 ? 5 : max / 2, rng);
    const b = range(0, grade <= 1 ? 10 - a : max / 2, rng);
    return ex(SP, 'Reguli simple', `${joc}${joc ? 'o' : 'O'} echipă a marcat ${goluri(a)} în prima repriză și ${b} în a doua. Câte goluri a marcat în total?`, a + b, [a + b + 1, a + b - 1, a + b + 2, Math.abs(a - b)].filter((x) => x >= 0 && x !== a + b), rng, { visual: '⚽', explicatie: `${a} + ${b} = ${a + b}.` });
  }, lectie(SP, 'reguli'));
  gen('sp-olimpiada', SP, 'Jocurile Olimpice', [3, 4], (rng) => {
    const an = 1900 + 4 * range(10, 40, rng);
    const k = range(1, 3, rng);
    return ex(SP, 'Jocurile Olimpice', `O competiție are loc o dată la 4 ani. Dacă a avut loc în ${an}, în ce an va avea loc a ${k === 1 ? 'următoarea' : k === 2 ? 'doua ediție după ea' : 'treia ediție după ea'}?`, an + 4 * k, [an + 4 * k + 1, an + 4 * k - 4, an + 4 * k + 4, an + k, an + 2 * k].filter((x) => x !== an + 4 * k), rng, { visual: '🏟️', explicatie: `${an} + ${k} × 4 = ${an + 4 * k}.` });
  }, lectie(SP, 'olimpice'));
  const CAMPIONI = {
    gimnastică: ['Nadia Comăneci', 'Andreea Răducan', 'Cătălina Ponor', 'Sandra Izbașa', 'Ecaterina Szabo', 'Larisa Iordache'],
    tenis: ['Simona Halep', 'Ilie Năstase', 'Ion Țiriac', 'Virginia Ruzici'],
    fotbal: ['Gheorghe Hagi', 'Gheorghe Popescu', 'Dan Petrescu', 'Adrian Mutu'],
    înot: ['David Popovici', 'Camelia Potec', 'Diana Mocanu', 'Răzvan Florea'],
    atletism: ['Gabriela Szabo', 'Iolanda Balaș', 'Lia Manoliu', 'Maricica Puică'],
    'canotaj și caiac-canoe': ['Elisabeta Lipă', 'Ivan Patzaichin', 'Georgeta Damian', 'Doina Ignat'],
    'handbal': ['Cristina Neagu', 'Ștefan Birtalan', 'Gheorghe Gruia'],
    scrimă: ['Ana Maria Popescu (Brânză)', 'Mihai Covaliu', 'Laura Badea'],
  };
  dubla('sp-campioni', SP, 'Sportivi români celebri', TOATE, CAMPIONI, lectie(SP, 'campioni'), { intrebare: (x) => `Ce sport a practicat (sau practică) ${x}?`, inversa: (g) => `Ce sportiv român este cunoscut la ${g}?`, visual: '🇷🇴' });
  qa('sp-olimp', SP, 'Jocurile Olimpice', TOATE, [
    ['Ce medalie primește locul 2?', 'de argint', 'de aur|de bronz|de cupru', '🥈'],
    ['Ce medalie primește locul 3?', 'de bronz', 'de aur|de argint|de fier', '🥉'],
    ['Ce medalie primește locul 1?', 'de aur', 'de argint|de bronz|de lemn', '🥇'],
    ['Câte inele are simbolul olimpic?', '5', '4|6|3', '⭕'],
    ['Ce culoare NU are niciun inel olimpic?', 'portocaliu', 'albastru|galben|verde', '⭕', 'Inelele sunt albastru, galben, negru, verde și roșu, pe fond alb.'],
    ['Ce reprezintă cele 5 inele olimpice unite?', 'prietenia dintre continente', 'cinci sporturi|cinci medalii|cinci orașe', '⭕'],
    ['În ce oraș grecesc au început Jocurile Olimpice antice?', 'Olympia', 'Roma|Paris|Londra', '🏛️'],
    ['Unde au avut loc primele Jocuri Olimpice moderne, în 1896?', 'la Atena', 'la Paris|la București|la Tokyo', '🏛️'],
    ['În ce an a primit Nadia Comăneci primul 10?', '1976', '1896|2000|1990', '🤸'],
    ['Ce motto au Jocurile Olimpice?', '„Mai repede, mai sus, mai puternic”', '„Câștigă oricum”|„Primul și ultimul”|„Doar aurul contează”', '🏟️'],
    ['Cum se numesc Jocurile pentru sportivii cu dizabilități?', 'Jocurile Paralimpice', 'Jocurile Mici|Jocurile de Iarnă|Jocurile Școlare', '♿'],
    ['Ce se aprinde în Grecia și e purtat până la stadionul olimpic?', 'flacăra olimpică', 'un brad|un far|un artificiu', '🔥'],
    ['La ce sport a primit Simona Halep titlul de la Wimbledon?', 'tenis', 'golf|înot|ciclism', '🎾'],
    ['Ce probă a câștigat Iolanda Balaș la Jocurile Olimpice?', 'săritura în înălțime', 'înotul|boxul|scrima', '🏃‍♀️'],
    ['Ce aruncă atleta Lia Manoliu, campioană olimpică?', 'discul', 'mingea|sulița de lemn a lui Robin Hood|ciocanul de tâmplărie', '🥏'],
    ['Cât durează o repriză la fotbal?', '45 de minute', '10 minute|90 de minute|2 ore', '⏱️'],
    ['Câte reprize are un meci de fotbal?', '2', '3|4|1', '⚽'],
    ['Ce înseamnă un cartonaș roșu la fotbal?', 'jucătorul este eliminat', 'jucătorul a marcat|pauză de masă|meciul începe', '🟥'],
    ['Ce înseamnă cartonașul galben?', 'un avertisment', 'un gol|eliminarea echipei|o pauză', '🟨'],
    ['Câte puncte primești pentru un coș aruncat de departe (de după linia de 3)?', '3', '1|2|5', '🏀'],
    ['Cine apără poarta la fotbal?', 'portarul', 'arbitrul|antrenorul|mingea', '🧤'],
    ['Ce înseamnă „gol” la fotbal?', 'mingea a intrat în poartă', 'mingea a ieșit afară|s-a terminat meciul|pauză', '⚽'],
    ['Cine conduce antrenamentele unei echipe?', 'antrenorul', 'suporterul|arbitrul|crainicul', '📋'],
    ['Cum se numesc oamenii care își încurajează echipa din tribune?', 'suporteri', 'arbitri|jucători|antrenori', '📣'],
    ['Pe ce se joacă tenisul?', 'pe terenul de tenis, cu fileu la mijloc', 'pe gheață|în apă|pe zăpadă', '🎾'],
    ['Cu ce se joacă hocheiul pe gheață?', 'cu crosa și pucul', 'cu racheta|cu mâinile|cu bâta de oină', '🏒'],
    ['Unde se ține un meci de handbal?', 'în sală, pe teren cu două porți', 'în piscină|pe pârtie|pe drum', '🤾'],
    ['Ce sport se practică pe un ring?', 'boxul', 'înotul|schiul|golful', '🥊'],
    ['Ce sport se practică pe o pârtie de zăpadă?', 'schiul', 'tenisul|baschetul|voleiul', '⛷️'],
    ['Unde se practică înotul?', 'în piscină sau în mare', 'pe gheață|pe pârtie|în sala de sport', '🏊'],
    ['Ce sport se practică pe un patinoar?', 'patinajul', 'fotbalul|ciclismul|golful', '⛸️'],
    ['Ce animal participă la călărie?', 'calul', 'câinele|vaca|pisica', '🐎'],
    ['Ce faci la săritura în lungime?', 'alergi și sari cât mai departe', 'arunci mingea|înoți|lovești mingea cu piciorul', '🏃'],
    ['Ce faci la maraton?', 'alergi o distanță foarte lungă', 'înoți o lungime|sari peste ștachetă|joci tenis', '🏃‍♀️'],
    ['Ce sport faci pe bicicletă?', 'ciclismul', 'înotul|boxul|scrima', '🚴'],
    ['Câte roți are bicicleta de curse?', '2', '3|4|1', '🚴'],
  ], lectie(SP, 'olimpice'));
  alegeri('sp-sanatate', SP, 'Sportul și sănătatea', TOATE, [
    ['fac încălzirea înainte de alergare', 'încep să alerg tare fără încălzire'],
    ['beau apă când îmi e sete la antrenament', 'beau suc acidulat în timpul meciului'],
    ['felicit echipa care a câștigat', 'mă cert cu câștigătorii'],
    ['respect decizia arbitrului', 'țip la arbitru'],
    ['port cască pe bicicletă și pe role', 'merg pe role fără protecție'],
    ['ajut un coleg căzut', 'râd de colegul căzut'],
    ['mă odihnesc după efort', 'mă antrenez fără pauză toată ziua'],
    ['mănânc fructe și legume', 'mănânc doar chipsuri înainte de meci'],
    ['joc cinstit, după reguli', 'trișez ca să câștig'],
    ['mă încălzesc și mă întind după meci', 'stau nemișcat în frig după efort transpirat'],
    ['îmi încurajez echipa', 'îmi jignesc colegii când greșesc'],
    ['dau mâna cu adversarul la final', 'plec fără să salut'],
  ], lectie(SP, 'sanatate'), { bine: 'Ce este bine să faci în sport?', rau: 'Ce NU este bine să faci în sport?', visual: '🤝' });
  potrivire('pt-sport', SP, 'Sporturi', TOATE, ECHIP.slice(0, 12).map(([s, o]) => [s, o]), lectie(SP, 'sporturi'), { coloane: ['Sportul', 'Ce folosim'] });

  // =================================================================== 🇫🇷 🇩🇪 🇪🇸 🇮🇹 LIMBA FRANCEZĂ, GERMANĂ, SPANIOLĂ ȘI ITALIANĂ
  const LX = window.JOCURI_LIMBI_EXTRA;
  if (LX) {
    const LIMBI = {
      franceza: { cod: 'fr', limba: 'franceză', ceEste: 'Qu’est-ce que c’est ? (Ce este?)', articole: ['le', 'la'], explArt: '„le” = masculin, „la” = feminin.' },
      germana: { cod: 'de', limba: 'germană', ceEste: 'Was ist das? (Ce este?)', articole: ['der', 'die', 'das'], explArt: '„der” = masculin, „die” = feminin, „das” = neutru.' },
      // „el agua” e feminin (doar articolul e „el”, ca să sune bine): nu-l punem la întrebarea despre articol
      spaniola: { cod: 'es', limba: 'spaniolă', ceEste: '¿Qué es esto? (Ce este?)', articole: ['el', 'la'], explArt: '„el” = masculin, „la” = feminin.', faraArticol: ['el agua'] },
      italiana: { cod: 'it', limba: 'italiană', ceEste: 'Che cos’è? (Ce este?)', articole: ['il', 'lo', 'la'], explArt: '„il” și „lo” = masculin („lo” înainte de z, s + consoană, gn), „la” = feminin.' },
    };
    const NUMERE = LX.vocab.filter((v) => v.slug === 'numere').slice(0, 11);
    for (const [S, L] of Object.entries(LIMBI)) {
      const c = L.cod;
      for (const tema of LX.teme) {
        const cuv = LX.vocab.filter((v) => v.slug === tema.slug);
        const id = `${c}-${tema.slug}`;
        const lec = lectie(S, tema.slug);
        const alte = (rng, v, camp) => sample(rng, cuv.filter((x) => x !== v && x[camp] !== v[camp]), 3).map((x) => x[camp]);
        gen(`${id}-ro`, S, tema.titlu, TOATE, (rng) => {
          const v = pick(rng, cuv);
          return ex(S, tema.titlu, `Cum se spune în ${L.limba} „${v.ro}”?`, v[c], alte(rng, v, c), rng, { visual: v.emoji, explicatie: `„${v.ro}” = „${v[c]}”.` });
        }, lec);
        gen(`${id}-sens`, S, tema.titlu, TOATE, (rng) => {
          const v = pick(rng, cuv);
          return ex(S, tema.titlu, `Ce înseamnă „${v[c]}”?`, v.ro, alte(rng, v, 'ro'), rng, { visual: v.emoji, explicatie: `„${v[c]}” = „${v.ro}”.` });
        }, lec);
        const cuImagine = cuv.filter((v) => v.emoji && tema.slug !== 'salut');
        if (cuImagine.length >= 4) {
          gen(`${id}-imagine`, S, tema.titlu, TOATE, (rng) => {
            const v = pick(rng, cuImagine);
            return ex(S, tema.titlu, L.ceEste, v[c], alte(rng, v, c), rng, { visual: v.emoji, explicatie: `${v.emoji} = „${v[c]}” (${v.ro}).` });
          }, lec);
        }
        if (tema.substantive) {
          const cuArticol = cuv.filter((v) => L.articole.includes(v[c].split(' ')[0]) && !(L.faraArticol || []).includes(v[c]));
          gen(`${id}-articol`, S, tema.titlu, TOATE, (rng) => {
            const v = pick(rng, cuArticol);
            const [art, ...rest] = v[c].split(' ');
            return ex(S, tema.titlu, `Ce articol are cuvântul „${rest.join(' ')}” (${v.ro})?`, art, L.articole, rng, { visual: v.emoji, explicatie: `„${v[c]}”. ${L.explArt}` });
          }, lec);
        }
      }
      gen(`${c}-cifre`, S, 'Numerele', TOATE, (rng) => {
        const i = range(0, 10, rng);
        if (rng() < 0.5) return ex(S, 'Numerele', `Cum se spune în ${L.limba} numărul ${i}?`, NUMERE[i][c], sample(rng, NUMERE.filter((_, j) => j !== i), 3).map((x) => x[c]), rng, { visual: NUMERE[i].emoji });
        return ex(S, 'Numerele', `Ce număr este „${NUMERE[i][c]}”?`, i, [...Array(11).keys()], rng, { visual: '🔢' });
      }, lectie(S, 'numere'));
      gen(`${c}-socoteli`, S, 'Numerele', TOATE, (rng) => {
        const a = range(0, 10, rng);
        const b = range(0, 10 - a, rng);
        return ex(S, 'Numerele', `${NUMERE[a][c]} + ${NUMERE[b][c]} = ?`, NUMERE[a + b][c], sample(rng, NUMERE.filter((_, j) => j !== a + b), 3).map((x) => x[c]), rng, { visual: '➕', explicatie: `${a} + ${b} = ${a + b} („${NUMERE[a + b][c]}”).` });
      }, lectie(S, 'numere'));
      potrivire(`pt-${S}`, S, `Limba ${L.limba}`, TOATE, LX.vocab.filter((v) => v[c].toLowerCase() !== v.ro.toLowerCase()).map((v) => [v[c], v.ro]), [], { coloane: [`În ${L.limba}`, 'În română'] });
    }
  }
})();
