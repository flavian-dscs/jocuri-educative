// 🧼 Rutinele mele, 😊 Ce simt eu, 🚦 Am grijă de mine: textele pentru copil (3–6 ani).
// Încă NU sunt legate de ecranul copilului: Kooli spune doar propoziții înregistrate (vezi docs/gradinita/continut-plan.md).
// Copilului i se spune „tu” (cel mult 12 cuvinte pe propoziție); `seara` e pentru părinte („dumneavoastră”).
// Cântecele sunt originale. Ton calm, fără frică și fără rușinare.

export const RUTINE = [
  {
    id: 'maini', titlu: 'Ne spălăm pe mâini', emoji: '🧼', varsta: [3, 6],
    idee: 'Apa și săpunul spală microbii de pe mâini.',
    cand: 'Înainte de masă, după baie și când vii de afară.',
    pasi: [
      { emoji: '💧', text: 'Udă mâinile cu apă.' },
      { emoji: '🧼', text: 'Pune puțin săpun.' },
      { emoji: '👐', text: 'Freacă palmele, una de alta.' },
      { emoji: '🖐️', text: 'Freacă și pe dos, și printre degete.' },
      { emoji: '👍', text: 'Nu uita degetul mare și unghiile.' },
      { emoji: '💦', text: 'Clătește spuma cu apă.' },
      { emoji: '✨', text: 'Șterge mâinile bine, cu prosopul tău.' },
    ],
    cantec: [
      'Spălăm, spălăm, spălăm mânuțe,',
      'palme, degete, unghiuțe!',
      'Freacă sus și freacă jos,',
      'pe deasupra și pe dos.',
      'Degetul cel mare, iată,',
      'se-nvârtește-n spumă toată.',
      'Apa curge, spuma pleacă,',
      'mâini curate, fără pată!',
    ],
    joc: {
      intrebare: 'Cu ce spălăm microbii de pe mâini?',
      variante: [
        { emoji: '🍯', nume: 'cu miere' },
        { emoji: '🧼', nume: 'cu apă și săpun' },
        { emoji: '🍂', nume: 'cu frunze' },
      ],
      corect: 1,
      indiciu: 'Face spumă albă și miroase frumos.',
    },
    ordine: ['💧', '🧼', '👐', '💦'],
    seara: {
      intreaba: 'Ce faci întâi când te speli pe mâini? Dar apoi?',
      sfat: 'Cântați împreună cântecul de două ori: cam cât trebuie să dureze spălatul (40–60 de secunde). Puteți presăra puțină scorțișoară pe mâinile copilului, ca „microbi” de spălat: așa vede singur unde mai trebuie frecat.',
    },
  },
  {
    id: 'dinti', titlu: 'Ne spălăm pe dinți', emoji: '🪥', varsta: [3, 6],
    idee: 'Periuța și pasta curăță dinții de resturile de mâncare.',
    cand: 'Dimineața, după micul dejun, și seara, înainte de somn.',
    pasi: [
      { emoji: '🪥', text: 'Pune pe periuță pastă cât un bob de mazăre.' },
      { emoji: '👆', text: 'Periază dinții de sus, cu cerculețe mici.' },
      { emoji: '👇', text: 'Periază dinții de jos, la fel.' },
      { emoji: '😁', text: 'Periază și pe dinăuntru, și unde mestecăm.' },
      { emoji: '💦', text: 'Scuipă spuma de pastă.' },
      { emoji: '🤝', text: 'Un adult te ajută să termini periatul.' },
    ],
    cantec: [
      'Periuța urcă sus,',
      'face cercuri, cum am spus.',
      'Periuța coboară jos,',
      'dinții-s albi, ce frumos!',
      'Și-n stânga, și-n dreapta, iară,',
      'pe dinăuntru, pe afară.',
      'Cântecul îl mai cântăm,',
      'până dinții-i curățăm.',
    ],
    joc: {
      intrebare: 'Cu ce ne spălăm pe dinți?',
      variante: [
        { emoji: '🥄', nume: 'cu lingura' },
        { emoji: '🖍️', nume: 'cu creionul' },
        { emoji: '🪥', nume: 'cu periuța' },
      ],
      corect: 2,
      indiciu: 'Are peri mici și moi și un mâner lung.',
    },
    ordine: ['🪥', '😁', '💦'],
    seara: {
      intreaba: 'Unde merge periuța în cântec?',
      sfat: 'Cântecul cântat de patru ori durează cam două minute, cât trebuie periați dinții. Periați împreună: copilul începe, dumneavoastră terminați. La această vârstă copiii au încă nevoie de ajutorul unui adult la periat.',
    },
  },
  {
    id: 'imbracat', titlu: 'Ne îmbrăcăm', emoji: '👕', varsta: [3, 6],
    idee: 'Hainele se pun pe rând: întâi ce e lângă piele.',
    cand: 'Dimineața, după somn, și când ne pregătim să ieșim afară.',
    pasi: [
      { emoji: '🩲', text: 'Întâi chiloțeii și maieul.' },
      { emoji: '🧦', text: 'Apoi ciorapii.' },
      { emoji: '👖', text: 'Pantalonii sau fusta.' },
      { emoji: '👕', text: 'Bluza: capul întâi, apoi mâinile.' },
      { emoji: '👟', text: 'Încălțămintea: o gheată, apoi cealaltă.' },
      { emoji: '🧥', text: 'Geaca, la sfârșit, când ieșim afară.' },
    ],
    cantec: [
      'Un ciorap și-un ciorăpel,',
      'fiecare-n piciorel.',
      'Pantalonii trag în sus,',
      'până-n talie i-am pus.',
      'Bluza: hop, capul afară,',
      'mânecuța, mânecuța iară.',
      'Ghetele, una și alta,',
      'geaca la sfârșit, și gata!',
    ],
    joc: {
      intrebare: 'Ce pui întâi: ciorapii sau ghetele?',
      variante: [
        { emoji: '🧦', nume: 'ciorapii' },
        { emoji: '👟', nume: 'ghetele' },
      ],
      corect: 0,
      indiciu: 'Ghetele stau deasupra. Ce e sub ele?',
    },
    ordine: ['🧦', '👖', '👕', '🧥'],
    seara: {
      intreaba: 'Ce pui întâi dimineața: ciorapii sau ghetele? De ce?',
      sfat: 'Pregătiți hainele de cu seară, așezate în ordine pe un scaun. Dimineața copilul le ia pe rând, iar dumneavoastră ajutați doar unde e greu (nasturi, fermoar, șireturi).',
    },
  },
  {
    id: 'masa', titlu: 'Stăm la masă', emoji: '🍽️', varsta: [3, 6],
    idee: 'La masă stăm jos și mâncăm din toate culorile.',
    cand: 'La micul dejun, la prânz și la cină.',
    pasi: [
      { emoji: '🧼', text: 'Ne spălăm pe mâini.' },
      { emoji: '🪑', text: 'Ne așezăm pe scaun, la masă.' },
      { emoji: '🌈', text: 'În farfurie avem culori: roșu, verde, galben.' },
      { emoji: '🥄', text: 'Mâncăm încet și mestecăm bine.' },
      { emoji: '💧', text: 'Bem apă când ne e sete.' },
      { emoji: '🙂', text: 'Spunem „Mulțumesc!” și ducem farfuria.' },
    ],
    cantec: [
      'Roșu, verde, galben, portocaliu,',
      'farfuria mea e un curcubeu viu.',
      'Mestec încet, mestec bine,',
      'stau la masă lângă tine.',
      'Spun „Mulțumesc!” cu glas voios',
      'și duc farfuria frumos.',
    ],
    joc: {
      intrebare: 'Unde stăm când mâncăm?',
      variante: [
        { emoji: '🛏️', nume: 'în pat' },
        { emoji: '🚲', nume: 'pe bicicletă' },
        { emoji: '🪑', nume: 'pe scaun, la masă' },
      ],
      corect: 2,
      indiciu: 'Are patru picioare și stă lângă masă.',
    },
    ordine: ['🧼', '🪑', '🍽️', '🙂'],
    seara: {
      intreaba: 'Ce culori ai avut azi în farfurie?',
      sfat: 'Numărați împreună culorile din farfurie la cină. Puneți pe masă și un aliment nou, lângă cele cunoscute, fără să insistați: mulți copii gustă ceva nou abia după ce l-au văzut de mai multe ori.',
    },
  },
  {
    id: 'somn', titlu: 'Ne pregătim de somn', emoji: '🌙', varsta: [3, 6],
    idee: 'Somnul îi dă corpului putere pentru ziua de mâine.',
    cand: 'Seara, la aceeași oră în fiecare zi.',
    pasi: [
      { emoji: '🧸', text: 'Strângem jucăriile.' },
      { emoji: '🛁', text: 'Facem baie sau ne spălăm.' },
      { emoji: '🪥', text: 'Ne spălăm pe dinți.' },
      { emoji: '🌛', text: 'Ne punem pijamaua.' },
      { emoji: '📖', text: 'Citim o poveste cu cineva drag.' },
      { emoji: '💡', text: 'Stingem lumina mare și ne liniștim.' },
      { emoji: '😴', text: 'Închidem ochii și respirăm încet.' },
    ],
    cantec: [
      'Luna urcă pe fereastră,',
      'liniște în casa noastră.',
      'Ochii mici se-nchid încet,',
      'vine somnul pe-ndelete.',
      'Noapte bună, mâine iar',
      'ne jucăm sub soare clar.',
    ],
    joc: {
      intrebare: 'Ce facem înainte de somn?',
      variante: [
        { emoji: '📖', nume: 'citim o poveste' },
        { emoji: '⚽', nume: 'jucăm fotbal' },
      ],
      corect: 0,
      indiciu: 'E ceva liniștit, cu pagini și imagini.',
    },
    ordine: ['🛁', '🪥', '📖', '😴'],
    seara: {
      intreaba: 'Ce faci tu înainte să dormi? Ce urmează după baie?',
      sfat: 'Păstrați aceeași ordine în fiecare seară: copiii adorm mai ușor când știu ce urmează. Opriți ecranele cu cel puțin o oră înainte de somn. La 3–5 ani, copiii au nevoie de 10–13 ore de somn în 24 de ore, cu tot cu somnul de zi.',
    },
  },
  {
    id: 'jucarii', titlu: 'Strângem jucăriile', emoji: '🧸', varsta: [3, 6],
    idee: 'Fiecare jucărie are o căsuță unde se întoarce.',
    cand: 'După joacă, înainte de masă și înainte de somn.',
    pasi: [
      { emoji: '👀', text: 'Ne uităm unde sunt jucăriile.' },
      { emoji: '🧱', text: 'Cuburile merg în cutia lor.' },
      { emoji: '📚', text: 'Cărțile merg pe raft.' },
      { emoji: '🖍️', text: 'Creioanele merg în pahar.' },
      { emoji: '🧺', text: 'Jucăriile moi merg în coș.' },
      { emoji: '✨', text: 'Gata! Ne uităm cât de frumos e.' },
    ],
    cantec: [
      'Hai, mașina, la garaj,',
      'vrum-vrum, cu mult curaj!',
      'Cuburile, la cutie,',
      'una, două, o mie!',
      'Cartea pe raft, sus, sus, sus,',
      'ursul în coș l-am pus.',
      'Fiecare e acasă,',
      'camera-i curată, frumoasă!',
    ],
    joc: {
      intrebare: 'Unde merge cartea?',
      variante: [
        { emoji: '🛁', nume: 'în cadă' },
        { emoji: '📚', nume: 'pe raft' },
        { emoji: '🧦', nume: 'în sertarul cu ciorapi' },
      ],
      corect: 1,
      indiciu: 'Acolo stau toate cărțile, una lângă alta.',
    },
    ordine: ['🧸', '🧺', '🧼', '🍽️'],
    seara: {
      intreaba: 'Unde e căsuța cuburilor tale?',
      sfat: 'Lipiți pe fiecare cutie o imagine cu ce intră în ea, ca s-o recunoască și copilul care nu citește. Strângeți împreună, cântând, și lăsați copilul să pună la loc ultima jucărie.',
    },
  },
];

