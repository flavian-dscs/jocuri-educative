// 🎲 Jocul grupei: tema anuală „Cine și cum planifică/organizează o activitate?”. 8 întrebări pe zi, pe aceleași subiecte ca „Ideea zilei”.
// Le citește educatoarea; copiii răspund atingând imaginile, cu degetul mare sau cu o mișcare. Texte originale.
export const JOCURI = {
  // 🚗 Cum călătorim
  'transport': [
    // luni: mașina, autobuzul, centura
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este mașina?', variante: [{ emoji: '🚗', nume: 'mașina' }, { emoji: '🍎', nume: 'mărul' }], corect: 0, indiciu: 'Are patru roți și merge pe drum.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce e mare și duce mulți oameni?', variante: [{ emoji: '🛴', nume: 'trotineta' }, { emoji: '🚌', nume: 'autobuzul' }], corect: 1, indiciu: 'Are multe scaune și un șofer.' },
      { fel: 'alege', nivel: 2, intrebare: 'La ce culoare oprește șoferul?', variante: [{ emoji: '🟢', nume: 'la verde' }, { emoji: '🔴', nume: 'la roșu' }, { emoji: '🔵', nume: 'la albastru' }], corect: 1, indiciu: 'E culoarea căpșunii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde așteptăm autobuzul?', variante: [{ emoji: '🛁', nume: 'în cadă' }, { emoji: '🌳', nume: 'în copac' }, { emoji: '🚏', nume: 'la stație' }], corect: 2, indiciu: 'Acolo oprește autobuzul, ca să urce oamenii.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Centura te ține bine în mașină.', corect: true, indiciu: 'Centura te ține ca o îmbrățișare.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește?', variante: [{ emoji: '🚗', nume: 'mașina' }, { emoji: '🚌', nume: 'autobuzul' }, { emoji: '🚕', nume: 'taxiul' }, { emoji: '🍌', nume: 'banana' }], corect: 3, indiciu: 'Trei merg pe drum. Una se mănâncă.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte autobuze vedeți?', arata: '🚌🚌🚌🚌🚌', raspuns: 5 },
      { fel: 'misca', emoji: '🚗', text: 'Țineți un volan imaginar și conduceți pe loc: brrrum! La „roșu”, stați!' },
    ],
    // marți: trenul, vagoanele, șinele, gara
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este trenul?', variante: [{ emoji: '🚲', nume: 'bicicleta' }, { emoji: '🚂', nume: 'trenul' }], corect: 1, indiciu: 'Face tu-tuu și are vagoane.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde urcăm în tren?', variante: [{ emoji: '🚉', nume: 'la gară' }, { emoji: '🏖️', nume: 'pe plajă' }], corect: 0, indiciu: 'Acolo oprește trenul și urcă oamenii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce stă în fața trenului și trage vagoanele?', variante: [{ emoji: '🚂', nume: 'locomotiva' }, { emoji: '🚃', nume: 'vagonul' }, { emoji: '🛤️', nume: 'șina' }], corect: 0, indiciu: 'E prima, în față, și le trage pe toate.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce are trenul multe, legate unul de altul?', variante: [{ emoji: '🎈', nume: 'baloane' }, { emoji: '🚃', nume: 'vagoane' }, { emoji: '🍎', nume: 'mere' }], corect: 1, indiciu: 'În ele stau oamenii care călătoresc.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Trenul zboară pe cer, ca o pasăre!', corect: false, indiciu: 'Trenul merge pe șine, jos, pe pământ.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu același sunet ca „tren”?', variante: [{ emoji: '🐭', nume: 'șoricelul' }, { emoji: '🥁', nume: 'toba' }, { emoji: '🍐', nume: 'para' }], corect: 1, indiciu: 'Ascultați primul sunet: t-t-tren.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte vagoane are trenul?', arata: '🚃🚃🚃🚃🚃🚃🚃', raspuns: 7 },
      { fel: 'misca', emoji: '🚂', text: 'Fiți trenul: mișcați brațele ca roțile și spuneți tu-tuu, pe loc!' },
    ],
    // miercuri: barca, vaporul, plutește
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este barca?', variante: [{ emoji: '🚗', nume: 'mașina' }, { emoji: '⛵', nume: 'barca' }], corect: 1, indiciu: 'Are o pânză și stă pe apă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Pe unde merge vaporul?', variante: [{ emoji: '🌊', nume: 'pe apă' }, { emoji: '🏔️', nume: 'pe munte' }], corect: 0, indiciu: 'Merge pe mare sau pe râu.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce purtăm în barcă, ca să fim în siguranță?', variante: [{ emoji: '👑', nume: 'o coroană' }, { emoji: '🦺', nume: 'o vestă de salvare' }, { emoji: '🧦', nume: 'o șosetă' }], corect: 1, indiciu: 'O punem pe piept și ne ține deasupra apei.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce plutește în cadă?', variante: [{ emoji: '🔨', nume: 'ciocanul' }, { emoji: '⚓', nume: 'ancora' }, { emoji: '🦆', nume: 'rățușca de cauciuc' }], corect: 2, indiciu: 'E o jucărie ușoară, galbenă.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Frunza plutește pe apă.', corect: true, indiciu: 'Frunza e ușoară și stă deasupra apei.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care este cel mai mare?', variante: [{ emoji: '🦆', nume: 'rața' }, { emoji: '⛵', nume: 'barca cu pânze' }, { emoji: '🚢', nume: 'vaporul' }], corect: 2, indiciu: 'Vaporul e o barcă foarte mare.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte bărci vedeți pe apă?', arata: '⛵⛵⛵', raspuns: 3 },
      { fel: 'misca', emoji: '🌊', text: 'Vâsliți pe loc cu brațele: unu, doi, unu, doi!' },
    ],
    // joi: avionul, aripile, pilotul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este avionul?', variante: [{ emoji: '✈️', nume: 'avionul' }, { emoji: '🚲', nume: 'bicicleta' }], corect: 0, indiciu: 'Are aripi mari și zboară.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde zboară avionul?', variante: [{ emoji: '🌊', nume: 'sub apă' }, { emoji: '☁️', nume: 'sus, pe cer' }], corect: 1, indiciu: 'Acolo sunt norii.' },
      { fel: 'alege', nivel: 2, intrebare: 'De unde pleacă avionul?', variante: [{ emoji: '🏠', nume: 'de pe acoperiș' }, { emoji: '🛫', nume: 'de pe pistă' }, { emoji: '🚉', nume: 'din gară' }], corect: 1, indiciu: 'E un drum lung și drept, la aeroport.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce mai zboară pe cer?', variante: [{ emoji: '🚜', nume: 'tractorul' }, { emoji: '🚤', nume: 'barca cu motor' }, { emoji: '🚁', nume: 'elicopterul' }], corect: 2, indiciu: 'Are o elice mare deasupra.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Avionul bate din aripi, ca o rață!', corect: false, indiciu: 'Aripile avionului stau drepte. Motoarele îl împing.' },
      { fel: 'alege', nivel: 3, intrebare: 'Avionul merge foarte repede pe pistă. Ce urmează?', variante: [{ emoji: '🛏️', nume: 'se culcă' }, { emoji: '🛫', nume: 'se ridică în aer' }, { emoji: '🚿', nume: 'face duș' }], corect: 1, indiciu: 'Aerul de pe lângă aripi îl ridică.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte avioane pleacă azi?', arata: '🛫🛫🛫🛫', raspuns: 4 },
      { fel: 'misca', emoji: '✈️', text: 'Desfaceți brațele ca aripile și zburați încet, pe loc!' },
    ],
    // vineri: recapitulare (drum, șine, apă, aer)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce merge pe șine?', variante: [{ emoji: '⛵', nume: 'barca' }, { emoji: '🚂', nume: 'trenul' }], corect: 1, indiciu: 'Face tu-tuu și are vagoane.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce zboară sus, pe cer?', variante: [{ emoji: '✈️', nume: 'avionul' }, { emoji: '🚌', nume: 'autobuzul' }], corect: 0, indiciu: 'Are aripi mari.' },
      { fel: 'alege', nivel: 2, intrebare: 'Pe unde merge vaporul?', variante: [{ emoji: '🛤️', nume: 'pe șine' }, { emoji: '🌊', nume: 'pe apă' }, { emoji: '☁️', nume: 'prin nori' }], corect: 1, indiciu: 'Vaporul plutește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Pe unde merge mașina?', variante: [{ emoji: '🌊', nume: 'pe apă' }, { emoji: '☁️', nume: 'prin nori' }, { emoji: '🛣️', nume: 'pe drum' }], corect: 2, indiciu: 'Merge pe roți, pe asfalt.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Barca merge pe șine, ca trenul!', corect: false, indiciu: 'Barca plutește pe apă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește?', variante: [{ emoji: '🚂', nume: 'trenul' }, { emoji: '🛋️', nume: 'canapeaua' }, { emoji: '✈️', nume: 'avionul' }, { emoji: '⛵', nume: 'barca' }], corect: 1, indiciu: 'Trei ne duc departe. Pe una doar stăm.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte mașini vedeți?', arata: '🚗🚗🚗🚗🚗🚗🚗🚗', raspuns: 8 },
      { fel: 'misca', emoji: '🚦', text: 'Când spun „verde”, mergeți pe loc. Când spun „roșu”, stați!' },
    ],
  ],

  // 🏫 La grădiniță
  'la-gradinita': [
    // luni: colegii și educatoarea
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde ne jucăm cu colegii, în timpul zilei?', variante: [{ emoji: '🏫', nume: 'la grădiniță' }, { emoji: '🌙', nume: 'pe lună' }], corect: 0, indiciu: 'Acolo suntem acum.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine ne așteaptă la ușa grupei?', variante: [{ emoji: '🐊', nume: 'crocodilul' }, { emoji: '👩‍🏫', nume: 'educatoarea' }], corect: 1, indiciu: 'Ne spune „Bună dimineața!” și se joacă cu noi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce spunem dimineața, când ajungem?', variante: [{ emoji: '🌙', nume: '„Noapte bună!”' }, { emoji: '🎂', nume: '„La mulți ani!”' }, { emoji: '🌅', nume: '„Bună dimineața!”' }], corect: 2, indiciu: 'Spunem asta când răsare soarele.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine ne gătește masa la grădiniță?', variante: [{ emoji: '🚒', nume: 'pompierul' }, { emoji: '🍳', nume: 'bucătarul' }, { emoji: '📮', nume: 'poștașul' }], corect: 1, indiciu: 'Lucrează la bucătărie, cu oale și tigăi.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Colegii mei sunt copiii din grupa mea.', corect: true, indiciu: 'Copiii din grupă sunt colegii noștri.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu același sunet ca „coleg”?', variante: [{ emoji: '🍎', nume: 'mărul' }, { emoji: '🏠', nume: 'casa' }, { emoji: '🌞', nume: 'soarele' }], corect: 1, indiciu: 'Ascultați primul sunet: c-c-coleg.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți copii stau în cerc?', arata: '🧒🧒🧒🧒🧒🧒', raspuns: 6 },
      { fel: 'misca', emoji: '👋', text: 'Faceți cu mâna colegilor și spuneți tare: „Bună dimineața!”' },
    ],
    // marți: vorbim pe rând, ascultăm
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce ascultăm?', variante: [{ emoji: '👃', nume: 'cu nasul' }, { emoji: '👂', nume: 'cu urechile' }], corect: 1, indiciu: 'Le avem de o parte și de alta a capului.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce facem când vrem să spunem ceva?', variante: [{ emoji: '✋', nume: 'ridicăm mâna' }, { emoji: '📢', nume: 'strigăm tare' }], corect: 0, indiciu: 'Arătăm, în liniște, că vrem să vorbim.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum arăți că asculți?', variante: [{ emoji: '🙈', nume: 'îmi acopăr ochii' }, { emoji: '💤', nume: 'dorm' }, { emoji: '👀', nume: 'mă uit la cel care vorbește' }], corect: 2, indiciu: 'Ochii tăi privesc spre cel care vorbește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne spune cum ne purtăm împreună?', variante: [{ emoji: '🎈', nume: 'balonul' }, { emoji: '📋', nume: 'regula' }, { emoji: '🍪', nume: 'biscuitul' }], corect: 1, indiciu: 'Grupa noastră are mai multe.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Când vorbește colegul, eu cânt cât mai tare!', corect: false, indiciu: 'Când vorbește colegul, ascultăm și așteptăm.' },
      { fel: 'alege', nivel: 3, intrebare: 'Colegul a terminat de vorbit. Ce urmează?', variante: [{ emoji: '😴', nume: 'mă culc' }, { emoji: '🗣️', nume: 'e rândul meu să spun' }, { emoji: '🏃', nume: 'fug din sală' }], corect: 1, indiciu: 'Fiecare vorbește pe rând.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte mâini sunt ridicate?', arata: '✋✋', raspuns: 2 },
      { fel: 'misca', emoji: '🤫', text: 'Jocul liniștii: stați nemișcați și ascultați. Ce auziți?' },
    ],
    // miercuri: ordinea, jucăriile la locul lor
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde punem cărțile după citit?', variante: [{ emoji: '🌳', nume: 'în copac' }, { emoji: '📚', nume: 'pe raft' }], corect: 1, indiciu: 'Stau acolo una lângă alta.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce facem după joacă?', variante: [{ emoji: '🧺', nume: 'strângem jucăriile' }, { emoji: '🎉', nume: 'aruncăm jucăriile' }], corect: 0, indiciu: 'Fiecare jucărie merge la locul ei.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde e locul creioanelor?', variante: [{ emoji: '🧦', nume: 'în șosetă' }, { emoji: '✏️', nume: 'în penar' }, { emoji: '🥣', nume: 'în castron' }], corect: 1, indiciu: 'E o cutiuță cu fermoar.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum terminăm repede de strâns?', variante: [{ emoji: '🤝', nume: 'strângem împreună' }, { emoji: '😴', nume: 'dormim' }, { emoji: '📺', nume: 'ne uităm la televizor' }], corect: 0, indiciu: 'Toți ajută, puțin câte puțin.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Cuburile stau în frigider, lângă lapte!', corect: false, indiciu: 'Cuburile stau în cutia lor, pe raft.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce punem jucăria la locul ei?', variante: [{ emoji: '🌧️', nume: 'ca să plouă' }, { emoji: '🎵', nume: 'ca să cânte singură' }, { emoji: '🔍', nume: 'ca s-o găsim ușor' }], corect: 2, indiciu: 'Data viitoare știm unde e.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți ursuleți punem pe raft?', arata: '🧸🧸🧸🧸🧸', raspuns: 5 },
      { fel: 'misca', emoji: '🧹', text: 'Strângem pe loc: ne aplecăm, luăm, punem sus! Încă o dată!' },
    ],
    // joi: programul zilei
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce facem la masă?', variante: [{ emoji: '🛁', nume: 'facem baie' }, { emoji: '🍲', nume: 'mâncăm' }], corect: 1, indiciu: 'Folosim lingura și farfuria.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce desenăm la activități?', variante: [{ emoji: '🖍️', nume: 'cu creioane colorate' }, { emoji: '🥄', nume: 'cu lingura' }], corect: 0, indiciu: 'Au multe culori.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem întâi, când ajungem la grădiniță?', variante: [{ emoji: '🏠', nume: 'mergem acasă' }, { emoji: '👋', nume: 'ne salutăm' }, { emoji: '🍽️', nume: 'mâncăm de prânz' }], corect: 1, indiciu: 'Spunem „Bună dimineața!”.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne arată ce urmează în zi?', variante: [{ emoji: '📅', nume: 'programul' }, { emoji: '🎈', nume: 'balonul' }, { emoji: '🍦', nume: 'înghețata' }], corect: 0, indiciu: 'Ne spune ce facem întâi și ce facem apoi.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'La grădiniță, ziua are un program.', corect: true, indiciu: 'Știm mereu ce urmează.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce vine întâi în zi?', variante: [{ emoji: '🏠', nume: 'plecarea acasă' }, { emoji: '🍲', nume: 'masa de prânz' }, { emoji: '👋', nume: 'sosirea' }], corect: 2, indiciu: 'Întâi ajungem la grădiniță.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte mere sunt la gustare?', arata: '🍎🍎🍎🍎🍎🍎🍎', raspuns: 7 },
      { fel: 'misca', emoji: '⏰', text: 'Arătați ziua: ne trezim, ne spălăm, mâncăm, ne jucăm!' },
    ],
    // vineri: recapitulare (colegi, reguli, ordine, program)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce ridicăm când vrem să vorbim?', variante: [{ emoji: '✋', nume: 'mâna' }, { emoji: '🦶', nume: 'piciorul' }], corect: 0, indiciu: 'O ridicăm sus, spre tavan.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde stau jucăriile după joacă?', variante: [{ emoji: '🌧️', nume: 'afară, în ploaie' }, { emoji: '📦', nume: 'la locul lor' }], corect: 1, indiciu: 'Fiecare jucărie are locul ei.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem când vorbește educatoarea?', variante: [{ emoji: '🥁', nume: 'batem toba' }, { emoji: '👂', nume: 'ascultăm' }, { emoji: '🎤', nume: 'cântăm tare' }], corect: 1, indiciu: 'Folosim urechile și stăm liniștiți.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem după masa de prânz?', variante: [{ emoji: '⚽', nume: 'ne jucăm' }, { emoji: '🌅', nume: 'ne trezim' }, { emoji: '🏫', nume: 'sosim la grădiniță' }], corect: 0, indiciu: 'Afară sau în sală, cu jucăriile.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'La grădiniță vorbim toți deodată, cât mai tare!', corect: false, indiciu: 'Vorbim pe rând și ne ascultăm.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește în sala grupei?', variante: [{ emoji: '📚', nume: 'cărțile' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '🐊', nume: 'crocodilul' }, { emoji: '🖍️', nume: 'creioanele' }], corect: 2, indiciu: 'Unul trăiește în râuri, departe.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte cărți sunt pe raft?', arata: '📕📕📕', raspuns: 3 },
      { fel: 'misca', emoji: '👏', text: 'Bateți din palme pentru grupa noastră: unu, doi, trei!' },
    ],
  ],

  // 🎉 Pregătim o petrecere
  'petrecerea': [
    // luni: planul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce ne trebuie la o petrecere?', variante: [{ emoji: '🧽', nume: 'buretele de vase' }, { emoji: '🎈', nume: 'baloanele' }], corect: 1, indiciu: 'Sunt colorate și le umflăm.' },
      { fel: 'alege', nivel: 1, intrebare: 'Pe ce scriem planul?', variante: [{ emoji: '📝', nume: 'pe hârtie' }, { emoji: '🌊', nume: 'pe apă' }], corect: 0, indiciu: 'Pe o foaie, cu creionul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem întâi, când pregătim o petrecere?', variante: [{ emoji: '💃', nume: 'dansăm' }, { emoji: '🤔', nume: 'ne gândim ce ne trebuie' }, { emoji: '🧹', nume: 'măturăm' }], corect: 1, indiciu: 'Întâi ne gândim, apoi facem.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce poate face un copil pentru petrecere?', variante: [{ emoji: '🚗', nume: 'conduce mașina' }, { emoji: '🏗️', nume: 'ridică o casă' }, { emoji: '🥤', nume: 'așază paharele' }], corect: 2, indiciu: 'E ușor și ajută la masă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Un plan ne ajută să nu uităm nimic.', corect: true, indiciu: 'Planul ne spune ce facem și în ce ordine.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește la petrecere?', variante: [{ emoji: '🎂', nume: 'tortul' }, { emoji: '🚜', nume: 'tractorul' }, { emoji: '🎈', nume: 'balonul' }, { emoji: '🎁', nume: 'cadoul' }], corect: 1, indiciu: 'Unul lucrează pe câmp.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte baloane avem pentru petrecere?', arata: '🎈🎈🎈🎈', raspuns: 4 },
      { fel: 'misca', emoji: '🎈', text: 'Umflați un balon imaginar: suflați, suflați! Acum săriți o dată: poc!' },
    ],
    // marți: invitația
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este invitația?', variante: [{ emoji: '🍕', nume: 'felia de pizza' }, { emoji: '✉️', nume: 'invitația' }], corect: 1, indiciu: 'E un bilețel într-un plic.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce desenăm pe o invitație de petrecere?', variante: [{ emoji: '🎈', nume: 'un balon' }, { emoji: '🗑️', nume: 'un coș de gunoi' }], corect: 0, indiciu: 'E vesel și colorat.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce scriem pe invitație?', variante: [{ emoji: '🦷', nume: 'câți dinți avem' }, { emoji: '📅', nume: 'ziua și locul' }, { emoji: '🌧️', nume: 'cât a plouat' }], corect: 1, indiciu: 'Așa știu prietenii când și unde să vină.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum invităm pe cineva, cu vorba?', variante: [{ emoji: '😊', nume: '„Te invit la noi!”' }, { emoji: '🙊', nume: '„Nu spun nimic.”' }, { emoji: '😴', nume: '„Mă duc la somn.”' }], corect: 0, indiciu: 'Îi spunem cu drag să vină.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Invitația se mănâncă, ca un biscuit!', corect: false, indiciu: 'Invitația e un bilețel pentru prieteni.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu același sunet ca „invitație”?', variante: [{ emoji: '🐻', nume: 'ursul' }, { emoji: '🍐', nume: 'para' }, { emoji: '🏝️', nume: 'insula' }], corect: 2, indiciu: 'Ascultați primul sunet: i-i-invitație.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte invitații trimitem prietenilor?', arata: '💌💌💌💌💌💌💌💌', raspuns: 8 },
      { fel: 'misca', emoji: '✉️', text: 'Duceți o invitație imaginară: mergeți pe vârfuri, pe loc!' },
    ],
    // miercuri: gazdele pregătesc masa și jocurile
    [
      { fel: 'alege', nivel: 1, intrebare: 'Din ce bem suc la petrecere?', variante: [{ emoji: '👟', nume: 'din pantof' }, { emoji: '🥤', nume: 'din pahar' }], corect: 1, indiciu: 'Îl ținem în mână și sorbim.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce mâncăm tortul?', variante: [{ emoji: '🥄', nume: 'cu lingurița' }, { emoji: '🔨', nume: 'cu ciocanul' }], corect: 0, indiciu: 'E mică și o folosim la masă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numesc cei care fac petrecerea?', variante: [{ emoji: '🐝', nume: 'albinele' }, { emoji: '🏠', nume: 'gazdele' }, { emoji: '🚌', nume: 'șoferii' }], corect: 1, indiciu: 'Ei îi primesc pe oaspeți la ei.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce pregătim pentru toți oaspeții?', variante: [{ emoji: '🛁', nume: 'o cadă cu apă' }, { emoji: '🧦', nume: 'o șosetă' }, { emoji: '🎲', nume: 'un joc' }], corect: 2, indiciu: 'Ne jucăm toți împreună.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Când lucrăm împreună, totul e gata mai repede.', corect: true, indiciu: 'Fiecare face o parte și terminăm repede.' },
      { fel: 'alege', nivel: 3, intrebare: 'Vin trei oaspeți. Câte farfurii punem?', variante: [{ emoji: '🔟', nume: 'zece farfurii' }, { emoji: '2️⃣', nume: 'două farfurii' }, { emoji: '3️⃣', nume: 'trei farfurii' }], corect: 2, indiciu: 'Câte o farfurie pentru fiecare oaspete.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte torturi sunt pe masă?', arata: '🎂', raspuns: 1 },
      { fel: 'misca', emoji: '🎶', text: 'Dansați pe loc, ca la petrecere! Când se oprește muzica, stați!' },
    ],
    // joi: ordinea după petrecere, reciclarea
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce măturăm?', variante: [{ emoji: '🧹', nume: 'cu mătura' }, { emoji: '🍌', nume: 'cu banana' }], corect: 0, indiciu: 'Are o coadă lungă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde aruncăm hârtiile?', variante: [{ emoji: '🛋️', nume: 'sub canapea' }, { emoji: '🗑️', nume: 'la coș' }], corect: 1, indiciu: 'Are un capac și stă în colț.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde ducem farfuriile, după petrecere?', variante: [{ emoji: '🛏️', nume: 'în pat' }, { emoji: '🍳', nume: 'la bucătărie' }, { emoji: '🌳', nume: 'în curte' }], corect: 1, indiciu: 'Acolo se spală vasele.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem cu hârtia veche?', variante: [{ emoji: '🍽️', nume: 'o mâncăm' }, { emoji: '🧦', nume: 'o purtăm' }, { emoji: '♻️', nume: 'o reciclăm' }], corect: 2, indiciu: 'Din ea se face hârtie nouă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Farfuriile murdare dorm în pat, sub pătură!', corect: false, indiciu: 'Farfuriile merg la bucătărie.' },
      { fel: 'alege', nivel: 3, intrebare: 'În ce coș merge paharul de plastic gol?', variante: [{ emoji: '📰', nume: 'coșul pentru hârtie' }, { emoji: '🍎', nume: 'coșul cu fructe' }, { emoji: '🥤', nume: 'coșul pentru plastic' }, { emoji: '🧸', nume: 'coșul cu jucării' }], corect: 2, indiciu: 'Paharul e din plastic.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte pahare strângem de pe masă?', arata: '🥤🥤🥤🥤🥤🥤', raspuns: 6 },
      { fel: 'misca', emoji: '🧹', text: 'Măturați pe loc cu o mătură imaginară: stânga, dreapta!' },
    ],
    // vineri: recapitulare (plan, invitație, gazde, ordine)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce mâncăm la petrecere?', variante: [{ emoji: '🧼', nume: 'săpunul' }, { emoji: '🎂', nume: 'tortul' }], corect: 1, indiciu: 'E dulce și are lumânări.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce primește un prieten, ca să vină la noi?', variante: [{ emoji: '✉️', nume: 'o invitație' }, { emoji: '🍂', nume: 'o frunză' }], corect: 0, indiciu: 'E un bilețel cu ziua și locul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem întâi?', variante: [{ emoji: '🧹', nume: 'strângem' }, { emoji: '📝', nume: 'facem planul' }, { emoji: '🎉', nume: 'facem petrecerea' }], corect: 1, indiciu: 'Întâi ne gândim ce ne trebuie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine pregătește petrecerea pentru oaspeți?', variante: [{ emoji: '🦁', nume: 'leii' }, { emoji: '🐧', nume: 'pinguinii' }, { emoji: '🏠', nume: 'gazdele' }], corect: 2, indiciu: 'Ei fac petrecerea la ei.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'O petrecere se pregătește împreună, cu un plan.', corect: true, indiciu: 'Ne ajutăm unii pe alții.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem la sfârșit de tot?', variante: [{ emoji: '📝', nume: 'planul' }, { emoji: '✉️', nume: 'invitațiile' }, { emoji: '🧹', nume: 'strângem împreună' }, { emoji: '🎉', nume: 'petrecerea' }], corect: 2, indiciu: 'După petrecere, facem ordine.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte cadouri vedeți?', arata: '🎁🎁🎁🎁🎁🎁🎁🎁🎁', raspuns: 9 },
      { fel: 'misca', emoji: '🎉', text: 'Când spun „surpriză”, săriți o dată și ridicați brațele!' },
    ],
  ],

  // 🕐 Ziua, săptămâna, anotimpurile
  'timpul': [
    // luni: dimineața, prânzul, seara
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce vedem noaptea pe cer?', variante: [{ emoji: '☀️', nume: 'soarele' }, { emoji: '🌙', nume: 'luna' }], corect: 1, indiciu: 'Strălucește pe cerul întunecat.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce facem seara?', variante: [{ emoji: '🛁', nume: 'facem baie' }, { emoji: '🌅', nume: 'ne trezim' }], corect: 0, indiciu: 'Ne pregătim de somn.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește masa de dimineață?', variante: [{ emoji: '🌙', nume: 'cina' }, { emoji: '🥣', nume: 'micul dejun' }, { emoji: '🍲', nume: 'prânzul' }], corect: 1, indiciu: 'O mâncăm imediat după ce ne trezim.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde e soarele la prânz?', variante: [{ emoji: '☀️', nume: 'sus, pe cer' }, { emoji: '🌊', nume: 'în mare' }, { emoji: '🛏️', nume: 'sub pat' }], corect: 0, indiciu: 'Uitați-vă în sus, pe fereastră.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Dimineața ne spălăm pe dinți.', corect: true, indiciu: 'Ne spălăm dimineața, după ce ne trezim.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem întâi, dimineața?', variante: [{ emoji: '🥣', nume: 'mâncăm' }, { emoji: '🛁', nume: 'facem baie de seară' }, { emoji: '🌅', nume: 'ne trezim' }], corect: 2, indiciu: 'Întâi deschidem ochii.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte stele strălucesc pe cer?', arata: '⭐⭐⭐', raspuns: 3 },
      { fel: 'misca', emoji: '🌅', text: 'Ghemuiți-vă ca soarele ascuns noaptea. Ridicați-vă încet: răsare!' },
    ],
    // marți: săptămâna are șapte zile
    [
      { fel: 'alege', nivel: 1, intrebare: 'În ce zi mergem la grădiniță?', variante: [{ emoji: '🏫', nume: 'luni' }, { emoji: '🏠', nume: 'duminică' }], corect: 0, indiciu: 'E prima zi din săptămână.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce zi vine după luni?', variante: [{ emoji: '🌞', nume: 'duminică' }, { emoji: '📅', nume: 'marți' }], corect: 1, indiciu: 'Luni, apoi m-m-…' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce zi vine după duminică?', variante: [{ emoji: '🌙', nume: 'seara' }, { emoji: '📅', nume: 'luni' }, { emoji: '🍂', nume: 'toamna' }], corect: 1, indiciu: 'Săptămâna o ia de la capăt.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când stăm acasă, de obicei?', variante: [{ emoji: '🏫', nume: 'luni și marți' }, { emoji: '🎒', nume: 'miercuri și joi' }, { emoji: '🏠', nume: 'sâmbăta și duminica' }], corect: 2, indiciu: 'Sunt ultimele zile din săptămână.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Săptămâna are o sută de zile!', corect: false, indiciu: 'Săptămâna are șapte zile.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce zi lipsește? Luni, marți, …, joi.', variante: [{ emoji: '3️⃣', nume: 'miercuri' }, { emoji: '5️⃣', nume: 'vineri' }, { emoji: '7️⃣', nume: 'duminică' }], corect: 0, indiciu: 'Vine imediat după marți.' },
      { fel: 'numara', nivel: 3, intrebare: 'Fiecare soare e o zi. Câte zile are săptămâna?', arata: '🌞🌞🌞🌞🌞🌞🌞', raspuns: 7 },
      { fel: 'misca', emoji: '📅', text: 'Spuneți zilele săptămânii și bateți din palme la fiecare zi!' },
    ],
    // miercuri: anotimpurile
    [
      { fel: 'alege', nivel: 1, intrebare: 'Când ninge?', variante: [{ emoji: '❄️', nume: 'iarna' }, { emoji: '🌞', nume: 'vara' }], corect: 0, indiciu: 'Atunci e foarte frig.' },
      { fel: 'alege', nivel: 1, intrebare: 'Când e cel mai cald?', variante: [{ emoji: '⛄', nume: 'iarna' }, { emoji: '🌞', nume: 'vara' }], corect: 1, indiciu: 'Atunci zilele sunt lungi și mâncăm înghețată.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când înfloresc pomii?', variante: [{ emoji: '🌸', nume: 'primăvara' }, { emoji: '🍂', nume: 'toamna' }, { emoji: '❄️', nume: 'iarna' }], corect: 0, indiciu: 'Vine după iarnă și se încălzește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce purtăm iarna, afară?', variante: [{ emoji: '🩳', nume: 'pantalonii scurți' }, { emoji: '🧣', nume: 'fularul' }, { emoji: '🕶️', nume: 'ochelarii de soare' }], corect: 1, indiciu: 'Ne ține de cald la gât.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Toamna cad frunzele din copaci.', corect: true, indiciu: 'Toamna frunzele se colorează și cad.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește cu iarna?', variante: [{ emoji: '⛄', nume: 'omul de zăpadă' }, { emoji: '🛷', nume: 'sania' }, { emoji: '🧤', nume: 'mănușile' }, { emoji: '🍉', nume: 'pepenele' }], corect: 3, indiciu: 'Pe unul îl mâncăm vara, când e cald.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte frunze au căzut?', arata: '🍂🍂🍂🍂🍂', raspuns: 5 },
      { fel: 'misca', emoji: '🍃', text: 'Fiți frunze în vânt: legănați-vă încet și coborâți ușor!' },
    ],
    // joi: ceasul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este ceasul?', variante: [{ emoji: '🍩', nume: 'gogoașa' }, { emoji: '⏰', nume: 'ceasul' }], corect: 1, indiciu: 'Are cifre și face tic-tac.' },
      { fel: 'alege', nivel: 1, intrebare: 'Câte ace are ceasul?', variante: [{ emoji: '2️⃣', nume: 'două ace' }, { emoji: '🔟', nume: 'zece ace' }], corect: 0, indiciu: 'Unul mare și unul mic.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce are ceasul, puse în cerc?', variante: [{ emoji: '🍓', nume: 'căpșuni' }, { emoji: '🐟', nume: 'pești' }, { emoji: '🔢', nume: 'cifre' }], corect: 2, indiciu: 'Unu, doi, trei… până la doisprezece.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne ajută ceasul să știm?', variante: [{ emoji: '🍽️', nume: 'când e masa' }, { emoji: '🌈', nume: 'culorile curcubeului' }, { emoji: '🐶', nume: 'numele cățelului' }], corect: 0, indiciu: 'Ceasul ne arată ora.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Ceasul ne arată ora cu nasul!', corect: false, indiciu: 'Ceasul arată ora cu acele.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce durează mai mult?', variante: [{ emoji: '👏', nume: 'o bătaie din palme' }, { emoji: '🛌', nume: 'somnul de noapte' }, { emoji: '😉', nume: 'o clipire' }], corect: 1, indiciu: 'Ține de seara până dimineața.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte ceasuri vedeți?', arata: '⏰⏰⏰⏰⏰⏰⏰⏰⏰⏰', raspuns: 10 },
      { fel: 'misca', emoji: '🕐', text: 'Fiți ceasul: brațul face tic-tac, stânga, dreapta, de zece ori!' },
    ],
    // vineri: recapitulare (ziua, săptămâna, anul)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Când dormim?', variante: [{ emoji: '☀️', nume: 'la prânz, afară' }, { emoji: '🌙', nume: 'noaptea' }], corect: 1, indiciu: 'Atunci e întuneric afară.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce ne arată ora?', variante: [{ emoji: '⏰', nume: 'ceasul' }, { emoji: '👟', nume: 'pantoful' }], corect: 0, indiciu: 'Are două ace.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când cad frunzele?', variante: [{ emoji: '🌞', nume: 'vara' }, { emoji: '🍂', nume: 'toamna' }, { emoji: '❄️', nume: 'iarna' }], corect: 1, indiciu: 'Frunzele se fac galbene și roșii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Câte anotimpuri are anul?', variante: [{ emoji: '🔟', nume: 'zece' }, { emoji: '2️⃣', nume: 'două' }, { emoji: '4️⃣', nume: 'patru' }], corect: 2, indiciu: 'Primăvara, vara, toamna, iarna.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Iarna ninge și facem om de zăpadă.', corect: true, indiciu: 'Iarna e frig și ninge.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește?', variante: [{ emoji: '📅', nume: 'luni' }, { emoji: '🌸', nume: 'primăvara' }, { emoji: '🌞', nume: 'vara' }, { emoji: '🍂', nume: 'toamna' }], corect: 0, indiciu: 'Trei sunt anotimpuri. Una e o zi.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți oameni de zăpadă vedeți?', arata: '⛄⛄⛄⛄⛄⛄', raspuns: 6 },
      { fel: 'misca', emoji: '❄️', text: 'Iarna tremurați de frig! Vara vă faceți vânt cu mâna!' },
    ],
  ],

  // 🧱 Construim împreună
  'constructii': [
    // luni: din ce sunt casele
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este cărămida?', variante: [{ emoji: '🍰', nume: 'prăjitura' }, { emoji: '🧱', nume: 'cărămida' }], corect: 1, indiciu: 'E tare, roșie și se pune în zid.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care este casa?', variante: [{ emoji: '🏠', nume: 'casa' }, { emoji: '🌳', nume: 'copacul' }], corect: 0, indiciu: 'Are acoperiș, ușă și ferestre.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce se face cărămida?', variante: [{ emoji: '🍬', nume: 'din zahăr' }, { emoji: '🟫', nume: 'din lut' }, { emoji: '🧊', nume: 'din gheață' }], corect: 1, indiciu: 'Se coace în cuptor până se întărește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce mai facem case?', variante: [{ emoji: '🎈', nume: 'din baloane' }, { emoji: '🍦', nume: 'din înghețată' }, { emoji: '🌲', nume: 'din lemn' }], corect: 2, indiciu: 'Vine din copaci.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Cărămida se face din înghețată!', corect: false, indiciu: 'Cărămida se face din lut.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce e cel mai tare?', variante: [{ emoji: '🧽', nume: 'buretele' }, { emoji: '🧱', nume: 'cărămida' }, { emoji: '🧸', nume: 'ursulețul de pluș' }, { emoji: '🧻', nume: 'hârtia' }], corect: 1, indiciu: 'Din ea facem pereții casei.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte cărămizi are zidul?', arata: '🧱🧱🧱🧱🧱🧱', raspuns: 6 },
      { fel: 'misca', emoji: '🧱', text: 'Fiți cărămizi: ghemuiți-vă, apoi ridicați-vă încet, ca un zid!' },
    ],
    // marți: planul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Pe ce desenăm planul casei?', variante: [{ emoji: '🍞', nume: 'pe pâine' }, { emoji: '📝', nume: 'pe hârtie' }], corect: 1, indiciu: 'Pe o foaie, cu creionul.' },
      { fel: 'alege', nivel: 1, intrebare: 'Pe unde intrăm în casă?', variante: [{ emoji: '🚪', nume: 'pe ușă' }, { emoji: '🌳', nume: 'prin copac' }], corect: 0, indiciu: 'Are o clanță.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce vedem pe planul casei?', variante: [{ emoji: '🐟', nume: 'peștii' }, { emoji: '🌧️', nume: 'ploaia' }, { emoji: '🚪', nume: 'ușa și ferestrele' }], corect: 2, indiciu: 'Planul arată cum va fi casa.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine construiește casa?', variante: [{ emoji: '🐄', nume: 'vacile' }, { emoji: '👷', nume: 'constructorii' }, { emoji: '🦆', nume: 'rațele' }], corect: 1, indiciu: 'Poartă cască și vestă.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Cu planul, constructorii știu ce au de făcut.', corect: true, indiciu: 'Planul le arată tuturor ce fac.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem întâi?', variante: [{ emoji: '🏠', nume: 'locuim în casă' }, { emoji: '📝', nume: 'desenăm planul' }, { emoji: '🧱', nume: 'punem cărămizile' }], corect: 1, indiciu: 'Întâi ne gândim și desenăm.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte case sunt pe plan?', arata: '🏠🏠', raspuns: 2 },
      { fel: 'misca', emoji: '✏️', text: 'Desenați în aer o casă mare: acoperiș, pereți, ușă!' },
    ],
    // miercuri: uneltele și casca
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este ciocanul?', variante: [{ emoji: '🔨', nume: 'ciocanul' }, { emoji: '🍓', nume: 'căpșuna' }], corect: 0, indiciu: 'Cu el se bat cuiele.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce poartă constructorul, ca să fie văzut?', variante: [{ emoji: '🧥', nume: 'haina închisă' }, { emoji: '🦺', nume: 'vesta colorată' }], corect: 1, indiciu: 'E galbenă sau portocalie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce măsurăm cât e de lung peretele?', variante: [{ emoji: '🍌', nume: 'cu banana' }, { emoji: '🥄', nume: 'cu lingura' }, { emoji: '📏', nume: 'cu metrul' }], corect: 2, indiciu: 'Are linii și cifre pe el.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine folosește uneltele adevărate?', variante: [{ emoji: '👷', nume: 'adulții' }, { emoji: '🧒', nume: 'copiii mici' }, { emoji: '🐱', nume: 'pisica' }], corect: 0, indiciu: 'Uneltele adevărate sunt doar pentru oamenii mari.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Constructorul poartă pe cap o oală cu flori!', corect: false, indiciu: 'Constructorul poartă pe cap o cască.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește pe șantier?', variante: [{ emoji: '🔨', nume: 'ciocanul' }, { emoji: '📏', nume: 'metrul' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '🦺', nume: 'vesta' }], corect: 2, indiciu: 'Cu el ne jucăm, nu construim.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte ciocane sunt în cutie?', arata: '🔨🔨🔨🔨🔨🔨🔨🔨', raspuns: 8 },
      { fel: 'misca', emoji: '🔨', text: 'Bateți cuie imaginare: pumnul în palma voastră, poc, poc, poc!' },
    ],
    // joi: podul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este podul?', variante: [{ emoji: '🏠', nume: 'casa' }, { emoji: '🌉', nume: 'podul' }], corect: 1, indiciu: 'Trece peste apă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Peste ce trece podul?', variante: [{ emoji: '🌊', nume: 'peste râu' }, { emoji: '☁️', nume: 'peste nori' }], corect: 0, indiciu: 'Dedesubt curge apa.' },
      { fel: 'alege', nivel: 2, intrebare: 'Pe ce se sprijină podul?', variante: [{ emoji: '🎈', nume: 'pe baloane' }, { emoji: '🏛️', nume: 'pe stâlpi tari' }, { emoji: '🧶', nume: 'pe ațe' }], corect: 1, indiciu: 'Sunt groși și stau drept.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce formă au unele poduri?', variante: [{ emoji: '⭐', nume: 'de stea' }, { emoji: '❤️', nume: 'de inimă' }, { emoji: '🌈', nume: 'de arc' }], corect: 2, indiciu: 'Ca un curcubeu.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Podul ne ajută să trecem peste apă.', corect: true, indiciu: 'Pe pod trecem fără să ne udăm.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce construim poduri?', variante: [{ emoji: '🐟', nume: 'ca să înoate peștii' }, { emoji: '🚶', nume: 'ca să trecem peste râu' }, { emoji: '🌙', nume: 'ca să ajungem pe lună' }], corect: 1, indiciu: 'Vrem să ajungem pe malul celălalt.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte poduri vedeți?', arata: '🌉🌉🌉🌉', raspuns: 4 },
      { fel: 'misca', emoji: '🌉', text: 'Fiecare face un pod: aplecați-vă și puneți palmele pe podea!' },
    ],
    // vineri: recapitulare (case, plan, unelte, poduri)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce construim peste râu?', variante: [{ emoji: '🎂', nume: 'un tort' }, { emoji: '🌉', nume: 'un pod' }], corect: 1, indiciu: 'Trecem pe el peste apă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce bate constructorul cuie?', variante: [{ emoji: '🔨', nume: 'cu ciocanul' }, { emoji: '🧦', nume: 'cu șoseta' }], corect: 0, indiciu: 'Face poc, poc.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce cară constructorul cu roaba?', variante: [{ emoji: '🦋', nume: 'fluturi' }, { emoji: '☁️', nume: 'nori' }, { emoji: '🧱', nume: 'cărămizi' }], corect: 2, indiciu: 'Sunt grele și se pun în zid.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește desenul casei, făcut înainte?', variante: [{ emoji: '📝', nume: 'planul' }, { emoji: '🎈', nume: 'balonul' }, { emoji: '🍕', nume: 'pizza' }], corect: 0, indiciu: 'Pe el vedem ușa și ferestrele.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Podurile se fac din spaghete fierte!', corect: false, indiciu: 'Podurile se fac din materiale tari.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce vine la sfârșit?', variante: [{ emoji: '🏠', nume: 'casa e gata' }, { emoji: '📝', nume: 'facem planul' }, { emoji: '🧱', nume: 'zidim pereții' }], corect: 0, indiciu: 'Întâi planul, apoi zidul, apoi…' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte case a construit echipa?', arata: '🏠🏠🏠🏠🏠🏠🏠🏠🏠', raspuns: 9 },
      { fel: 'misca', emoji: '👷', text: 'Fiți constructori: împingeți roaba pe loc, apoi ridicați o cărămidă!' },
    ],
  ],

  // 🚦 Pe stradă
  'strada': [
    // luni: trotuarul și drumul mașinilor
    [
      { fel: 'alege', nivel: 1, intrebare: 'Pe unde merg mașinile?', variante: [{ emoji: '🛣️', nume: 'pe drum' }, { emoji: '🚶', nume: 'pe trotuar' }], corect: 0, indiciu: 'E partea din mijloc a străzii.' },
      { fel: 'alege', nivel: 1, intrebare: 'Pe trotuar, cu cine mergi?', variante: [{ emoji: '🐈', nume: 'cu pisica' }, { emoji: '🤝', nume: 'de mână cu un adult' }], corect: 1, indiciu: 'Mâna ta stă în mâna cuiva mare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde e trotuarul?', variante: [{ emoji: '🏠', nume: 'lângă case' }, { emoji: '🌊', nume: 'în mare' }, { emoji: '☁️', nume: 'pe nori' }], corect: 0, indiciu: 'E pe marginea străzii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce merge pe drumul mașinilor?', variante: [{ emoji: '🧒', nume: 'copilul' }, { emoji: '🚌', nume: 'autobuzul' }, { emoji: '🐕', nume: 'cățelul' }], corect: 1, indiciu: 'E mare și are roți.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pe trotuar merg oamenii.', corect: true, indiciu: 'Trotuarul e pentru oamenii care merg pe jos.' },
      { fel: 'alege', nivel: 3, intrebare: 'Pe unde merge un cărucior cu bebeluș?', variante: [{ emoji: '🛣️', nume: 'pe drumul mașinilor' }, { emoji: '🌳', nume: 'prin copaci' }, { emoji: '🚶', nume: 'pe trotuar' }], corect: 2, indiciu: 'Pe acolo merg și oamenii.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte taxiuri trec pe drum?', arata: '🚕🚕🚕🚕', raspuns: 4 },
      { fel: 'misca', emoji: '🚶', text: 'Mergeți pe loc, ca pe trotuar, cu pași mici și liniștiți!' },
    ],
    // marți: semaforul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este semaforul?', variante: [{ emoji: '🌳', nume: 'copacul' }, { emoji: '🚦', nume: 'semaforul' }], corect: 1, indiciu: 'Are luminițe colorate.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce culoare ne spune „Stai!”?', variante: [{ emoji: '🔴', nume: 'roșu' }, { emoji: '🟢', nume: 'verde' }], corect: 0, indiciu: 'E culoarea căpșunii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce culoare ne spune „Acum se poate trece”?', variante: [{ emoji: '🔴', nume: 'roșu' }, { emoji: '🟣', nume: 'mov' }, { emoji: '🟢', nume: 'verde' }], corect: 2, indiciu: 'E culoarea ierbii.' },
      { fel: 'alege', nivel: 2, intrebare: 'La verde, ce facem întâi?', variante: [{ emoji: '👀', nume: 'ne uităm' }, { emoji: '🏃', nume: 'alergăm' }, { emoji: '🙈', nume: 'închidem ochii' }], corect: 0, indiciu: 'Ne uităm întâi, apoi trecem cu adultul.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'La omulețul roșu, stăm și așteptăm.', corect: true, indiciu: 'Roșu înseamnă „stai”.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce culoare nu are semaforul?', variante: [{ emoji: '🔴', nume: 'roșu' }, { emoji: '🟡', nume: 'galben' }, { emoji: '🟢', nume: 'verde' }, { emoji: '🔵', nume: 'albastru' }], corect: 3, indiciu: 'E culoarea cerului senin.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte semafoare vedeți?', arata: '🚦🚦🚦', raspuns: 3 },
      { fel: 'misca', emoji: '🚦', text: 'La „roșu”, stați ca statuile! La „verde”, bateți din palme!' },
    ],
    // miercuri: trecerea de pietoni
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce animal are dungi, ca trecerea de pietoni?', variante: [{ emoji: '🦓', nume: 'zebra' }, { emoji: '🐘', nume: 'elefantul' }], corect: 0, indiciu: 'Are dungi albe și negre.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cum se numește omul care merge pe jos?', variante: [{ emoji: '🚗', nume: 'șoferul' }, { emoji: '🚶', nume: 'pietonul' }], corect: 1, indiciu: 'Merge pe trotuar, pe picioarele lui.' },
      { fel: 'alege', nivel: 2, intrebare: 'Pe unde trecem strada?', variante: [{ emoji: '🛣️', nume: 'pe mijlocul drumului' }, { emoji: '🚸', nume: 'pe trecerea de pietoni' }, { emoji: '🏊', nume: 'prin piscină' }], corect: 1, indiciu: 'Are dungi albe pe drum.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce ascultăm dacă vine o mașină?', variante: [{ emoji: '👃', nume: 'cu nasul' }, { emoji: '🦶', nume: 'cu picioarele' }, { emoji: '👂', nume: 'cu urechile' }], corect: 2, indiciu: 'Le avem de o parte și de alta a capului.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pe trecerea de pietoni pasc zebre adevărate!', corect: false, indiciu: 'Trecerea doar seamănă cu o zebră: are dungi.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem întâi, înainte să trecem?', variante: [{ emoji: '👀', nume: 'ne uităm în stânga și în dreapta' }, { emoji: '🚶', nume: 'trecem strada' }, { emoji: '🛑', nume: 'ne oprim pe margine' }], corect: 2, indiciu: 'Întâi ne oprim, apoi ne uităm, apoi trecem.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte dungi are trecerea de pietoni?', arata: '⬜⬜⬜⬜⬜⬜⬜', raspuns: 7 },
      { fel: 'misca', emoji: '👀', text: 'Întoarceți capul: stânga, dreapta, stânga! Acum duceți mâna la ureche!' },
    ],
    // joi: seara, hainele reflectorizante
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce culoare se vede mai bine seara?', variante: [{ emoji: '⚫', nume: 'negru' }, { emoji: '🟡', nume: 'galben' }], corect: 1, indiciu: 'E culoarea soarelui.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce aprinde mașina seara?', variante: [{ emoji: '💡', nume: 'farurile' }, { emoji: '🍦', nume: 'înghețata' }], corect: 0, indiciu: 'Sunt luminile din fața mașinii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face banda reflectorizantă în lumină?', variante: [{ emoji: '🎵', nume: 'cântă' }, { emoji: '✨', nume: 'strălucește' }, { emoji: '🐸', nume: 'sare' }], corect: 1, indiciu: 'Trimite lumina înapoi, spre șofer.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde poate fi o bandă reflectorizantă?', variante: [{ emoji: '🍞', nume: 'pe pâine' }, { emoji: '🐟', nume: 'pe pește' }, { emoji: '🎒', nume: 'pe ghiozdan' }], corect: 2, indiciu: 'Îl porți în spate.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Banda reflectorizantă strălucește doar când cântăm!', corect: false, indiciu: 'Strălucește când o atinge lumina.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce vede șoferul cel mai bine, seara?', variante: [{ emoji: '⬛', nume: 'haina neagră' }, { emoji: '🟫', nume: 'haina maro' }, { emoji: '🦺', nume: 'vesta reflectorizantă' }], corect: 2, indiciu: 'Strălucește în lumina farurilor.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte steluțe strălucesc pe geacă?', arata: '✨✨✨✨✨', raspuns: 5 },
      { fel: 'misca', emoji: '🔦', text: 'Când spun „faruri”, ridicați brațele și sclipiți din degete!' },
    ],
    // vineri: recapitulare (trotuar, semafor, trecere, seara)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce ne arată când putem trece?', variante: [{ emoji: '🎈', nume: 'balonul' }, { emoji: '🚦', nume: 'semaforul' }], corect: 1, indiciu: 'Are un omuleț roșu și unul verde.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce poartă copilul seara, ca să fie văzut?', variante: [{ emoji: '🦺', nume: 'vesta reflectorizantă' }, { emoji: '🎩', nume: 'un joben negru' }], corect: 0, indiciu: 'Strălucește în lumină.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce culoare are omulețul care spune „Stai!”?', variante: [{ emoji: '🟢', nume: 'verde' }, { emoji: '🔴', nume: 'roșu' }, { emoji: '🔵', nume: 'albastru' }], corect: 1, indiciu: 'E culoarea căpșunii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Pe unde trecem strada?', variante: [{ emoji: '🚸', nume: 'pe trecerea de pietoni' }, { emoji: '🛣️', nume: 'pe unde vrem' }, { emoji: '🧱', nume: 'peste zid' }], corect: 0, indiciu: 'Are dungi albe, ca zebra.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Semaforul are un omuleț mov, cu pălărie!', corect: false, indiciu: 'Omulețul e roșu sau verde.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește pe trotuar?', variante: [{ emoji: '🚶', nume: 'pietonul' }, { emoji: '🤝', nume: 'copilul de mână cu adultul' }, { emoji: '🚚', nume: 'camionul' }, { emoji: '👵', nume: 'bunica' }], corect: 2, indiciu: 'El merge pe drumul mașinilor.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte zebre vedeți?', arata: '🦓🦓', raspuns: 2 },
      { fel: 'misca', emoji: '🚸', text: 'Ne oprim, privim stânga-dreapta, ascultăm, apoi pășim pe loc!' },
    ],
  ],
};
