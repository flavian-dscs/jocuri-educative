/*
 * Materiile jocului „Țară, țară, vrem ostași!” pentru clasele I–IV.
 *
 * Cum adaugi o întrebare nouă: găsește materia mai jos și adaugă un rând de forma
 *   ['34', 'Întrebarea?', 'răspunsul corect', ['greșit 1', 'greșit 2', 'greșit 3']],
 * Primul element arată clasele: '1' = clasa I, '12' = clasele I și II, '34' = clasele III și IV, '1234' = toate.
 * Opțional, al cincilea element este un emoji afișat mare deasupra întrebării.
 */
(function () {
  'use strict';

  // ---------- Unelte ----------
  const pick = (rng, list) => list[Math.floor(rng() * list.length)];
  const shuffle = (rng, list) => {
    const r = [...list];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };
  const num = (n) => n.toLocaleString('ro-RO');
  const range = (a, b, rng) => a + Math.floor(rng() * (b - a + 1));

  /** Construiește un exercițiu cu variante amestecate (implicit 4). */
  function exercise(subject, topic, prompt, correct, wrongs, rng, visual, n = 4) {
    const others = shuffle(rng, [...new Set(wrongs.map(String).filter((w) => w !== String(correct)))]).slice(0, n - 1);
    const choices = shuffle(rng, [String(correct), ...others]);
    const ex = { subject, topic, prompt, choices, correctIndex: choices.indexOf(String(correct)) };
    if (visual) ex.visual = visual;
    return ex;
  }

  const gradesOf = (g) => String(g).split('').map(Number);

  /** O materie dintr-o listă de întrebări scrise de mână. */
  function bank(id, subject, topic, items) {
    const list = items.map(([g, prompt, correct, wrongs, visual, ownTopic]) => ({
      grades: gradesOf(g),
      prompt,
      correct,
      wrongs,
      visual,
      topic: ownTopic || topic,
    }));
    return {
      id,
      subject,
      topic,
      grades: [...new Set(list.flatMap((i) => i.grades))].sort(),
      generate(grade, rng) {
        const it = pick(rng, list.filter((i) => i.grades.includes(grade)));
        return exercise(subject, it.topic, it.prompt, it.correct, it.wrongs, rng, it.visual);
      },
    };
  }

  const NAMES = {
    stiinte: 'Științe',
    engleza: 'Limba engleză',
    istorie: 'Istorie',
    geografie: 'Geografie',
    civica: 'Educație civică',
    dezvoltare: 'Dezvoltare personală',
    muzica: 'Muzică',
    arte: 'Arte vizuale',
    rutiera: 'Educație rutieră',
    siguranta: 'Siguranță și prim ajutor',
    financiara: 'Educație financiară',
    ecologie: 'Educație ecologică',
    online: 'Siguranță online',
    cultura: 'Cultură generală',
    sah: 'Șah',
    traditii: 'Tradiții românești',
    sport: 'Sport și olimpism',
    franceza: 'Limba franceză',
    germana: 'Limba germană',
    spaniola: 'Limba spaniolă',
    italiana: 'Limba italiană',
  };

  // =====================================================================
  // MATEMATICĂ (completări: ceasul, măsurări, corpuri și figuri, perimetre)
  // =====================================================================
  const MATE = 'matematica';

  const mateCeas = {
    id: 'mate-ceas',
    subject: MATE,
    topic: 'Ceasul',
    grades: [1, 2],
    generate(grade, rng) {
      const h = range(1, 12, rng);
      const label = (x) => `ora ${x}`;
      const near = [h - 1, h + 1, h + 2, h - 2, h + 6].map((x) => ((x + 11) % 12) + 1);
      return exercise(MATE, this.topic, 'Ce oră arată ceasul?', label(h), near.map(label), rng, String.fromCodePoint(0x1f550 + h - 1));
    },
  };

  const mateTransformari = {
    id: 'mate-transformari',
    subject: MATE,
    topic: 'Unități de măsură',
    grades: [3, 4],
    generate(grade, rng) {
      const kinds = [
        ['m', 'cm', 100],
        ['lei', 'bani', 100],
        ['ore', 'minute', 60],
        ['minute', 'secunde', 60],
        ...(grade >= 4 ? [['kg', 'g', 1000], ['km', 'm', 1000], ['l', 'ml', 1000]] : [['dm', 'cm', 10]]),
      ];
      const [from, to, f] = pick(rng, kinds);
      const n = range(2, 9, rng);
      const right = n * f;
      const wrongs = [n * 10, n * 100, n * 1000, n * 60, right + f, right - f].filter((w) => w > 0);
      return exercise(MATE, this.topic, `${n} ${from} = ? ${to}`, num(right), wrongs.map(num), rng);
    },
  };

  const matePerimetru = {
    id: 'mate-perimetru',
    subject: MATE,
    topic: 'Perimetrul',
    grades: [3, 4],
    generate(grade, rng) {
      if (rng() < 0.5) {
        const a = range(2, grade >= 4 ? 25 : 12, rng);
        return exercise(MATE, this.topic, `Un pătrat are latura de ${a} cm. Care este perimetrul lui?`, `${4 * a} cm`, [`${2 * a} cm`, `${3 * a} cm`, `${4 * a + 4} cm`, `${a * a} cm`].filter((w) => w !== `${4 * a} cm`), rng);
      }
      const L = range(5, grade >= 4 ? 30 : 15, rng);
      const l = range(2, L - 1, rng);
      const p = 2 * (L + l);
      return exercise(MATE, this.topic, `Un dreptunghi are lungimea de ${L} cm și lățimea de ${l} cm. Care este perimetrul lui?`, `${p} cm`, [`${L + l} cm`, `${2 * L + l} cm`, `${p + 2} cm`, `${L * l} cm`], rng);
    },
  };

  const mateMasurari = bank('mate-masurari', MATE, 'Măsurări', [
    ['12', 'Câte zile are o săptămână?', '7', ['5', '10', '12']],
    ['12', 'Câte luni are un an?', '12', ['10', '7', '24']],
    ['2', 'Câte ore are o zi?', '24', ['12', '60', '10']],
    ['2', 'Câte minute are o oră?', '60', ['100', '30', '24']],
    ['234', 'Câți bani are un leu?', '100', ['10', '50', '1.000']],
    ['234', 'Câți centimetri are un metru?', '100', ['10', '1.000', '60']],
    ['12', 'Ce folosim ca să măsurăm lungimea unui caiet?', 'rigla', ['cântarul', 'ceasul', 'termometrul']],
    ['12', 'Ce folosim ca să aflăm cât cântărește un pepene?', 'cântarul', ['rigla', 'ceasul', 'termometrul']],
    ['12', 'Ce folosim ca să aflăm cât de cald este afară?', 'termometrul', ['rigla', 'cântarul', 'busola']],
    ['12', 'Ce zi urmează după luni?', 'marți', ['miercuri', 'duminică', 'joi']],
    ['12', 'Ce zi este înainte de vineri?', 'joi', ['sâmbătă', 'miercuri', 'luni']],
    ['12', 'Ce lună urmează după martie?', 'aprilie', ['mai', 'februarie', 'iunie']],
    ['34', 'Câte grame are un kilogram?', '1.000', ['100', '10', '500']],
    ['34', 'Câți metri are un kilometru?', '1.000', ['100', '10', '500']],
    ['34', 'Câți mililitri are un litru?', '1.000', ['100', '10', '500']],
    ['34', 'Câte secunde are un minut?', '60', ['100', '30', '24']],
    ['34', 'Câte zile are un an obișnuit?', '365', ['360', '300', '366']],
    ['34', 'Câte zile are luna februarie într-un an obișnuit?', '28', ['30', '31', '29']],
    ['34', 'Câți ani are un deceniu?', '10', ['100', '5', '1.000']],
    ['34', 'Câți ani are un secol?', '100', ['10', '50', '1.000']],
    ['34', 'Câte luni are un trimestru?', '3', ['4', '6', '2']],
  ]);

  const mateFiguri = bank('mate-figuri', MATE, 'Figuri și corpuri geometrice', [
    ['1234', 'Câte laturi are un triunghi?', '3', ['4', '5', '2'], '🔺'],
    ['1234', 'Câte laturi are un pătrat?', '4', ['3', '5', '6'], '🟥'],
    ['12', 'Ce figură geometrică este aceasta?', 'cerc', ['pătrat', 'triunghi', 'dreptunghi'], '🔵'],
    ['12', 'Ce figură geometrică este aceasta?', 'triunghi', ['pătrat', 'cerc', 'dreptunghi'], '🔺'],
    ['12', 'Ce figură geometrică este aceasta?', 'pătrat', ['cerc', 'triunghi', 'romb'], '🟩'],
    ['234', 'Câte colțuri (unghiuri) are un dreptunghi?', '4', ['3', '5', '2']],
    ['34', 'Ce corp geometric are forma unui zar?', 'cubul', ['sfera', 'cilindrul', 'conul'], '🎲'],
    ['34', 'Ce corp geometric are forma unei mingi?', 'sfera', ['cubul', 'conul', 'cilindrul'], '⚽'],
    ['34', 'Ce corp geometric are forma unei cutii de conserve?', 'cilindrul', ['cubul', 'sfera', 'conul']],
    ['34', 'Ce corp geometric are forma unei înghețate la cornet?', 'conul', ['cubul', 'sfera', 'cilindrul'], '🍦'],
    ['34', 'Câte fețe are un cub?', '6', ['4', '8', '12']],
    ['34', 'Ce figură are toate laturile egale și toate unghiurile drepte?', 'pătratul', ['dreptunghiul', 'triunghiul', 'cercul']],
    ['4', 'Cum se calculează perimetrul unei figuri?', 'adunăm lungimile tuturor laturilor', ['înmulțim două laturi', 'numărăm colțurile', 'măsurăm o singură latură']],
  ]);

  // =====================================================================
  // LIMBA ROMÂNĂ (completări)
  // =====================================================================
  const RO = 'romana';
  const VOCALE = ['A', 'Ă', 'Â', 'E', 'I', 'Î', 'O', 'U'];
  const CONSOANE = ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'L', 'M', 'N', 'P', 'R', 'S', 'Ș', 'T', 'Ț', 'V', 'Z'];

  const roVocale = {
    id: 'ro-vocale',
    subject: RO,
    topic: 'Vocale și consoane',
    grades: [1, 2],
    generate(grade, rng) {
      if (rng() < 0.5) return exercise(RO, this.topic, 'Care literă este vocală?', pick(rng, VOCALE), shuffle(rng, CONSOANE).slice(0, 3), rng);
      return exercise(RO, this.topic, 'Care literă este consoană?', pick(rng, CONSOANE), shuffle(rng, VOCALE).slice(0, 3), rng);
    },
  };

  const roExtra = bank('ro-extra', RO, 'Limba română', [
    ['12', 'Cu ce fel de literă începe o propoziție?', 'cu literă mare', ['cu literă mică', 'cu o cifră', 'cu un punct'], null, 'Scrierea corectă'],
    ['12', 'Ce semn punem la sfârșitul unei întrebări?', '?', ['.', '!', ','], null, 'Punctuație'],
    ['12', 'Ce semn punem la sfârșitul unei propoziții care spune ceva (enunțiativă)?', '.', ['?', '!', ','], null, 'Punctuație'],
    ['234', 'Ce semn punem după o propoziție care exprimă mirare sau un îndemn?', '!', ['?', '.', ','], null, 'Punctuație'],
    ['34', 'Ce semn arată, în dialog, că vorbește un personaj?', 'linia de dialog', ['virgula', 'punctul', 'semnul întrebării'], null, 'Punctuație'],
    ['12', 'Cu ce literă scriem numele unei persoane?', 'cu literă mare', ['cu literă mică', 'cu cifre', 'oricum'], null, 'Scrierea corectă'],
    ['234', 'Care este pluralul cuvântului „copil”?', 'copii', ['copile', 'copili', 'copiluri'], null, 'Singular și plural'],
    ['234', 'Care este pluralul cuvântului „carte”?', 'cărți', ['carte', 'cartele', 'cărțuri'], null, 'Singular și plural'],
    ['234', 'Care este pluralul cuvântului „floare”?', 'flori', ['floare', 'floruri', 'floari'], null, 'Singular și plural'],
    ['234', 'Care este pluralul cuvântului „stea”?', 'stele', ['steale', 'stei', 'stea'], null, 'Singular și plural'],
    ['234', 'Care este pluralul cuvântului „ou”?', 'ouă', ['oauă', 'ouri', 'oi'], null, 'Singular și plural'],
    ['234', 'Care este pluralul cuvântului „frate”?', 'frați', ['frate', 'fratele', 'fraturi'], null, 'Singular și plural'],
    ['234', 'Care este singularul cuvântului „munți”?', 'munte', ['munt', 'munța', 'munții'], null, 'Singular și plural'],
    ['234', 'Care este singularul cuvântului „școli”?', 'școală', ['școl', 'școle', 'școlile'], null, 'Singular și plural'],
    ['34', 'Ce arată substantivul?', 'numele ființelor, lucrurilor și fenomenelor', ['acțiunea', 'însușirea', 'numărul'], null, 'Părți de vorbire'],
    ['34', 'Ce arată verbul?', 'acțiunea sau starea', ['numele unui lucru', 'însușirea', 'locul'], null, 'Părți de vorbire'],
    ['34', 'Ce arată adjectivul?', 'însușirea unei ființe sau a unui lucru', ['acțiunea', 'numele', 'timpul'], null, 'Părți de vorbire'],
    ['4', 'Ce arată numeralul?', 'numărul sau ordinea', ['acțiunea', 'însușirea', 'numele'], null, 'Părți de vorbire'],
    ['4', 'Care este pronumele personal de persoana I, singular?', 'eu', ['tu', 'el', 'noi'], null, 'Părți de vorbire'],
    ['34', 'Ce fel de substantiv este „București”?', 'propriu', ['comun'], null, 'Părți de vorbire'],
    ['34', 'Ce fel de substantiv este „munte”?', 'comun', ['propriu'], null, 'Părți de vorbire'],
    ['34', 'La ce întrebare răspunde predicatul?', 'ce face?', ['cine?', 'care?', 'câte?'], null, 'Propoziția'],
    ['34', 'La ce întrebare răspunde subiectul?', 'cine?', ['ce face?', 'cum?', 'unde?'], null, 'Propoziția'],
    ['34', 'Cum se numesc cuvintele cu același sens?', 'sinonime', ['antonime', 'omonime', 'diminutive'], null, 'Vocabular'],
    ['34', 'Cum se numesc cuvintele cu sens opus?', 'antonime', ['sinonime', 'omonime', 'diminutive'], null, 'Vocabular'],
    ['34', 'Cum se scrie corect?', 'într-o zi', ['întro zi', 'în tr-o zi', 'într-o-zi'], null, 'Scrierea corectă'],
    ['34', 'Cum se scrie corect?', 'dintr-un', ['dintrun', 'din tr-un', 'dint-run'], null, 'Scrierea corectă'],
    ['34', 'Cum se scrie corect?', 'n-am timp', ['nam timp', 'n am timp', 'n-a-m timp'], null, 'Scrierea corectă'],
    ['34', 'Cine a scris povestea „Capra cu trei iezi”?', 'Ion Creangă', ['Mihai Eminescu', 'George Coșbuc', 'Ion Luca Caragiale'], null, 'Autori și opere'],
    ['34', 'Cine a scris „Amintiri din copilărie”?', 'Ion Creangă', ['Mihai Eminescu', 'Petre Ispirescu', 'George Topîrceanu'], null, 'Autori și opere'],
    ['34', 'Cine a scris poezia „Somnoroase păsărele”?', 'Mihai Eminescu', ['Ion Creangă', 'George Coșbuc', 'Vasile Alecsandri'], null, 'Autori și opere'],
    ['4', 'Cine a scris poezia „Iarna” („Din văzduh cumplita iarnă cerne norii de zăpadă”)?', 'Vasile Alecsandri', ['Mihai Eminescu', 'Ion Creangă', 'George Coșbuc'], null, 'Autori și opere'],
    ['34', 'Cum se numește un grup de versuri dintr-o poezie?', 'strofă', ['paragraf', 'capitol', 'titlu'], null, 'Textul literar'],
    ['34', 'Cum se numește un rând dintr-o poezie?', 'vers', ['strofă', 'alineat', 'titlu'], null, 'Textul literar'],
    ['34', 'Cum se numesc persoanele sau animalele care participă la întâmplările dintr-o poveste?', 'personaje', ['autori', 'cititori', 'strofe'], null, 'Textul literar'],
  ]);

  // =====================================================================
  // ȘTIINȚE (Explorarea mediului I–II, Științe ale naturii III–IV)
  // =====================================================================
  const ST = 'stiinte';
  const stiinte = bank('stiinte', ST, 'Științe', [
    // clasele I–II
    ['12', 'Ce parte a plantei absoarbe apa din pământ?', 'rădăcina', ['frunza', 'floarea', 'fructul'], '🌱', 'Plantele'],
    ['12', 'Din ce parte a plantei se formează fructul?', 'din floare', ['din rădăcină', 'din tulpină', 'din frunză'], '🌸', 'Plantele'],
    ['12', 'Care dintre acestea este un fruct?', 'mărul', ['morcovul', 'cartoful', 'ceapa'], null, 'Plantele'],
    ['12', 'Care dintre acestea este o legumă?', 'morcovul', ['mărul', 'para', 'cireașa'], null, 'Plantele'],
    ['12', 'Cu ce simțim mirosul florilor?', 'cu nasul', ['cu ochii', 'cu urechile', 'cu limba'], '👃', 'Corpul omenesc'],
    ['12', 'Cu ce auzim?', 'cu urechile', ['cu ochii', 'cu nasul', 'cu mâinile'], '👂', 'Corpul omenesc'],
    ['12', 'Cu ce vedem culorile?', 'cu ochii', ['cu urechile', 'cu nasul', 'cu limba'], '👀', 'Corpul omenesc'],
    ['12', 'Cu ce simțim gustul mâncării?', 'cu limba', ['cu nasul', 'cu urechile', 'cu ochii'], '👅', 'Corpul omenesc'],
    ['12', 'Cu ce simțim dacă un obiect este cald sau rece?', 'cu pielea', ['cu ochii', 'cu urechile', 'cu nasul'], null, 'Corpul omenesc'],
    ['12', 'Câte anotimpuri are un an?', '4', ['2', '3', '12'], null, 'Anotimpurile'],
    ['12', 'În ce anotimp cade zăpada?', 'iarna', ['vara', 'primăvara', 'toamna'], '❄️', 'Anotimpurile'],
    ['12', 'În ce anotimp cad frunzele copacilor?', 'toamna', ['vara', 'primăvara', 'iarna'], '🍂', 'Anotimpurile'],
    ['12', 'În ce anotimp începe anul școlar?', 'toamna', ['vara', 'primăvara', 'iarna'], '🎒', 'Anotimpurile'],
    ['12', 'Care sunt lunile de vară?', 'iunie, iulie, august', ['decembrie, ianuarie, februarie', 'martie, aprilie, mai', 'septembrie, octombrie, noiembrie'], '☀️', 'Anotimpurile'],
    ['12', 'Cum se numește puiul vacii?', 'vițel', ['mânz', 'miel', 'ied'], '🐮', 'Animalele'],
    ['12', 'Cum se numește puiul calului?', 'mânz', ['vițel', 'purcel', 'cățel'], '🐴', 'Animalele'],
    ['12', 'Cum se numește puiul oii?', 'miel', ['ied', 'mânz', 'vițel'], '🐑', 'Animalele'],
    ['12', 'Cum se numește puiul caprei?', 'ied', ['miel', 'vițel', 'mânz'], '🐐', 'Animalele'],
    ['12', 'Cum se numește puiul porcului?', 'purcel', ['cățel', 'ied', 'miel'], '🐷', 'Animalele'],
    ['12', 'Care animal este sălbatic?', 'lupul', ['câinele', 'vaca', 'oaia'], null, 'Animalele'],
    ['12', 'Care animal este domestic?', 'vaca', ['ursul', 'lupul', 'vulpea'], null, 'Animalele'],
    ['12', 'Care animal are pene și depune ouă?', 'găina', ['pisica', 'vaca', 'câinele'], null, 'Animalele'],
    ['12', 'Unde trăiește peștele?', 'în apă', ['în copac', 'în pământ', 'în cuib'], '🐟', 'Animalele'],
    ['12', 'Care animal doarme toată iarna?', 'ursul', ['vulpea', 'lupul', 'iepurele'], '🐻', 'Animalele'],
    ['12', 'Ce pasăre pleacă toamna în țările calde?', 'rândunica', ['vrabia', 'porumbelul', 'cioara'], null, 'Animalele'],
    ['12', 'Ce dă Pământului lumină și căldură?', 'Soarele', ['Luna', 'norii', 'vântul'], '🌞', 'Pământul și cerul'],
    ['12', 'Când este întuneric afară?', 'noaptea', ['dimineața', 'la prânz', 'după-amiaza'], '🌙', 'Pământul și cerul'],
    ['12', 'În ce se transformă apa când îngheață?', 'în gheață', ['în abur', 'în nor', 'în nisip'], '🧊', 'Apa'],
    ['12', 'Din ce cade ploaia?', 'din nori', ['din Soare', 'din copaci', 'din munți'], '🌧️', 'Apa'],
    // clasele III–IV
    ['34', 'În ce stare se află apa sub formă de gheață?', 'solidă', ['lichidă', 'gazoasă'], '🧊', 'Apa'],
    ['34', 'La câte grade îngheață apa?', '0 °C', ['10 °C', '50 °C', '100 °C'], null, 'Apa'],
    ['34', 'La câte grade fierbe apa?', '100 °C', ['0 °C', '50 °C', '200 °C'], null, 'Apa'],
    ['34', 'Cum se numește transformarea apei lichide în vapori?', 'evaporare', ['înghețare', 'topire', 'condensare'], null, 'Apa'],
    ['34', 'Cum se numește transformarea gheții în apă?', 'topire', ['evaporare', 'înghețare', 'condensare'], null, 'Apa'],
    ['34', 'Ce obiect este atras de magnet?', 'un cui de fier', ['o bucată de lemn', 'o foaie de hârtie', 'un pahar de sticlă'], '🧲', 'Magnetul'],
    ['34', 'Ce organ pompează sângele în tot corpul?', 'inima', ['plămânii', 'stomacul', 'creierul'], '❤️', 'Corpul omenesc'],
    ['34', 'Cu ce organe respirăm?', 'cu plămânii', ['cu inima', 'cu stomacul', 'cu rinichii'], null, 'Corpul omenesc'],
    ['34', 'Ce organ digeră hrana după ce o înghițim?', 'stomacul', ['plămânii', 'inima', 'creierul'], null, 'Corpul omenesc'],
    ['34', 'Ce organ coordonează tot corpul?', 'creierul', ['inima', 'stomacul', 'plămânii'], '🧠', 'Corpul omenesc'],
    ['34', 'Ce rol are scheletul?', 'susține corpul', ['pompează sângele', 'digeră hrana', 'ne ajută să auzim'], '🦴', 'Corpul omenesc'],
    ['34', 'A câta planetă de la Soare este Pământul?', 'a treia', ['prima', 'a doua', 'a cincea'], '🌍', 'Pământul și cerul'],
    ['34', 'Care este cea mai mare planetă din Sistemul Solar?', 'Jupiter', ['Pământul', 'Marte', 'Mercur'], '🪐', 'Pământul și cerul'],
    ['34', 'Care planetă este cea mai apropiată de Soare?', 'Mercur', ['Venus', 'Pământul', 'Saturn'], null, 'Pământul și cerul'],
    ['34', 'Ce este Luna?', 'satelitul natural al Pământului', ['o stea', 'o planetă', 'o cometă'], '🌕', 'Pământul și cerul'],
    ['34', 'Ce este Soarele?', 'o stea', ['o planetă', 'un satelit', 'o cometă'], '☀️', 'Pământul și cerul'],
    ['34', 'De ce avem zi și noapte?', 'Pământul se rotește în jurul axei sale', ['Luna acoperă Soarele', 'norii ascund Soarele', 'Soarele se stinge seara'], null, 'Pământul și cerul'],
    ['34', 'În cât timp face Pământul un ocol complet în jurul Soarelui?', 'un an', ['o zi', 'o lună', 'o săptămână'], null, 'Pământul și cerul'],
    ['34', 'Care animal este ierbivor (mănâncă doar plante)?', 'iepurele', ['lupul', 'vulpea', 'bufnița'], null, 'Animalele'],
    ['34', 'Care animal este carnivor?', 'lupul', ['vaca', 'iepurele', 'oaia'], null, 'Animalele'],
    ['34', 'Care este ordinea corectă într-un lanț trofic?', 'iarbă → iepure → vulpe', ['vulpe → iarbă → iepure', 'iepure → vulpe → iarbă', 'iarbă → vulpe → iepure'], null, 'Animalele'],
    ['34', 'Ce urmează după omidă în viața fluturelui?', 'crisalida', ['oul', 'mormolocul', 'puiul'], '🦋', 'Ciclul vieții'],
    ['34', 'Cum se numește puiul broaștei?', 'mormoloc', ['omidă', 'purcel', 'mânz'], '🐸', 'Ciclul vieții'],
    ['34', 'Care animal este mamifer, deși trăiește în apă?', 'delfinul', ['rechinul', 'păstrăvul', 'crapul'], '🐬', 'Animalele'],
    ['34', 'Care animal este mamifer și zboară?', 'liliacul', ['vrabia', 'fluturele', 'albina'], '🦇', 'Animalele'],
    ['34', 'Ce gaz eliberează plantele și îl respirăm noi?', 'oxigenul', ['dioxidul de carbon', 'fumul', 'aburul'], '🌳', 'Plantele'],
    ['34', 'Ce parte a plantei își produce hrana cu ajutorul luminii?', 'frunza', ['rădăcina', 'floarea', 'sămânța'], '🍃', 'Plantele'],
    ['34', 'Ce copac rămâne verde și iarna?', 'bradul', ['stejarul', 'teiul', 'mărul'], '🌲', 'Plantele'],
    ['34', 'Ce face ca obiectele scăpate să cadă pe pământ?', 'gravitația', ['magnetismul', 'vântul', 'lumina'], null, 'Forțe'],
    ['34', 'Care este o sursă naturală de lumină?', 'Soarele', ['Luna', 'oglinda', 'becul'], null, 'Lumina'],
    ['34', 'Când se formează umbra?', 'când un obiect oprește lumina', ['când plouă', 'când este cald', 'când bate vântul'], null, 'Lumina'],
    ['34', 'Care faptă ajută la protejarea mediului?', 'colectarea separată a deșeurilor', ['aruncarea gunoiului în râu', 'ruperea crengilor', 'lăsarea apei să curgă degeaba'], '♻️', 'Mediul înconjurător'],
  ]);

  // =====================================================================
  // LIMBA ENGLEZĂ
  // =====================================================================
  const EN = 'engleza';
  // [clasa de la care apare, categorie, română, engleză, emoji]
  const WORDS = [
    [1, 'culori', 'roșu', 'red', '🔴'], [1, 'culori', 'albastru', 'blue', '🔵'], [1, 'culori', 'verde', 'green', '🟢'],
    [1, 'culori', 'galben', 'yellow', '🟡'], [1, 'culori', 'negru', 'black', '⚫'], [1, 'culori', 'alb', 'white', '⚪'],
    [1, 'numere', 'unu', 'one'], [1, 'numere', 'doi', 'two'], [1, 'numere', 'trei', 'three'], [1, 'numere', 'patru', 'four'],
    [1, 'numere', 'cinci', 'five'], [1, 'numere', 'șase', 'six'], [1, 'numere', 'șapte', 'seven'], [1, 'numere', 'opt', 'eight'],
    [1, 'numere', 'nouă', 'nine'], [1, 'numere', 'zece', 'ten'],
    [1, 'animale', 'pisică', 'cat', '🐱'], [1, 'animale', 'câine', 'dog', '🐶'], [1, 'animale', 'pasăre', 'bird', '🐦'],
    [1, 'animale', 'pește', 'fish', '🐟'], [1, 'animale', 'vacă', 'cow', '🐮'], [1, 'animale', 'rață', 'duck', '🦆'],
    [1, 'familie', 'mamă', 'mother'], [1, 'familie', 'tată', 'father'], [1, 'familie', 'soră', 'sister'], [1, 'familie', 'frate', 'brother'],
    [1, 'jucării', 'minge', 'ball', '⚽'], [1, 'jucării', 'păpușă', 'doll'], [1, 'jucării', 'ursuleț', 'teddy bear', '🧸'],
    [2, 'școală', 'carte', 'book', '📖'], [2, 'școală', 'creion', 'pencil', '✏️'], [2, 'școală', 'ghiozdan', 'school bag', '🎒'],
    [2, 'școală', 'pix', 'pen', '🖊️'], [2, 'școală', 'riglă', 'ruler', '📏'], [2, 'școală', 'foarfecă', 'scissors', '✂️'],
    [2, 'fructe', 'măr', 'apple', '🍎'], [2, 'fructe', 'banană', 'banana', '🍌'], [2, 'fructe', 'portocală', 'orange', '🍊'],
    [2, 'fructe', 'pară', 'pear', '🍐'], [2, 'fructe', 'căpșună', 'strawberry', '🍓'], [2, 'fructe', 'struguri', 'grapes', '🍇'],
    [2, 'corp', 'cap', 'head'], [2, 'corp', 'mână', 'hand', '✋'], [2, 'corp', 'ochi', 'eye', '👁️'], [2, 'corp', 'nas', 'nose', '👃'],
    [2, 'corp', 'gură', 'mouth', '👄'], [2, 'corp', 'ureche', 'ear', '👂'], [2, 'corp', 'picior', 'leg'],
    [2, 'haine', 'tricou', 'T-shirt', '👕'], [2, 'haine', 'pantofi sport', 'trainers', '👟'], [2, 'haine', 'rochie', 'dress', '👗'],
    [2, 'haine', 'căciulă', 'hat'], [2, 'haine', 'șosete', 'socks', '🧦'],
    [2, 'animale', 'cal', 'horse', '🐴'], [2, 'animale', 'porc', 'pig', '🐷'], [2, 'animale', 'oaie', 'sheep', '🐑'], [2, 'animale', 'iepure', 'rabbit', '🐰'],
    [3, 'zile', 'luni', 'Monday'], [3, 'zile', 'marți', 'Tuesday'], [3, 'zile', 'miercuri', 'Wednesday'], [3, 'zile', 'joi', 'Thursday'],
    [3, 'zile', 'vineri', 'Friday'], [3, 'zile', 'sâmbătă', 'Saturday'], [3, 'zile', 'duminică', 'Sunday'],
    [3, 'mâncare', 'pâine', 'bread', '🍞'], [3, 'mâncare', 'lapte', 'milk', '🥛'], [3, 'mâncare', 'brânză', 'cheese', '🧀'],
    [3, 'mâncare', 'ou', 'egg', '🥚'], [3, 'mâncare', 'înghețată', 'ice cream', '🍦'], [3, 'mâncare', 'apă', 'water', '💧'],
    [3, 'casa', 'casă', 'house', '🏠'], [3, 'casa', 'bucătărie', 'kitchen'], [3, 'casa', 'dormitor', 'bedroom'], [3, 'casa', 'baie', 'bathroom'],
    [3, 'casa', 'ușă', 'door', '🚪'], [3, 'casa', 'pat', 'bed', '🛏️'],
    [3, 'vremea', 'însorit', 'sunny', '☀️'], [3, 'vremea', 'ploios', 'rainy', '🌧️'], [3, 'vremea', 'cu zăpadă', 'snowy', '❄️'], [3, 'vremea', 'cu vânt', 'windy', '💨'],
    [3, 'meserii', 'profesor', 'teacher', '🧑‍🏫'], [3, 'meserii', 'doctor', 'doctor', '🧑‍⚕️'], [3, 'meserii', 'bucătar', 'cook', '🧑‍🍳'], [3, 'meserii', 'pompier', 'firefighter', '🧑‍🚒'],
    [3, 'numere mari', 'unsprezece', 'eleven'], [3, 'numere mari', 'doisprezece', 'twelve'], [3, 'numere mari', 'cincisprezece', 'fifteen'], [3, 'numere mari', 'douăzeci', 'twenty'],
    [4, 'luni', 'ianuarie', 'January'], [4, 'luni', 'februarie', 'February'], [4, 'luni', 'martie', 'March'], [4, 'luni', 'aprilie', 'April'],
    [4, 'luni', 'mai', 'May'], [4, 'luni', 'iunie', 'June'], [4, 'luni', 'iulie', 'July'], [4, 'luni', 'august', 'August'],
    [4, 'luni', 'septembrie', 'September'], [4, 'luni', 'octombrie', 'October'], [4, 'luni', 'noiembrie', 'November'], [4, 'luni', 'decembrie', 'December'],
    [4, 'verbe', 'a alerga', 'to run', '🏃'], [4, 'verbe', 'a înota', 'to swim', '🏊'], [4, 'verbe', 'a citi', 'to read'], [4, 'verbe', 'a scrie', 'to write', '✍️'],
    [4, 'verbe', 'a cânta', 'to sing', '🎤'], [4, 'verbe', 'a dansa', 'to dance', '💃'], [4, 'verbe', 'a dormi', 'to sleep', '😴'], [4, 'verbe', 'a mânca', 'to eat'],
    [4, 'adjective', 'mare', 'big'], [4, 'adjective', 'mic', 'small'], [4, 'adjective', 'fericit', 'happy', '😀'], [4, 'adjective', 'trist', 'sad', '😢'],
    [4, 'adjective', 'înalt', 'tall'], [4, 'adjective', 'rapid', 'fast'],
    [4, 'locuri', 'parc', 'park'], [4, 'locuri', 'magazin', 'shop'], [4, 'locuri', 'spital', 'hospital', '🏥'], [4, 'locuri', 'școală', 'school', '🏫'],
    [4, 'anotimpuri', 'primăvară', 'spring', '🌷'], [4, 'anotimpuri', 'vară', 'summer', '🏖️'], [4, 'anotimpuri', 'toamnă', 'autumn', '🍂'], [4, 'anotimpuri', 'iarnă', 'winter', '⛄'],
  ];

  const engleza = {
    id: 'engleza',
    subject: EN,
    topic: 'Limba engleză',
    grades: [1, 2, 3, 4],
    generate(grade, rng) {
      const pool = WORDS.filter((w) => w[0] <= grade);
      // la clasele mari, mai des cuvinte noi
      const fresh = pool.filter((w) => w[0] === grade);
      const w = fresh.length && rng() < 0.6 ? pick(rng, fresh) : pick(rng, pool);
      const [, cat, ro, en, emoji] = w;
      let same = pool.filter((x) => x[1] === cat && x !== w);
      if (same.length < 3) same = same.concat(shuffle(rng, pool.filter((x) => x[1] !== cat)).slice(0, 3 - same.length));
      const topic = `Engleză · ${cat}`;
      const types = ['ro-en', 'en-ro'];
      if (emoji) types.push('emoji', 'emoji');
      const type = pick(rng, types);
      if (type === 'emoji') return exercise(EN, topic, 'What is this? (Ce este, în engleză?)', en, same.map((x) => x[3]), rng, emoji);
      if (type === 'en-ro') return exercise(EN, topic, `Ce înseamnă „${en}”?`, ro, same.map((x) => x[2]), rng);
      return exercise(EN, topic, `Cum se spune în engleză „${ro}”?`, en, same.map((x) => x[3]), rng);
    },
  };

  // =====================================================================
  // ISTORIE (clasa a IV-a)
  // =====================================================================
  const istorie = bank('istorie', 'istorie', 'Istorie', [
    ['4', 'Cine a realizat Unirea Principatelor Române în 1859?', 'Alexandru Ioan Cuza', ['Mihai Viteazul', 'Ștefan cel Mare', 'Decebal']],
    ['4', 'În ce an a avut loc Unirea Principatelor Române (Mica Unire)?', '1859', ['1600', '1918', '1877']],
    ['4', 'Ce sărbătorim pe 24 ianuarie?', 'Unirea Principatelor Române', ['Marea Unire', 'Ziua Independenței', 'Ziua Copilului']],
    ['4', 'Ce sărbătorim pe 1 Decembrie?', 'Ziua Națională a României', ['Ziua Copilului', 'Unirea Principatelor', 'Ziua Independenței']],
    ['4', 'În ce oraș s-a hotărât Marea Unire din 1918?', 'Alba Iulia', ['Iași', 'Cluj-Napoca', 'Constanța']],
    ['4', 'În ce an a avut loc Marea Unire?', '1918', ['1859', '1877', '1600']],
    ['4', 'Ce domnitor a unit pentru prima dată cele trei țări române, în anul 1600?', 'Mihai Viteazul', ['Alexandru Ioan Cuza', 'Vlad Țepeș', 'Mircea cel Bătrân']],
    ['4', 'Al cărei țări a fost domnitor Ștefan cel Mare?', 'al Moldovei', ['al Țării Românești', 'al Transilvaniei', 'al Dobrogei']],
    ['4', 'Al cărei țări a fost domnitor Mircea cel Bătrân?', 'al Țării Românești', ['al Moldovei', 'al Transilvaniei', 'al Bucovinei']],
    ['4', 'Al cărei țări a fost domnitor Vlad Țepeș?', 'al Țării Românești', ['al Moldovei', 'al Transilvaniei', 'al Banatului']],
    ['4', 'Cine a fost Iancu de Hunedoara?', 'voievod al Transilvaniei', ['domn al Moldovei', 'rege al dacilor', 'împărat roman']],
    ['4', 'Care rege al dacilor a luptat împotriva romanilor conduși de Traian?', 'Decebal', ['Burebista', 'Mihai Viteazul', 'Ștefan cel Mare']],
    ['4', 'Ce împărat roman a cucerit Dacia?', 'Traian', ['Decebal', 'Burebista', 'Iulius Cezar']],
    ['4', 'Cine a fost Burebista?', 'regele care a unit triburile geto-dacilor', ['un împărat roman', 'un domn al Moldovei', 'primul rege al României']],
    ['4', 'Care era capitala Daciei pe vremea lui Decebal?', 'Sarmizegetusa', ['București', 'Roma', 'Alba Iulia']],
    ['4', 'Din ce popoare s-a format poporul român?', 'daci și romani', ['greci și turci', 'slavi și maghiari', 'celți și goți']],
    ['4', 'Din ce limbă provine limba română?', 'latină', ['greacă', 'slavă', 'maghiară']],
    ['4', 'Ce monument din Roma înfățișează războaiele dintre daci și romani?', 'Columna lui Traian', ['Colosseumul', 'Turnul Eiffel', 'Arcul de Triumf']],
    ['4', 'Câți ani are un secol?', '100', ['10', '50', '1.000']],
    ['4', 'Câți ani are un mileniu?', '1.000', ['100', '10', '500']],
    ['4', 'În ce an și-a câștigat România independența?', '1877', ['1859', '1918', '1600']],
    ['4', 'Cine a fost primul rege al României?', 'Carol I', ['Ferdinand I', 'Mihai I', 'Alexandru Ioan Cuza']],
    ['4', 'Cine era regele României în timpul Marii Uniri?', 'Ferdinand I', ['Carol I', 'Mihai I', 'Alexandru Ioan Cuza']],
    ['4', 'Ce regină i-a sprijinit pe soldați și pe răniți în Primul Război Mondial?', 'Regina Maria', ['Regina Elisabeta', 'Regina Ana', 'Regina Elena']],
    ['4', 'Cum se numește imnul național al României?', '„Deșteaptă-te, române!”', ['„Hora Unirii”', '„Miorița”', '„Somnoroase păsărele”']],
    ['4', 'Care sunt culorile drapelului României?', 'albastru, galben, roșu', ['roșu, alb, verde', 'alb, albastru, roșu', 'verde, galben, roșu'], '🇷🇴'],
    ['4', 'Ce lucrare a scris domnitorul Dimitrie Cantemir?', '„Descrierea Moldovei”', ['„Amintiri din copilărie”', '„Luceafărul”', '„Miorița”']],
    ['4', 'Ce sunt izvoarele istorice?', 'urme ale trecutului care ne ajută să cunoaștem istoria', ['râuri foarte vechi', 'fântâni din sate', 'cărți cu povești inventate']],
    ['4', 'Care dintre acestea este un izvor istoric scris?', 'o cronică veche', ['un vas de lut', 'o sabie veche', 'o unealtă de piatră']],
    ['4', 'Cine a condus revoluția din 1821 din Țara Românească?', 'Tudor Vladimirescu', ['Avram Iancu', 'Mihai Viteazul', 'Ștefan cel Mare']],
    ['4', 'În ce provincie a luptat Avram Iancu în revoluția de la 1848?', 'în Transilvania', ['în Moldova', 'în Dobrogea', 'în Țara Românească']],
    ['4', 'Câți ani s-au împlinit în 2018 de la Marea Unire?', '100', ['50', '150', '200']],
  ]);

  // =====================================================================
  // GEOGRAFIE (clasa a IV-a)
  // =====================================================================
  const geografie = bank('geografie', 'geografie', 'Geografie', [
    ['4', 'Care este capitala României?', 'București', ['Cluj-Napoca', 'Iași', 'Brașov']],
    ['4', 'Ce fluviu se varsă în Marea Neagră, formând o deltă?', 'Dunărea', ['Oltul', 'Mureșul', 'Siretul']],
    ['4', 'În ce mare se varsă Dunărea?', 'Marea Neagră', ['Marea Mediterană', 'Marea Baltică', 'Marea Roșie']],
    ['4', 'Cum se numește zona în care Dunărea se varsă în mare?', 'Delta Dunării', ['Defileul Dunării', 'Câmpia Română', 'Podișul Dobrogei']],
    ['4', 'Ce munți străbat România în formă de arc?', 'Carpații', ['Alpii', 'Balcanii', 'Uralii'], '⛰️'],
    ['4', 'Care este cel mai înalt vârf din România?', 'Moldoveanu', ['Omu', 'Ceahlău', 'Negoiu']],
    ['4', 'Pe ce continent se află România?', 'Europa', ['Asia', 'Africa', 'America de Sud'], '🌍'],
    ['4', 'Care țară NU este vecină cu România?', 'Franța', ['Bulgaria', 'Ungaria', 'Ucraina']],
    ['4', 'Ce râu formează granița dintre România și Republica Moldova?', 'Prutul', ['Oltul', 'Mureșul', 'Argeșul']],
    ['4', 'Ce instrument arată direcția nordului?', 'busola', ['ceasul', 'termometrul', 'rigla'], '🧭'],
    ['4', 'În ce parte răsare Soarele?', 'la est (răsărit)', ['la vest (apus)', 'la nord', 'la sud'], '🌅'],
    ['4', 'Câte puncte cardinale principale există?', '4', ['2', '6', '8']],
    ['4', 'Cu ce culoare sunt reprezentate apele pe hartă?', 'albastru', ['verde', 'maro', 'galben'], '🗺️'],
    ['4', 'Cu ce culoare sunt reprezentate câmpiile pe harta fizică?', 'verde', ['albastru', 'maro', 'alb'], '🗺️'],
    ['4', 'Cu ce culoare sunt reprezentați munții pe harta fizică?', 'maro', ['verde', 'albastru', 'galben'], '🗺️'],
    ['4', 'Ce parte a hărții explică semnele folosite pe ea?', 'legenda', ['titlul', 'scara', 'rama']],
    ['4', 'Care este cel mai mare port al României la Marea Neagră?', 'Constanța', ['Galați', 'Brașov', 'Sibiu'], '⚓'],
    ['4', 'Care formă de relief este cea mai joasă și mai netedă?', 'câmpia', ['muntele', 'dealul', 'podișul']],
    ['4', 'Ce câmpie mare se află în sudul României?', 'Câmpia Română', ['Câmpia de Vest', 'Podișul Moldovei', 'Câmpia Transilvaniei']],
    ['4', 'Ce fel de climă are România?', 'temperat-continentală', ['tropicală', 'polară', 'ecuatorială']],
    ['4', 'Câte județe are România, fără municipiul București?', '41', ['30', '50', '12']],
    ['4', 'Lacul Sfânta Ana s-a format în craterul unui:', 'vulcan stins', ['ghețar', 'deșert', 'baraj']],
    ['4', 'În ce oraș se află Castelul Peleș?', 'Sinaia', ['Iași', 'Constanța', 'Timișoara'], '🏰'],
    ['4', 'Ce oraș mare se află în vestul României?', 'Timișoara', ['Iași', 'Constanța', 'Suceava']],
    ['4', 'Ce oraș mare se află în estul României, în Moldova?', 'Iași', ['Timișoara', 'Arad', 'Oradea']],
    ['4', 'Ce râu trece prin orașul Cluj-Napoca?', 'Someșul Mic', ['Oltul', 'Mureșul', 'Prutul']],
    ['4', 'Cum se numește desenul care arată de sus o încăpere sau curtea școlii?', 'planul', ['globul', 'busola', 'legenda']],
    ['4', 'Ce este globul geografic?', 'o machetă a Pământului', ['o hartă a orașului', 'un aparat pentru temperatură', 'o stea']],
    ['4', 'Ce linie imaginară împarte Pământul în emisfera nordică și emisfera sudică?', 'Ecuatorul', ['meridianul', 'granița', 'orizontul']],
    ['4', 'Cum se numește linia până unde vedem în jurul nostru, unde cerul pare că atinge pământul?', 'linia orizontului', ['Ecuatorul', 'granița', 'meridianul']],
  ]);

  // =====================================================================
  // EDUCAȚIE CIVICĂ (clasele III–IV)
  // =====================================================================
  const civica = bank('civica', 'civica', 'Educație civică', [
    ['34', 'Ce drept are fiecare copil?', 'dreptul la educație', ['dreptul de a conduce mașina', 'dreptul de a vota', 'dreptul de a nu merge la școală']],
    ['34', 'Care este o îndatorire a elevului?', 'să respecte regulile școlii', ['să rupă cărțile', 'să lipsească de la ore', 'să strige în clasă']],
    ['34', 'Găsești un portofel pe stradă. Ce faci?', 'îl predai unui adult sau la poliție', ['îl păstrezi', 'îl arunci', 'îl ascunzi']],
    ['34', 'Ce înseamnă să fii tolerant?', 'să accepți că ceilalți pot fi diferiți de tine', ['să râzi de colegi', 'să te cerți des', 'să nu asculți pe nimeni']],
    ['34', 'Ce înseamnă să fii cinstit?', 'să spui adevărul', ['să minți', 'să copiezi la teste', 'să ascunzi greșelile']],
    ['34', 'Ce înseamnă solidaritatea?', 'să ne ajutăm unii pe alții la nevoie', ['să ne certăm', 'să stăm singuri', 'să câștigăm mereu']],
    ['34', 'Cine conduce o comună sau un oraș?', 'primarul', ['directorul școlii', 'medicul', 'poștașul']],
    ['34', 'Care sunt simbolurile naționale ale României?', 'drapelul, stema și imnul', ['ghiozdanul, mingea și ceasul', 'pâinea, sarea și apa', 'muntele, marea și râul']],
    ['34', 'Care este Ziua Națională a României?', '1 Decembrie', ['1 Iunie', '1 Mai', '8 Martie']],
    ['34', 'Ce sărbătorim pe 1 Iunie?', 'Ziua Copilului', ['Ziua Națională a României', 'Ziua Educației', 'Ziua Unirii']],
    ['34', 'Ce document apără drepturile copiilor din toată lumea?', 'Convenția ONU cu privire la drepturile copilului', ['Codul rutier', 'regulamentul unui joc', 'o carte de bucate']],
    ['34', 'Un coleg nou nu are cu cine să se joace. Ce faci?', 'îl inviți să se joace cu voi', ['îl ignori', 'râzi de el', 'îi iei jucăriile']],
    ['34', 'Ce este o comunitate?', 'un grup de oameni care trăiesc și lucrează împreună', ['o singură persoană', 'un animal', 'o clădire']],
    ['34', 'Care este primul grup din care face parte un copil?', 'familia', ['clasa', 'echipa de fotbal', 'orașul']],
    ['34', 'Ce faci dacă ai greșit față de un coleg?', 'îți ceri scuze', ['te ascunzi', 'dai vina pe altcineva', 'râzi de el']],
    ['34', 'Ce înseamnă să fii responsabil?', 'să îți îndeplinești sarcinile', ['să îți uiți temele', 'să lași totul pe alții', 'să nu-ți ții promisiunile']],
    ['34', 'Ce înseamnă să respecți pe cineva?', 'să te porți frumos cu el și să-l asculți', ['să-l întrerupi', 'să-l jignești', 'să-l ignori']],
    ['34', 'Care este o însușire morală pozitivă?', 'hărnicia', ['lenea', 'minciuna', 'invidia']],
    ['34', 'Care este o faptă de întrajutorare?', 'îl ajuți pe un coleg să înțeleagă lecția', ['îi ascunzi penarul', 'îl pârăști pe nedrept', 'îl lași singur']],
    ['34', 'Cum ne purtăm cu bunurile școlii (bănci, cărți, calculatoare)?', 'le păstrăm cu grijă', ['le zgâriem', 'le stricăm', 'le luăm acasă']],
    ['34', 'Unde votează cetățenii adulți?', 'la secția de votare', ['la cinema', 'la piață', 'la spital']],
    ['34', 'Ce înseamnă să fii generos?', 'să împarți cu ceilalți', ['să păstrezi totul pentru tine', 'să ceri mereu', 'să te lauzi']],
  ]);

  // =====================================================================
  // DEZVOLTARE PERSONALĂ (clasele I–II)
  // =====================================================================
  const EMOTII = [['😀', 'bucuros'], ['😢', 'trist'], ['😠', 'furios'], ['😨', 'speriat'], ['😲', 'surprins']];
  const dezvoltareEmotii = {
    id: 'dp-emotii',
    subject: 'dezvoltare',
    topic: 'Emoții',
    grades: [1, 2],
    generate(grade, rng) {
      const [emoji, name] = pick(rng, EMOTII);
      return exercise('dezvoltare', this.topic, 'Cum se simte copilul?', name, EMOTII.map((e) => e[1]), rng, emoji);
    },
  };

  const dezvoltare = bank('dezvoltare', 'dezvoltare', 'Dezvoltare personală', [
    ['12', 'Ce faci înainte de masă?', 'mă spăl pe mâini', ['mă joc cu mingea', 'mă uit la televizor', 'alerg afară'], '🧼', 'Igienă'],
    ['12', 'De câte ori pe zi ne spălăm pe dinți?', 'cel puțin de două ori', ['niciodată', 'o dată pe săptămână', 'o dată pe lună'], '🪥', 'Igienă'],
    ['12', 'La ce număr suni în caz de urgență?', '112', ['123', '999', '100'], '🚑', 'Siguranță'],
    ['12', 'Pe unde traversăm strada?', 'pe trecerea de pietoni', ['printre mașini', 'pe unde vrem', 'în fugă, pe colț'], '🚸', 'Siguranță'],
    ['12', 'La ce culoare a semaforului pentru pietoni putem traversa?', 'verde', ['roșu', 'oricare'], '🚦', 'Siguranță'],
    ['12', 'Un necunoscut îți oferă dulciuri și te cheamă cu el. Ce faci?', 'refuz și spun unui adult de încredere', ['plec cu el', 'iau dulciurile', 'nu spun nimănui'], null, 'Siguranță'],
    ['12', 'Ce porți pe cap când mergi cu bicicleta?', 'casca', ['pălăria', 'căciula', 'nimic'], '🚲', 'Siguranță'],
    ['12', 'Care alimente sunt cele mai sănătoase?', 'fructele și legumele', ['chipsurile', 'bomboanele', 'sucurile acidulate'], '🥕', 'Viață sănătoasă'],
    ['12', 'Cât ar trebui să doarmă noaptea un copil de vârsta ta?', 'aproximativ 10 ore', ['2 ore', '4 ore', '20 de ore'], '😴', 'Viață sănătoasă'],
    ['12', 'Ce spui când primești un cadou?', 'mulțumesc', ['pa', 'nu vreau', 'mai vreau unul'], '🎁', 'Politețe'],
    ['12', 'Ce spui când ai lovit din greșeală un coleg?', 'îmi pare rău', ['bine că s-a întâmplat', 'nu-mi pasă', 'nimic'], null, 'Politețe'],
    ['12', 'Ce cuvânt folosești când ceri ceva politicos?', 'te rog', ['imediat', 'dă-mi', 'vreau'], null, 'Politețe'],
    ['12', 'Un prieten este trist. Ce poți face?', 'îl întreb ce s-a întâmplat și îl consolez', ['râd de el', 'plec', 'îi spun că nu-mi pasă'], null, 'Prietenie'],
    ['12', 'Ce te ajută să te calmezi când ești furios?', 'respir adânc și număr până la 10', ['țip', 'lovesc', 'arunc lucruri'], null, 'Emoții'],
    ['12', 'Ce înseamnă să fii un prieten bun?', 'să împarți și să ajuți', ['să te cerți', 'să iei jucăriile altora', 'să nu asculți'], '🤝', 'Prietenie'],
    ['12', 'Cine te poate ajuta la școală când ai o problemă?', 'doamna sau domnul învățător', ['un străin', 'nimeni', 'un câine'], null, 'Siguranță'],
    ['12', 'Ce poți face singur dimineața?', 'să mă îmbrac', ['să conduc mașina', 'să gătesc la aragaz', 'să repar priza'], null, 'Autonomie'],
  ]);

  // =====================================================================
  // MUZICĂ ȘI MIȘCARE
  // =====================================================================
  const NOTE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];
  const muzicaNote = {
    id: 'muzica-note',
    subject: 'muzica',
    topic: 'Notele muzicale',
    grades: [1, 2, 3, 4],
    generate(grade, rng) {
      const after = rng() < 0.6;
      const i = after ? range(0, 5, rng) : range(1, 6, rng);
      const correct = NOTE[after ? i + 1 : i - 1];
      return exercise('muzica', this.topic, after ? `Ce notă urmează după „${NOTE[i]}”?` : `Ce notă este înainte de „${NOTE[i]}”?`, correct, NOTE.filter((n) => n !== NOTE[i]), rng, '🎵');
    },
  };

  const INSTR = [['🎻', 'vioara'], ['🥁', 'toba'], ['🎹', 'pianul'], ['🎺', 'trompeta'], ['🎸', 'chitara'], ['🎷', 'saxofonul']];
  const muzicaInstrumente = {
    id: 'muzica-instrumente',
    subject: 'muzica',
    topic: 'Instrumente muzicale',
    grades: [1, 2, 3, 4],
    generate(grade, rng) {
      const [emoji, name] = pick(rng, INSTR);
      return exercise('muzica', this.topic, 'Ce instrument este acesta?', name, INSTR.map((x) => x[1]), rng, emoji);
    },
  };

  const muzica = bank('muzica', 'muzica', 'Muzică', [
    ['1234', 'Câte note muzicale sunt (do, re, mi…)?', '7', ['5', '9', '10']],
    ['1234', 'Cum se cântă la tobă?', 'prin lovire', ['prin suflare', 'prin ciupirea corzilor', 'cu arcușul'], '🥁', 'Instrumente muzicale'],
    ['1234', 'La ce instrument se cântă cu arcușul?', 'vioara', ['toba', 'flautul', 'trompeta'], '🎻', 'Instrumente muzicale'],
    ['1234', 'Care instrument are clape albe și negre?', 'pianul', ['vioara', 'toba', 'chitara'], '🎹', 'Instrumente muzicale'],
    ['1234', 'Ce instrument popular românesc este format din mai multe tuburi de lungimi diferite?', 'naiul', ['vioara', 'toba', 'pianul'], null, 'Instrumente muzicale'],
    ['1234', 'Cine conduce o orchestră?', 'dirijorul', ['pilotul', 'antrenorul', 'arbitrul']],
    ['1234', 'Cum se numește un grup de copii care cântă împreună cu vocea?', 'cor', ['orchestră', 'echipă', 'trupă de teatru']],
    ['1234', 'Ce dans popular românesc se joacă în cerc, ținându-ne de mână?', 'hora', ['valsul', 'tangoul', 'baletul'], null, 'Dans'],
    ['12', 'Cum este sunetul tobei mari: înalt sau grav (gros)?', 'grav (gros)', ['înalt (subțire)'], null, 'Sunete'],
    ['12', 'Cum este ciripitul unei păsărele: înalt sau grav?', 'înalt (subțire)', ['grav (gros)'], '🐦', 'Sunete'],
    ['34', 'Pe câte linii se scriu notele muzicale (portativul)?', '5', ['3', '4', '6'], '🎼'],
    ['34', 'Ce semn se scrie la începutul portativului?', 'cheia sol', ['nota do', 'pauza', 'bara de măsură'], '🎼'],
    ['34', 'Câte pătrimi durează o doime?', '2', ['1', '3', '4']],
    ['34', 'Câte optimi durează o pătrime?', '2', ['1', '3', '4']],
    ['34', 'Cum se numește semnul care arată liniștea în muzică?', 'pauza', ['nota', 'cheia', 'portativul']],
    ['34', 'Ce compozitor român a scris „Rapsodia română”?', 'George Enescu', ['Ciprian Porumbescu', 'Mihai Eminescu', 'Ion Creangă']],
    ['34', 'Cine a compus „Balada” pentru vioară și orchestră?', 'Ciprian Porumbescu', ['George Enescu', 'Ion Creangă', 'Nicolae Grigorescu']],
    ['34', 'Ce înseamnă să cânți „forte”?', 'tare', ['încet', 'repede', 'rar']],
    ['34', 'Ce înseamnă să cânți „piano”?', 'încet', ['tare', 'repede', 'vesel']],
    ['34', 'Din ce grupă de instrumente face parte vioara?', 'instrumente cu coarde', ['instrumente de suflat', 'instrumente de percuție'], '🎻', 'Instrumente muzicale'],
    ['34', 'Din ce grupă de instrumente face parte flautul?', 'instrumente de suflat', ['instrumente cu coarde', 'instrumente de percuție'], null, 'Instrumente muzicale'],
    ['34', 'Din ce grupă de instrumente face parte toba?', 'instrumente de percuție', ['instrumente cu coarde', 'instrumente de suflat'], '🥁', 'Instrumente muzicale'],
  ]);

  // =====================================================================
  // ARTE VIZUALE ȘI ABILITĂȚI PRACTICE
  // =====================================================================
  const AMESTEC = [
    ['galben + albastru', 'verde', '🟡 + 🔵'],
    ['roșu + galben', 'portocaliu', '🔴 + 🟡'],
    ['roșu + albastru', 'violet', '🔴 + 🔵'],
    ['alb + negru', 'gri', '⚪ + ⚫'],
    ['roșu + alb', 'roz', '🔴 + ⚪'],
  ];
  const arteCulori = {
    id: 'arte-culori',
    subject: 'arte',
    topic: 'Amestecul culorilor',
    grades: [1, 2, 3, 4],
    generate(grade, rng) {
      const [mix, result, visual] = pick(rng, AMESTEC);
      return exercise('arte', this.topic, `Ce culoare obții din ${mix}?`, result, ['verde', 'portocaliu', 'violet', 'gri', 'roz', 'maro'], rng, visual);
    },
  };

  const arte = bank('arte', 'arte', 'Arte vizuale', [
    ['1234', 'Care sunt culorile primare?', 'roșu, galben, albastru', ['verde, portocaliu, violet', 'alb, negru, gri', 'roz, maro, verde'], '🎨', 'Culori'],
    ['1234', 'Ce unealtă folosește pictorul ca să întindă culoarea?', 'pensula', ['foarfeca', 'ciocanul', 'rigla'], '🖌️', 'Unelte'],
    ['1234', 'Pe ce amestecă pictorul culorile?', 'pe paletă', ['pe șevalet', 'pe ramă', 'pe pensulă'], '🎨', 'Unelte'],
    ['1234', 'Pe ce își sprijină pictorul tabloul când pictează?', 'pe șevalet', ['pe paletă', 'pe ramă', 'pe pensulă'], null, 'Unelte'],
    ['1234', 'Cum se numește lucrarea făcută din bucăți de hârtie lipite?', 'colaj', ['modelaj', 'origami', 'desen'], null, 'Tehnici'],
    ['1234', 'Ce este origami?', 'arta plierii hârtiei', ['arta modelării lutului', 'pictura pe sticlă', 'cusutul'], null, 'Tehnici'],
    ['1234', 'Din ce putem modela figurine?', 'din plastilină sau lut', ['din apă', 'din aer', 'din nisip uscat'], null, 'Tehnici'],
    ['12', 'Ce figură este aceasta?', 'triunghi', ['cerc', 'pătrat', 'dreptunghi'], '🔺', 'Forme'],
    ['12', 'Ce figură este aceasta?', 'cerc', ['triunghi', 'pătrat', 'dreptunghi'], '🟠', 'Forme'],
    ['12', 'Ce figură este aceasta?', 'pătrat', ['cerc', 'triunghi', 'romb'], '🟦', 'Forme'],
    ['234', 'Roșul este o culoare caldă sau rece?', 'caldă', ['rece'], '🔴', 'Culori'],
    ['234', 'Albastrul este o culoare caldă sau rece?', 'rece', ['caldă'], '🔵', 'Culori'],
    ['34', 'Care culori sunt reci?', 'albastru și verde', ['roșu și portocaliu', 'galben și roșu', 'portocaliu și galben'], null, 'Culori'],
    ['34', 'Ce sculptor român a creat „Coloana fără sfârșit”?', 'Constantin Brâncuși', ['Nicolae Grigorescu', 'George Enescu', 'Ion Creangă'], null, 'Artiști români'],
    ['34', 'În ce oraș se află „Poarta Sărutului” a lui Brâncuși?', 'Târgu Jiu', ['Iași', 'Constanța', 'Sibiu'], null, 'Artiști români'],
    ['34', 'Ce a fost Nicolae Grigorescu?', 'pictor', ['sculptor', 'compozitor', 'scriitor'], null, 'Artiști români'],
    ['34', 'Cum se numește pictura care înfățișează chipul unei persoane?', 'portret', ['peisaj', 'natură statică'], '🖼️', 'Genuri'],
    ['34', 'Cum se numește pictura care înfățișează natura (munți, câmpii, ape)?', 'peisaj', ['portret', 'natură statică'], '🏞️', 'Genuri'],
    ['34', 'Cum se numește pictura cu fructe, flori sau obiecte așezate pe masă?', 'natură statică', ['portret', 'peisaj'], '🍐', 'Genuri'],
  ]);

  /**
   * Mărimea textului pe butoanele de răspuns: cu cât cel mai lung cuvânt e mai lung,
   * cu atât literele sunt mai mici, ca să nu se rupă cuvintele în două.
   */
  function answerClass(text) {
    const t = String(text);
    const longest = Math.max(...t.split(/\s+/).map((w) => w.length));
    if (longest > 13 || t.length > 34) return ' t4';
    if (longest > 10 || t.length > 24) return ' t3';
    if (longest > 7 || t.length > 14) return ' t2';
    if (longest > 5 || t.length > 7) return ' t1';
    return '';
  }

  // ---------- Întrebările profesorilor și nivelul (ușor = „recapitulare” / normal / avansat) ----------
  // Platforma le pune în localStorage înainte să pornească jocul:
  //   jocuri:intrebari-profesor = {items: [...]}, jocuri:mod-intrebari = {nivel, profesor}
  const citeste = (k) => {
    try {
      return JSON.parse(localStorage.getItem(k) || 'null');
    } catch {
      return null;
    }
  };
  // acasă (aplicația familiei): fără alegerile învățătorului de pe acest dispozitiv (nivel, lecții, întrebările lui)
  const ACASA = typeof location !== 'undefined' && location.hash === '#acasa';
  // online, cele două telefoane trebuie să aleagă exact aceleași întrebări: fără memoria „le-ai mai văzut”
  const FARA_MEMORIE = ACASA && new URLSearchParams(location.search).get('mod') === 'online';
  // acasă: 🎯 nivelul potrivit pe materie (public/js/nivel-potrivit.js): ?niveluri=matematica:greu,romana:usor,
  // schimbat din mers de aplicația familiei ({type: 'jocuri:nivel', materie, nivel})
  const NIVEL_ACASA = {};
  if (ACASA && !FARA_MEMORIE) {
    for (const p of (new URLSearchParams(location.search).get('niveluri') || '').split(',')) {
      const [m, n] = p.split(':');
      if (m && n) NIVEL_ACASA[m] = n;
    }
    addEventListener('message', (e) => e.origin === location.origin && e.data?.type === 'jocuri:nivel' && e.data.materie && (NIVEL_ACASA[e.data.materie] = e.data.nivel));
  }
  function config(materie) {
    const c = ACASA ? { profesor: 'fara', nivel: NIVEL_ACASA[materie] } : citeste('jocuri:mod-intrebari') || {};
    return {
      nivel: c.nivel === 'recapitulare' || c.nivel === 'usor' ? 'recapitulare' : c.nivel === 'avansat' || c.nivel === 'greu' ? 'avansat' : 'normal',
      profesor: ['doar', 'fara'].includes(c.profesor) ? c.profesor : 'amestecat',
      lectii: Array.isArray(c.lectii) ? c.lectii.filter((x) => typeof x === 'string') : [],
    };
  }

  /** Transformă o întrebare de profesor într-un exercițiu cu variante (merge în orice joc). */
  function exercitiuProfesor(q, rng = Math.random) {
    const baza = { subject: q.subject, topic: q.topic || 'Întrebarea profesorului', prompt: q.prompt, visual: q.visual || undefined, explicatie: q.explanation || null, prof: true, kind: q.kind };
    let corect;
    let choices;
    if (q.kind === 'adevarat-fals') {
      choices = ['Adevărat', 'Fals'];
      corect = q.answer;
    } else if (q.kind === 'numar') {
      const n = Number(q.answer);
      const rele = shuffle(rng, [...new Set([n + 1, n - 1, n + 2, n - 2, n + 10, n - 10, n * 2].filter((x) => x >= 0 && x !== n))]).slice(0, 3);
      corect = String(n);
      choices = shuffle(rng, [corect, ...rele.map(String)]);
      baza.numar = n;
    } else if (q.kind === 'potrivire') {
      const toate = String(q.answer).split('\n').map((r) => [r.slice(0, r.indexOf('=')).trim(), r.slice(r.indexOf('=') + 1).trim()]).filter((p) => p[0] && p[1]);
      const perechi = shuffle(rng, toate).slice(0, config().nivel === 'recapitulare' ? 3 : 4);
      baza.potrivire = { enunt: q.prompt || 'Unește fiecare termen cu definiția lui.', coloane: ['A', 'B'], perechi };
      baza.prompt = `Ce se potrivește cu „${perechi[0][0]}”?`;
      corect = perechi[0][1];
      choices = shuffle(rng, [corect, ...shuffle(rng, toate.filter((p) => p[1] !== corect)).slice(0, 3).map((p) => p[1])]);
    } else if (q.kind === 'propozitie' || q.kind === 'silabe') {
      const piese = q.answer.split(' / ');
      const lipit = (p) => (q.kind === 'silabe' ? p.join('') : p.join(' '));
      corect = lipit(piese);
      const alte = new Set();
      for (let t = 0; t < 40 && alte.size < 3; t++) {
        const v = lipit(shuffle(rng, piese));
        if (v !== corect) alte.add(v);
      }
      choices = shuffle(rng, [corect, ...alte]);
      baza.piese = piese;
      baza.lipire = q.kind === 'silabe' ? '' : ' ';
    } else {
      corect = q.answer;
      choices = shuffle(rng, [q.answer, ...(q.wrong || [])]);
    }
    return { ...baza, choices, correctIndex: choices.indexOf(corect) };
  }

  const NAMES_ALL = ['matematica', 'romana', ...Object.keys(NAMES)];
  const PROFESOR = (citeste('jocuri:intrebari-profesor')?.items || []).filter((q) => q && NAMES_ALL.includes(q.subject) && [0, 1, 2, 3, 4].includes(q.grade));
  const generatoareProfesor = [...new Set(PROFESOR.map((q) => q.subject))].map((subject) => {
    const ale = PROFESOR.filter((q) => q.subject === subject);
    return {
      id: `prof-${subject}`,
      subject,
      topic: 'Întrebarea profesorului',
      prof: true,
      grades: [...new Set(ale.map((q) => q.grade))],
      generate(grade, rng) {
        const recap = config().nivel === 'recapitulare';
        const dinClasa = ale.filter((q) => q.grade === grade);
        const usoare = dinClasa.filter((q) => q.level === 'recapitulare');
        const normale = dinClasa.filter((q) => q.level !== 'recapitulare');
        const lista = recap ? (usoare.length ? usoare : dinClasa) : normale.length ? normale : dinClasa;
        return exercitiuProfesor(pick(rng, lista), rng);
      },
    };
  });

  /**
   * Lecțiile alese de învățător (din shared/lectii*.js): câte un generator pe lecție, plus întrebările
   * profesorilor legate de acele lecții. Fiecare lecție apare la fel de des.
   */
  function generatoareLectii(c) {
    const LC = window.JOCURI_LECTII;
    if (!LC || !c.lectii.length) return [];
    const recap = c.nivel === 'recapitulare';
    const out = [];
    for (const id of c.lectii) {
      const l = LC.gaseste(id);
      const ale = PROFESOR.filter((q) => q.lesson === id && (!recap || q.level === 'recapitulare' || !PROFESOR.some((p) => p.lesson === id && p.level === 'recapitulare')));
      if (!l && !ale.length) continue;
      const subject = l ? LC.materieJoc(l.subject) : ale[0].subject;
      const proprii = c.profesor !== 'doar' || !ale.length;
      const aleProf = c.profesor !== 'fara' && ale.length;
      out.push({
        id: `lectie-${id}`,
        subject,
        topic: l ? l.titlu : ale[0].topic || 'Lecția',
        lectie: true,
        grades: [1, 2, 3, 4],
        generate(_grade, rng) {
          // întrebările profesorului apar proporțional cu numărul lor (cel puțin una din patru)
          const pondere = l ? Math.max(0.25, ale.length / (ale.length + (l.items ? l.items.length : 10))) : 1;
          if (aleProf && (!l || !proprii || rng() < pondere)) return { ...exercitiuProfesor(pick(rng, ale), rng), lectie: id };
          return LC.exercitiu(l, rng, recap, c.nivel === 'avansat');
        },
      });
    }
    return out;
  }

  /** Ce generatoare se folosesc pentru clasa și materiile alese, după nivel și întrebările profesorilor. */
  function filtreaza(lista, grade, subjects) {
    const c = config();
    const lectii = generatoareLectii(c);
    if (lectii.length) return lectii;
    const recap = c.nivel === 'recapitulare';
    const avans = c.nivel === 'avansat';
    const prof = lista.filter((g) => g.prof && subjects.includes(g.subject) && g.grades.includes(grade));
    // la avansat intră și întrebările clasei următoare (pentru clasa a IV-a rămân cele de a IV-a, generate mai greu)
    window.JOCURI_BANCA_LECTII?.pregatesteClasa(grade);
    const nv = (g) => (ACASA ? config(g.subject).nivel : c.nivel); // acasă, nivelul e pe materie
    const proprii = lista.filter((g) => !g.prof && subjects.includes(g.subject) && (g.banca ? g.grades.includes(grade) : g.grades.includes(grade) || ((ACASA ? nv(g) === 'recapitulare' : recap) && g.grades.includes(grade - 1)) || ((ACASA ? nv(g) === 'avansat' : avans) && g.grades.includes(grade + 1))));
    // banca mare a lecțiilor (când are lecții aduse pentru clasa asta): cam o treime din întrebările materiei
    for (const b of proprii.filter((g) => g.banca)) {
      const k = Math.round(proprii.filter((g) => g.subject === b.subject && !g.banca).length / 2);
      for (let i = 1; i < k; i++) proprii.push(b);
    }
    if (c.profesor === 'doar' && prof.length) return prof;
    if (c.profesor === 'fara') return proprii;
    // amestecate: întrebările profesorului apar cam la fel de des ca toate celelalte din materia lor
    const out = [...proprii];
    for (const p of prof) {
      const k = Math.max(1, proprii.filter((g) => g.subject === p.subject).length);
      for (let i = 0; i < k; i++) out.push(p);
    }
    return out;
  }
  /** Ușor: exercițiile se generează ca pentru clasa anterioară; avansat: ca pentru clasa următoare (unde există). */
  function clasaPentru(gen, grade) {
    const nivel = config(gen.subject).nivel;
    if (gen.prof || gen.lectie || gen.banca || nivel === 'normal') return grade;
    const alta = nivel === 'recapitulare' ? grade - 1 : grade + 1;
    return gen.grades.includes(alta) ? alta : grade;
  }

  // ---------- Memoria anti-repetare (comună tuturor jocurilor, păstrată între jocuri) ----------
  const CHEIE_VAZUTE = 'jocuri:vazute';
  const MAX_VAZUTE = 1500;
  const vazuteLista = (() => {
    const l = citeste(CHEIE_VAZUTE);
    return Array.isArray(l) ? l.slice(-MAX_VAZUTE) : [];
  })();
  const vazuteSet = new Set(vazuteLista);
  let scriere = null;
  /** A mai apărut întrebarea de curând (în acest joc sau în jocurile anterioare)? */
  const vazut = (cheie) => !FARA_MEMORIE && vazuteSet.has(cheie);
  function marcheaza(cheie) {
    if (FARA_MEMORIE) return;
    if (vazuteSet.has(cheie)) {
      const i = vazuteLista.indexOf(cheie);
      if (i >= 0) vazuteLista.splice(i, 1);
    }
    vazuteSet.add(cheie);
    vazuteLista.push(cheie);
    while (vazuteLista.length > MAX_VAZUTE) vazuteSet.delete(vazuteLista.shift());
    clearTimeout(scriere);
    scriere = setTimeout(() => {
      try {
        localStorage.setItem(CHEIE_VAZUTE, JSON.stringify(vazuteLista));
      } catch {}
    }, 400);
  }

  const BANCA = window.JOCURI_BANCA ? window.JOCURI_BANCA.generatoare : [];

  // 🕯️ Școala a oprit sărbătorile religioase (⚙️ Setările școlii; aceeași listă de cuvinte ca în js/sarbatori.js):
  // la școală nu mai punem întrebări despre Paște, Crăciun, colinde. Acasă (#acasa) se vede tot.
  const RELIGIOS = /Pa[șş]t[eiu]|Crăciun|Hristos|\bI?isus\b|[Îî]nvier|a înviat|Nașterea Domnului|\bFlorii(le|lor)?\b|Bobotez|Rusalii|(Sfânt(ul|a)|Sf\.) ?(Nicolae|Andrei|Maria|Gheorghe|Ilie|Ioan|Dumitru|Mihail|Vasile)|Moș Nicolae|[Cc]olind|Steaua sus răsare|Buna Vestire|Maicii Domnului|Dumnezeu|Bibli[ae]|biblic|Ignat|ouă roșii|oul roșu|Christmas|Easter|Santa Claus|Navidad|Pascua|Natale|Pasqua|Weihnacht|Ostern|Noël/;
  const FARA_SARBATORI = (() => {
    try {
      return !ACASA && localStorage.getItem('jocuri:fara-sarbatori') === '1';
    } catch {
      return false;
    }
  })();
  const textul = (ex) => [ex?.visual, ex?.prompt, ...(ex?.choices || []), ex?.explicatie, ex?.topic, ...(ex?.potrivire?.perechi || []).flat(), ...(ex?.vorbire || [])].filter((x) => typeof x === 'string').join(' \n ');
  /** O întrebare pe care școala nu vrea s-o vadă (sărbătorile religioase oprite). */
  const ascuns = (ex) => FARA_SARBATORI && !!ex && RELIGIOS.test(textul(ex));

  window.JOCURI_MATERII = {
    answerClass,
    vazut,
    marcheaza,
    ascuns,
    RELIGIOS,
    names: NAMES,
    config,
    filtreaza,
    clasaPentru,
    exercitiuProfesor,
    intrebariProfesor: PROFESOR,
    generators: [
      ...generatoareProfesor,
      ...BANCA,
      mateCeas,
      mateTransformari,
      matePerimetru,
      mateMasurari,
      mateFiguri,
      roVocale,
      roExtra,
      stiinte,
      engleza,
      istorie,
      geografie,
      civica,
      dezvoltareEmotii,
      dezvoltare,
      muzicaNote,
      muzicaInstrumente,
      muzica,
      arteCulori,
      arte,
    ],
  };
})();