export const EMOTII = [
  {
    id: 'bucuria', titlu: 'Bucuria', emoji: '😊', varsta: [3, 6],
    idee: 'Bucuria e când îți vine să zâmbești și să sari.',
    recunoastem: [
      'Gura zâmbește, ochii strălucesc.',
      'Corpul vrea să sară și să danseze.',
      'Uneori râdem cu voce tare.',
    ],
    ce_facem: [
      { emoji: '🗣️', text: 'Spun ce mă bucură.' },
      { emoji: '🤗', text: 'Împart bucuria cu cineva drag.' },
      { emoji: '👏', text: 'Bat din palme sau dansez.' },
      { emoji: '🎶', text: 'Cânt un cântec.' },
    ],
    respiratie: null,
    joc: {
      intrebare: 'Care copil se bucură?',
      variante: [
        { emoji: '😢', nume: 'copilul care plânge' },
        { emoji: '😊', nume: 'copilul care zâmbește' },
        { emoji: '😠', nume: 'copilul încruntat' },
      ],
      corect: 1,
      indiciu: 'Caută fața care zâmbește.',
    },
    seara: {
      intreaba: 'Ce te-a bucurat azi?',
      sfat: 'Spuneți și dumneavoastră ce v-a bucurat azi, ca să audă copilul cuvintele pentru emoții. Un „caiet al bucuriilor”, cu un desen mic în fiecare seară, e o joacă bună înainte de somn.',
    },
  },
  {
    id: 'tristetea', titlu: 'Tristețea', emoji: '😢', varsta: [3, 6],
    idee: 'E în regulă să plângi. Tristețea trece mai ușor cu cineva drag.',
    recunoastem: [
      'Colțurile gurii coboară.',
      'Uneori ochii se umplu de lacrimi.',
      'Corpul se simte greu și vrea liniște.',
    ],
    ce_facem: [
      { emoji: '🤗', text: 'Cer o îmbrățișare.' },
      { emoji: '🗣️', text: 'Spun ce m-a întristat.' },
      { emoji: '🧸', text: 'Țin în brațe jucăria mea moale.' },
      { emoji: '🖍️', text: 'Desenez cum mă simt.' },
    ],
    respiratie: null,
    joc: {
      intrebare: 'Prietenul tău plânge. Ce poți face?',
      variante: [
        { emoji: '🤗', nume: 'îl întreb: „Vrei o îmbrățișare?”' },
        { emoji: '🙈', nume: 'mă fac că nu-l văd' },
      ],
      corect: 0,
      indiciu: 'Ce te ajută pe tine când îți vine să plângi?',
    },
    seara: {
      intreaba: 'Ce te ajută când îți vine să plângi?',
      sfat: 'Când copilul e trist, numiți întâi emoția („Văd că ești trist.”), înainte de a căuta soluții. Nu e nevoie să-l opriți din plâns: stați lângă el și ascultați. Tristețea trece mai repede când e primită.',
    },
  },
  {
    id: 'furia', titlu: 'Furia', emoji: '😠', varsta: [3, 6],
    idee: 'Toți simțim uneori furie. Ne liniștim cu respirația balon.',
    recunoastem: [
      'Sprâncenele se încruntă.',
      'Fața se face roșie și caldă.',
      'Pumnii se strâng și inima bate tare.',
    ],
    ce_facem: [
      { emoji: '🛑', text: 'Mă opresc o clipă.' },
      { emoji: '🎈', text: 'Fac respirația balon.' },
      { emoji: '🗣️', text: 'Spun în cuvinte ce m-a supărat.' },
      { emoji: '🙌', text: 'Mâinile mele nu lovesc și nu strică.' },
      { emoji: '🧑', text: 'Cer ajutor unui adult.' },
    ],
    respiratie: [
      'Pune mâinile pe burtică.',
      'Trage aer pe nas, încet: burtica se umflă ca un balon.',
      'Ține puțin aerul: unu, doi, trei.',
      'Suflă încet pe gură: balonul se dezumflă.',
      'Mai fă o dată. Și încă o dată.',
    ],
    joc: {
      intrebare: 'Simți furie. Ce te ajută?',
      variante: [
        { emoji: '🧸', nume: 'arunc jucăriile' },
        { emoji: '📢', nume: 'țip la toată lumea' },
        { emoji: '🎈', nume: 'fac respirația balon' },
      ],
      corect: 2,
      indiciu: 'Trage aer încet, ca și cum ai umfla un balon.',
    },
    seara: {
      intreaba: 'Cum faci respirația balon? Arată-mi!',
      sfat: 'Exersați respirația balon când copilul e liniștit, nu doar când e furios: așa o găsește mai ușor la nevoie. Spuneți-i că furia e în regulă și puneți limita doar faptelor („Te înțeleg. Nu te las să lovești.”).',
    },
  },
  {
    id: 'frica', titlu: 'Frica', emoji: '😨', varsta: [3, 6],
    idee: 'E în regulă să-ți fie frică. Spune unui adult drag.',
    recunoastem: [
      'Ochii se fac mari.',
      'Inima bate repede.',
      'Corpul vrea să se ascundă sau să stea lipit de cineva.',
    ],
    ce_facem: [
      { emoji: '🗣️', text: 'Spun: „Mi-e frică.”' },
      { emoji: '🤝', text: 'Țin de mână un adult drag.' },
      { emoji: '🎈', text: 'Respir încet, ca la balon.' },
      { emoji: '💡', text: 'Aprind o lumină mică.' },
    ],
    respiratie: [
      'Pune o mână pe inimă.',
      'Trage aer încet pe nas.',
      'Suflă încet, ca peste o păpădie.',
      'Mai respiră o dată, încet.',
    ],
    joc: {
      intrebare: 'Ți-e frică de întuneric. Ce te ajută?',
      variante: [
        { emoji: '🙈', nume: 'să nu spun nimănui' },
        { emoji: '💡', nume: 'o lumină mică și un adult drag' },
      ],
      corect: 1,
      indiciu: 'Ce face camera mai luminoasă?',
    },
    seara: {
      intreaba: 'De ce îți e frică uneori? Ce te ajută?',
      sfat: 'Luați frica în serios, fără „nu e nimic de care să-ți fie frică”. Spuneți: „Înțeleg. Sunt aici.” O lampă mică de noapte și aceeași poveste în fiecare seară dau siguranță.',
    },
  },
  {
    id: 'surpriza', titlu: 'Surpriza', emoji: '😮', varsta: [3, 6],
    idee: 'Surpriza vine când se întâmplă ceva ce nu așteptam.',
    recunoastem: [
      'Ochii și gura se fac rotunde: „Oh!”',
      'Sprâncenele urcă sus.',
      'Uneori tresărim puțin.',
    ],
    ce_facem: [
      { emoji: '😮', text: 'Spun: „Ce surpriză!”' },
      { emoji: '👀', text: 'Mă uit cu atenție ce s-a întâmplat.' },
      { emoji: '❓', text: 'Întreb, dacă nu înțeleg.' },
      { emoji: '🗣️', text: 'Spun dacă surpriza mi-a plăcut sau nu.' },
    ],
    respiratie: null,
    joc: {
      intrebare: 'Care față e surprinsă?',
      variante: [
        { emoji: '😮', nume: 'fața cu gura rotundă' },
        { emoji: '😴', nume: 'fața somnoroasă' },
        { emoji: '😠', nume: 'fața încruntată' },
      ],
      corect: 0,
      indiciu: 'Caută gura rotundă, ca un „O”.',
    },
    seara: {
      intreaba: 'Ce surpriză ai avut azi? Ți-a plăcut?',
      sfat: 'Jucați „Ghicește fața”: faceți pe rând fețe de bucurie, surpriză sau somn, iar celălalt ghicește emoția. Surprizele pot fi plăcute sau neplăcute; spuneți-i copilului că e bine să vorbească despre amândouă.',
    },
  },
  {
    id: 'ne-impacam', titlu: 'Ne împăcăm', emoji: '🤝', varsta: [3, 6],
    idee: 'După o ceartă, ne putem împăca și fi iar prieteni.',
    recunoastem: [
      'După ceartă, inima se simte grea.',
      'Ne e dor să ne jucăm iar împreună.',
      'Și prietenul are o față tristă.',
    ],
    ce_facem: [
      { emoji: '🎈', text: 'Mă liniștesc întâi, cu respirația balon.' },
      { emoji: '🗣️', text: 'Spun: „Îmi pare rău.”' },
      { emoji: '👂', text: 'Ascult ce simte prietenul meu.' },
      { emoji: '💛', text: 'Când cineva îmi cere iertare, spun: „Bine, te iert.”' },
      { emoji: '😊', text: 'Spunem: „Hai să ne jucăm iar!”' },
    ],
    respiratie: null,
    joc: {
      intrebare: 'Ai luat jucăria prietenului tău. Ce spui?',
      variante: [
        { emoji: '😝', nume: '„Nu-ți dau!”' },
        { emoji: '🙊', nume: 'nu spun nimic' },
        { emoji: '🤝', nume: '„Îmi pare rău. Poftim!”' },
      ],
      corect: 2,
      indiciu: 'Cum se simte prietenul fără jucăria lui?',
    },
    seara: {
      intreaba: 'Cum te împaci cu un prieten după o ceartă?',
      sfat: 'Nu cereți un „îmi pare rău” spus pe loc, din obligație. Ajutați întâi copilul să se liniștească, apoi întrebați: „Cum crezi că se simte prietenul tău? Ce putem face?” Arătați-i și cum vă împăcați dumneavoastră cu cei dragi.',
    },
  },
  {
    id: 'asteptam-randul', titlu: 'Împărțim și așteptăm rândul', emoji: '⏳', varsta: [3, 6],
    idee: 'Când împărțim și așteptăm rândul, toți ne putem juca.',
    recunoastem: [
      'Când aștepți, corpul vrea să se miște.',
      'Așteptarea pare lungă și grea.',
      'Când îți vine rândul, te bucuri.',
    ],
    ce_facem: [
      { emoji: '🙋', text: 'Întreb: „Pot și eu, te rog?”' },
      { emoji: '⏳', text: 'Aștept și număr până la zece.' },
      { emoji: '🔁', text: 'Spunem: „Întâi tu, apoi eu.”' },
      { emoji: '🎈', text: 'Dacă e greu, fac respirația balon.' },
      { emoji: '🤲', text: 'Când termin, dau jucăria mai departe.' },
    ],
    respiratie: null,
    joc: {
      intrebare: 'Doi copii vor același leagăn. Ce fac?',
      variante: [
        { emoji: '😤', nume: 'se ceartă tare' },
        { emoji: '🔁', nume: 'se dau pe rând' },
      ],
      corect: 1,
      indiciu: 'Întâi unul, apoi celălalt.',
    },
    seara: {
      intreaba: 'Ce faci tu cât aștepți să-ți vină rândul?',
      sfat: 'Jucați jocuri cu rândul (cuburi, un joc cu zar) și spuneți cu voce tare: „Acum e rândul meu, apoi al tău.” O clepsidră sau numărarea până la zece fac așteptarea mai ușor de văzut.',
    },
  },
];

export const SIGURANTA = [
  {
    id: 'strada', titlu: 'Pe stradă', emoji: '🚦', varsta: [3, 6],
    idee: 'Pe stradă, ții mereu de mână un adult.',
    sigur: [
      { emoji: '🤝', text: 'Țin de mână un adult.' },
      { emoji: '🚶', text: 'Merg pe trotuar, lângă adult.' },
      { emoji: '🚦', text: 'Trecem strada împreună, la verde, pe trecere.' },
      { emoji: '🛑', text: 'La marginea trotuarului mă opresc și aștept adultul.' },
    ],
    nesigur: [
      { emoji: '🏃', text: 'Să alerg pe stradă fără adult.' },
      { emoji: '⚽', text: 'Să fug după minge pe stradă.' },
      { emoji: '🚗', text: 'Să mă joc lângă mașini.' },
    ],
    ce_spun: 'Spun: „Ține-mă de mână!” Dacă mingea fuge în stradă, chem un adult.',
    joc: {
      intrebare: 'Care e sigur?',
      variante: [
        { emoji: '🏃', nume: 'copilul care fuge pe stradă fără adult' },
        { emoji: '🤝', nume: 'copilul ținut de mână de un adult' },
      ],
      corect: 1,
      indiciu: 'Pe stradă, mâna ta stă în mâna unui adult.',
    },
    seara: {
      intreaba: 'Cu cine treci tu strada?',
      sfat: 'Copiii de această vârstă nu pot aprecia încă viteza și distanța mașinilor, de aceea nu trec singuri strada. Când mergeți împreună, spuneți cu voce tare ce faceți: „Ne oprim. Ne uităm în stânga și în dreapta. E verde. Trecem.”',
    },
  },
  {
    id: 'fierbinte', titlu: 'Lucrurile fierbinți', emoji: '🍳', varsta: [3, 6],
    idee: 'Aragazul și ceaiul fierbinte nu se ating. Chemi un adult.',
    sigur: [
      { emoji: '🧑‍🍳', text: 'Gătește doar adultul.' },
      { emoji: '🪑', text: 'Stau departe de aragaz cât fierbe mâncarea.' },
      { emoji: '🌬️', text: 'Aștept să se răcească ciorba.' },
      { emoji: '🗣️', text: 'Chem un adult.' },
    ],
    nesigur: [
      { emoji: '🍳', text: 'Să ating aragazul, cuptorul sau tigaia.' },
      { emoji: '☕', text: 'Să iau cana cu ceai fierbinte.' },
      { emoji: '🔥', text: 'Să mă joc cu chibrituri sau brichete.' },
      { emoji: '👕', text: 'Să ating fierul de călcat.' },
    ],
    ce_spun: 'Spun: „E fierbinte! Vino, te rog!” și chem un adult.',
    joc: {
      intrebare: 'Ce poți atinge?',
      variante: [
        { emoji: '☕', nume: 'cana cu ceai fierbinte' },
        { emoji: '🍳', nume: 'tigaia de pe aragaz' },
        { emoji: '🧸', nume: 'ursulețul' },
      ],
      corect: 2,
      indiciu: 'E moale și nu iese abur din el.',
    },
    seara: {
      intreaba: 'Ce lucruri din bucătărie sunt fierbinți?',
      sfat: 'Gătiți cu cozile tigăilor întoarse spre perete și țineți cănile fierbinți departe de marginea mesei. Puteți face împreună un „loc al ajutorului” la masa din bucătărie, de unde copilul se uită cât gătiți.',
    },
  },
  {
    id: 'apa', titlu: 'Lângă apă', emoji: '🌊', varsta: [3, 6],
    idee: 'Lângă apă stai doar cu un adult care te privește.',
    sigur: [
      { emoji: '🧑', text: 'Un adult e mereu lângă mine la apă.' },
      { emoji: '🏖️', text: 'Mă joc pe mal, unde mă vede adultul.' },
      { emoji: '🦺', text: 'În barcă port vestă de salvare.' },
      { emoji: '🛁', text: 'Fac baie doar cu un adult lângă mine.' },
    ],
    nesigur: [
      { emoji: '🚶', text: 'Să merg la apă fără adult.' },
      { emoji: '🛁', text: 'Să rămân în cadă fără adult.' },
      { emoji: '🧊', text: 'Să merg pe gheața de pe lac.' },
    ],
    ce_spun: 'Întreb: „Vii cu mine la apă?” și aștept adultul.',
    joc: {
      intrebare: 'Care e sigur?',
      variante: [
        { emoji: '🏊', nume: 'copilul care înoată cu un adult lângă el' },
        { emoji: '🌊', nume: 'copilul care merge la apă fără adult' },
      ],
      corect: 0,
      indiciu: 'La apă, un adult e mereu lângă tine.',
    },
    seara: {
      intreaba: 'Cu cine mergi tu la apă?',
      sfat: 'Lângă apă, un adult privește copilul tot timpul, la o lungime de braț, fără telefon în mână. Nici în cadă copilul nu rămâne singur, nici pentru un minut. Colacul și aripioarele nu înlocuiesc privirea unui adult.',
    },
  },
  {
    id: 'm-am-pierdut', titlu: 'Dacă m-am pierdut', emoji: '🙋', varsta: [3, 6],
    idee: 'Dacă te pierzi, stai pe loc și ceri ajutor.',
    sigur: [
      { emoji: '🧍', text: 'Stau pe loc, acolo unde sunt.' },
      { emoji: '🧑‍💼', text: 'Cer ajutor unui om care lucrează acolo: vânzătorul, polițistul.' },
      { emoji: '👩‍👧', text: 'Sau cer ajutor unei mame cu copii.' },
      { emoji: '🗣️', text: 'Spun numele meu și numele părintelui meu.' },
    ],
    nesigur: [
      { emoji: '🏃', text: 'Să alerg încolo și încoace.' },
      { emoji: '🚪', text: 'Să ies singur din magazin.' },
      { emoji: '🙈', text: 'Să mă ascund.' },
    ],
    ce_spun: 'Spun: „M-am pierdut. Mă numesc… Părintele meu se numește…”',
    joc: {
      intrebare: 'Te-ai pierdut în magazin. Pe cine rogi să te ajute?',
      variante: [
        { emoji: '🐕', nume: 'un cățel' },
        { emoji: '🧑‍💼', nume: 'vânzătorul din magazin' },
        { emoji: '🙈', nume: 'pe nimeni, mă ascund' },
      ],
      corect: 1,
      indiciu: 'Caută un om care lucrează acolo.',
    },
    seara: {
      intreaba: 'Cum te cheamă pe tine? Dar pe mine?',
      sfat: 'Exersați acasă, ca pe un joc: „Cum te numești? Cum mă numesc eu?” (numele întreg, nu doar „mama” sau „tata”). La 5–6 ani, copilul poate învăța și numărul de telefon al unui părinte. În locurile aglomerate, arătați-i de la început cum arată oamenii care lucrează acolo (uniformă, ecuson).',
    },
  },
  {
    id: 'medicamente', titlu: 'Medicamentele nu sunt bomboane', emoji: '💊', varsta: [3, 6],
    idee: 'Medicamentele nu sunt bomboane. Le primești doar de la un adult.',
    sigur: [
      { emoji: '🧑‍⚕️', text: 'Iau medicament doar când mi-l dă părintele sau doctorul.' },
      { emoji: '🗣️', text: 'Dacă găsesc o pastilă, o las acolo și chem un adult.' },
      { emoji: '🍎', text: 'La gustare mâncăm fructe.' },
    ],
    nesigur: [
      { emoji: '💊', text: 'Să gust pastile, chiar dacă par bomboane.' },
      { emoji: '🧴', text: 'Să beau din sticluțe găsite.' },
      { emoji: '🧽', text: 'Să umblu la detergenți și la soluții de curățat.' },
    ],
    ce_spun: 'Spun: „Am găsit o pastilă!” și chem un adult.',
    joc: {
      intrebare: 'Ce poți mânca la gustare?',
      variante: [
        { emoji: '💊', nume: 'pastila colorată' },
        { emoji: '🧴', nume: 'ce e în sticluță' },
        { emoji: '🍎', nume: 'mărul' },
      ],
      corect: 2,
      indiciu: 'Crește în copac și e rotund.',
    },
    seara: {
      intreaba: 'Cine îți dă medicamentul când nu te simți bine?',
      sfat: 'Nu spuneți despre un medicament că e „bomboană”, nici ca să-l ia mai ușor. Țineți medicamentele și detergenții sus, în dulapuri închise. Dacă bănuiți că a înghițit ceva, sunați imediat la 112.',
    },
  },
  {
    id: 'prize', titlu: 'Prizele și firele', emoji: '🔌', varsta: [3, 6],
    idee: 'Prizele și firele sunt doar pentru adulți. Noi nu le atingem.',
    sigur: [
      { emoji: '🧸', text: 'Mă joc departe de prize.' },
      { emoji: '🧑', text: 'Cer unui adult să bage în priză.' },
      { emoji: '🗣️', text: 'Spun unui adult dacă văd un fir rupt.' },
    ],
    nesigur: [
      { emoji: '🔌', text: 'Să umblu la priză.' },
      { emoji: '🧶', text: 'Să trag de fire.' },
      { emoji: '💧', text: 'Să ating aparatele electrice cu mâinile ude.' },
    ],
    ce_spun: 'Chem un adult: „Mă ajuți cu priza, te rog?”',
    joc: {
      intrebare: 'Care e sigur?',
      variante: [
        { emoji: '🧑', nume: 'chem un adult la priză' },
        { emoji: '🔌', nume: 'umblu singur la priză' },
      ],
      corect: 0,
      indiciu: 'Prizele sunt doar pentru adulți.',
    },
    seara: {
      intreaba: 'Pe cine chemi când ceva trebuie băgat în priză?',
      sfat: 'Puneți protecții la prizele la care ajunge copilul și strângeți firele lungi pe după mobilă. Explicați simplu: „Prin priză trece curent electric. Doar adulții umblă la ea.”',
    },
  },
  {
    id: 'oameni-necunoscuti', titlu: 'Oamenii pe care nu-i cunoaștem', emoji: '👋', varsta: [3, 6],
    idee: 'Nu pleci cu nimeni fără să știe părintele tău.',
    sigur: [
      { emoji: '🤝', text: 'Stau lângă părintele meu sau lângă educatoare.' },
      { emoji: '🗣️', text: 'Pot spune tare: „Nu! Întâi întreb părintele.”' },
      { emoji: '🙋', text: 'Spun unui adult de încredere când cineva mă cheamă.' },
    ],
    nesigur: [
      { emoji: '🚗', text: 'Să urc în mașina cuiva fără să știe părintele.' },
      { emoji: '🍬', text: 'Să iau dulciuri de la cineva necunoscut.' },
      { emoji: '🚶', text: 'Să plec cu cineva necunoscut, chiar dacă e drăguț.' },
    ],
    ce_spun: 'Spun: „Nu, mulțumesc! Întâi întreb părintele.” Apoi spun unui adult de încredere.',
    joc: {
      intrebare: 'Un om necunoscut îți spune: „Vino cu mine!” Ce faci?',
      variante: [
        { emoji: '🚶', nume: 'plec cu el' },
        { emoji: '🙅', nume: 'spun „Nu!” și spun unui adult de încredere' },
      ],
      corect: 1,
      indiciu: 'Fără voia părintelui, nu pleci nicăieri.',
    },
    seara: {
      intreaba: 'Cine sunt adulții tăi de încredere?',
      sfat: 'Vorbiți calm, fără povești care sperie. Faceți împreună lista adulților de încredere (3–5 persoane) și stabiliți regula: „Nu pleci cu nimeni fără să știu eu, nici cu cineva cunoscut.” Mulțumiți-i copilului de fiecare dată când vă povestește ceva, chiar și lucruri mici.',
    },
  },
];
