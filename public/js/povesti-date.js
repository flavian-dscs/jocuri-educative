// Poveștile de citit: originale, scrise pentru platformă, câte două pe clasă (I–IV).
// Fiecare pagină are o scenă (emoji mari) și textul; la final, întrebări de înțelegere:
// [întrebarea, răspunsul corect, 'greșit 1|greșit 2|greșit 3', pagina unde se găsește răspunsul].
export const POVESTI = [
  // ---------------------------------------------------------------- clasa I
  {
    id: 'ghemul-rosu',
    titlu: 'Pisica Mimi și ghemul roșu',
    clasa: 1,
    icon: '🐱',
    pagini: [
      { scena: '🐱 🧶', text: 'Mimi este o pisică mică și albă. Ea are un ghem roșu.' },
      { scena: '🧶 ➡️ 🛋️', text: 'Ghemul se rostogolește sub pat. Mimi nu-l mai vede.' },
      { scena: '🐱 🐶', text: 'Cățelul Bobi vine să o ajute. El are nasul lung și miroase tot.' },
      { scena: '🐶 🧶 🐱', text: 'Bobi găsește ghemul. Mimi toarce fericită: „Mulțumesc, Bobi!”' },
    ],
    intrebari: [
      ['Ce culoare are ghemul lui Mimi?', 'roșu', 'albastru|verde|galben', 1],
      ['Unde s-a rostogolit ghemul?', 'sub pat', 'în grădină|pe masă|în cutie', 2],
      ['Cine a ajutat-o pe Mimi?', 'cățelul Bobi', 'o vrabie|bunica|un iepuraș', 3],
      ['Ce i-a spus Mimi lui Bobi?', '„Mulțumesc, Bobi!”', '„Pleacă de aici!”|„Noapte bună!”|„Mai caută!”', 4],
    ],
  },
  {
    id: 'ariciul-casa',
    titlu: 'Ariciul care căuta o casă',
    clasa: 1,
    icon: '🦔',
    pagini: [
      { scena: '🦔 🍂', text: 'Toamna, ariciul Țepușel caută o casă. Vine frigul.' },
      { scena: '🦔 🕳️ 🐇', text: 'El intră într-o groapă. Acolo stă iepurele. „E casa mea!”, spune iepurele.' },
      { scena: '🦔 🌳 🐿️', text: 'Țepușel urcă la un copac. În scorbură stă veverița. „E plin aici!”' },
      { scena: '🦔 🍂 🍂 🍂', text: 'Atunci ariciul strânge frunze uscate. Își face singur un culcuș moale.' },
      { scena: '🦔 💤 ❄️', text: 'Afară ninge. Țepușel doarme cald până la primăvară.' },
    ],
    intrebari: [
      ['Cum îl cheamă pe arici?', 'Țepușel', 'Bobi|Ronțăilă|Pufi', 1],
      ['Cine stătea în groapă?', 'iepurele', 'ursul|vulpea|cârtița', 2],
      ['Din ce și-a făcut ariciul culcușul?', 'din frunze uscate', 'din pietre|din zăpadă|din hârtie', 4],
      ['Până când doarme ariciul?', 'până la primăvară', 'până la prânz|o singură noapte|până la vară', 5],
    ],
  },
  // ---------------------------------------------------------------- clasa a II-a
  {
    id: 'fulgul-curajos',
    titlu: 'Fulgul cel curajos',
    clasa: 2,
    icon: '❄️',
    pagini: [
      { scena: '☁️ ❄️ ❄️ ❄️', text: 'Sus, într-un nor gri, trăia un fulg mic, pe nume Sclipici. Toți frații lui abia așteptau să cadă pe pământ. Doar Sclipici se temea.' },
      { scena: '☁️ ❄️ 🌬️', text: '„Dacă mă pierd? Dacă nu mă vede nimeni?”, se întreba el. Vântul l-a auzit și i-a spus: „Fiecare fulg are rostul lui. Hai, te duc eu!”' },
      { scena: '🌬️ ❄️ 🏘️', text: 'Sclipici a plutit peste case, peste un râu înghețat și peste o pădure de brazi. Lumea de jos era albă și liniștită.' },
      { scena: '⛄ ❄️ 👧', text: 'S-a așezat pe nasul unui om de zăpadă, chiar lângă un morcov. O fetiță l-a văzut strălucind și a strigat: „Ce fulg frumos!”' },
      { scena: '⛄ 😊 ❄️', text: 'Sclipici a înțeles atunci că nu trebuie să-i fie frică de lucrurile noi. Uneori, curajul te duce exact unde trebuie.' },
    ],
    intrebari: [
      ['Cum se numea fulgul?', 'Sclipici', 'Pufi|Fulgușor|Gheorghiță', 1],
      ['De ce se temea fulgul?', 'credea că se va pierde și nu-l va vedea nimeni', 'îi era frig|nu-i plăcea norul|voia să rămână apă', 2],
      ['Cine l-a ajutat să coboare?', 'vântul', 'soarele|o pasăre|fetița', 2],
      ['Unde s-a așezat Sclipici?', 'pe nasul unui om de zăpadă', 'pe un brad|în râu|pe acoperiș', 4],
      ['Ce a învățat fulgul?', 'să nu se teamă de lucrurile noi', 'să stea mereu în nor|să se topească repede|să se ascundă', 5],
    ],
  },
  {
    id: 'casca-lui-andrei',
    titlu: 'Casca lui Andrei',
    clasa: 2,
    icon: '🚲',
    pagini: [
      { scena: '🎁 🚲 👦', text: 'De ziua lui, Andrei a primit o bicicletă albastră și o cască cu fulgere desenate pe ea. Bicicleta i-a plăcut mult, dar casca… deloc.' },
      { scena: '👦 ⛑️ 😒', text: '„E prea mare și mă strânge!”, a spus el, și a lăsat-o în hol. Tata i-a reglat curelușa și i-a explicat că, pe bicicletă, casca e la fel de importantă ca frânele.' },
      { scena: '🚲 🌳 🌳', text: 'A doua zi, Andrei s-a dus în parc cu casca pe cap. Mergea încet pe aleea pentru biciclete, ca să nu sperie pe nimeni.' },
      { scena: '🚲 🍂 💥', text: 'Deodată, roata a lovit o piatră ascunsă în frunze. Andrei a căzut și s-a lovit cu capul de bordură. Casca s-a zgâriat, dar el n-a pățit nimic.' },
      { scena: '👦 ⛑️ 😄', text: 'Acasă, Andrei a desenat încă un fulger pe cască. „E fulgerul norocului”, a spus el. De atunci, nu mai pleacă nicăieri fără ea.' },
    ],
    intrebari: [
      ['Ce a primit Andrei de ziua lui?', 'o bicicletă și o cască', 'o minge și un fluier|un câine|un ceas'],
      ['De ce nu-i plăcea casca la început?', 'credea că e prea mare și îl strânge', 'era roz|era prea grea să o ridice|era a fratelui său', 2],
      ['Pe unde mergea Andrei în parc?', 'pe aleea pentru biciclete', 'pe iarbă|printre mașini|pe scări', 3],
      ['Ce s-a întâmplat când a căzut?', 'casca s-a zgâriat, dar el n-a pățit nimic', 's-a rupt bicicleta|a plâns toată ziua|a pierdut casca', 4],
      ['Care este învățătura poveștii?', 'pe bicicletă purtăm mereu casca', 'bicicletele albastre sunt cele mai bune|nu mergem niciodată în parc|frânele nu sunt importante'],
    ],
  },
  // ---------------------------------------------------------------- clasa a III-a
  {
    id: 'vrabia-bunicii',
    titlu: 'Vrăbiuța din grădina bunicii',
    clasa: 3,
    icon: '🐦',
    pagini: [
      { scena: '🏡 ❄️ 👵 👧', text: 'În vacanța de iarnă, Ioana a mers la bunica, la țară. Grădina era acoperită de zăpadă, iar pomii păreau îmbrăcați în blănuri albe.' },
      { scena: '🐦 🪟 😟', text: 'Într-o dimineață, Ioana a văzut o vrăbiuță zgribulită pe pervaz. Ciugulea gheața, căutând ceva de mâncare. „Bunico, păsărelele nu au ce mânca iarna?”, a întrebat ea.' },
      { scena: '👵 🌻 🥣', text: 'Bunica a zâmbit și a scos dintr-un sac semințe de floarea-soarelui. „Le putem ajuta. Dar nu le dăm pâine, pentru că le face rău. Semințele și grăsimea fără sare le țin de cald.”' },
      { scena: '👧 🔨 🏠', text: 'Împreună, au făcut o căsuță de hrănire dintr-o cutie de lemn și au agățat-o într-un măr, departe de locul unde se plimba motanul vecinilor.' },
      { scena: '🐦 🐦 🐦 🌻', text: 'În câteva zile, la căsuță veneau vrăbii, pițigoi și chiar o pereche de botgroși. Ioana le-a desenat pe toate într-un caiet. Primăvara, grădina bunicii a fost cea mai gălăgioasă din sat.' },
    ],
    intrebari: [
      ['Unde și-a petrecut Ioana vacanța de iarnă?', 'la bunica, la țară', 'la mare|la munte, la o cabană|acasă, în oraș', 1],
      ['Ce făcea vrăbiuța pe pervaz?', 'ciugulea gheața, căutând mâncare', 'cânta vesel|își făcea cuib|se juca cu motanul', 2],
      ['De ce nu le-au dat păsărilor pâine?', 'pentru că le face rău', 'pentru că nu aveau pâine|pentru că păsările nu o văd|pentru că se strică repede', 3],
      ['De ce au agățat căsuța departe de locul motanului?', 'ca păsările să fie în siguranță', 'ca să nu o vadă bunica|ca să fie mai frumoasă|ca să bată soarele în ea', 4],
      ['Ce cuvânt are același înțeles cu „zgribulită”?', 'înfrigurată', 'veselă|grăbită|sătulă'],
    ],
  },
  {
    id: 'ceasul-grabit',
    titlu: 'Ceasul care o lua înainte',
    clasa: 3,
    icon: '⏰',
    pagini: [
      { scena: '⏰ 😴 👦', text: 'Matei întârzia mereu. Dimineața, ceasul suna degeaba, pentru că el apăsa butonul și mai dormea „doar cinci minute”. Cele cinci minute se făceau, de fiecare dată, douăzeci.' },
      { scena: '⏰ ✨ 🗯️', text: 'Într-o seară, ceasul de pe noptieră a vorbit: „M-am săturat să sun degeaba! De mâine o iau înainte cu un sfert de oră.” Matei a crezut că a visat.' },
      { scena: '🏃 🏫 🕗', text: 'A doua zi, Matei a ajuns la școală primul. Curtea era goală, iar doamna învățătoare abia descuia ușa. „Ce s-a întâmplat? Ai venit mai devreme!”, s-a mirat ea.' },
      { scena: '📚 😊 ⏱️', text: 'Fiindcă avea timp, Matei și-a recitit lecția și a ajutat-o pe colega lui să ude florile. La ora de matematică a fost primul care a ridicat mâna.' },
      { scena: '⏰ 🤝 👦', text: 'Seara, Matei i-a șoptit ceasului: „Am înțeles. Nu mai trebuie să o iei înainte. Mă trezesc la prima sonerie.” Ceasul a ticăit mulțumit, sau poate așa i s-a părut lui.' },
    ],
    intrebari: [
      ['Ce făcea Matei când suna ceasul?', 'apăsa butonul și mai dormea', 'se trezea imediat|oprea ceasul și pleca|îl punea în sertar', 1],
      ['Cu cât a hotărât ceasul să o ia înainte?', 'cu un sfert de oră', 'cu o oră|cu cinci minute|cu o zi', 2],
      ['Ce a făcut Matei cu timpul câștigat?', 'și-a recitit lecția și a ajutat-o pe colega lui', 'a dormit în bancă|s-a jucat pe telefon|a plecat acasă', 4],
      ['Câte minute înseamnă un sfert de oră?', '15', '10|25|30'],
      ['Ce a învățat Matei?', 'să se trezească la timp, la prima sonerie', 'că ceasurile sunt periculoase|să nu mai meargă la școală|să doarmă mai mult'],
    ],
  },
  // ---------------------------------------------------------------- clasa a IV-a
  {
    id: 'harta-din-pod',
    titlu: 'Harta din pod',
    clasa: 4,
    icon: '🗺️',
    pagini: [
      { scena: '🏠 📦 🗺️', text: 'Într-o după-amiază ploioasă, Radu și sora lui, Elena, au urcat în podul casei bunicului. Printre cutii prăfuite au găsit o hartă veche, desenată de mână, pe care scria: „Comoara de lângă stejarul cu trei ramuri”.' },
      { scena: '👴 🧭 👦 👧', text: 'Bunicul a râs când a văzut-o. „Am desenat-o eu, când eram de vârsta voastră! Dacă vreți s-o găsiți, aveți nevoie de busolă. Amintiți-vă: acul ei arată mereu nordul.”' },
      { scena: '🧭 ⬆️ 🌳', text: 'Harta spunea: „De la fântână, 30 de pași spre nord, apoi 12 pași spre răsărit.” Copiii au pornit de la fântână, cu busola în mână. Elena număra pașii cu voce tare, iar Radu ținea direcția.' },
      { scena: '🌳 ➡️ 🌅', text: 'După primii 30 de pași s-au oprit lângă gardul livezii. Răsăritul era în dreapta lor, adică spre est, acolo unde soarele apare dimineața. După încă 12 pași, au ajuns la un stejar bătrân cu trei ramuri groase.' },
      { scena: '📦 🎲 ✉️', text: 'Între rădăcini era îngropată o cutie de tablă. Înăuntru au găsit un titirez de lemn, trei bile colorate și un bilet: „Cine a ajuns aici știe să citească o hartă. Asta e adevărata comoară.”' },
    ],
    intrebari: [
      ['Unde au găsit copiii harta?', 'în podul casei bunicului', 'în pivniță|la școală|în grădină', 1],
      ['Ce arată mereu acul busolei?', 'nordul', 'sudul|casa|cea mai apropiată comoară', 2],
      ['Câți pași au făcut copiii în total?', '42', '30|12|18', 3],
      ['În ce parte răsare soarele?', 'la est (răsărit)', 'la vest (apus)|la nord|la sud', 4],
      ['Care era, după bilet, „adevărata comoară”?', 'faptul că știu să citească o hartă', 'titirezul de lemn|bilele colorate|cutia de tablă', 5],
    ],
  },
  {
    id: 'zmeul-lui-tudor',
    titlu: 'Zmeul care nu voia să zboare',
    clasa: 4,
    icon: '🎏',
    pagini: [
      { scena: '🏫 📢 🎏', text: 'Școala a anunțat un concurs de zmeie pe dealul din marginea orașului. Tudor și-a construit zmeul singur: două bețe de bambus, hârtie colorată și o coadă lungă din fundițe.' },
      { scena: '⛰️ 🎏 😞', text: 'În ziua concursului, zmeiele colegilor urcau unul după altul. Al lui Tudor se învârtea în aer și cădea, de fiecare dată, cu nasul în iarbă. Unii copii au început să râdă.' },
      { scena: '👵 🔍 🎏', text: 'Doamna Ilie, profesoara de științe, s-a apropiat. „Uită-te cu atenție: coada e prea scurtă și prea ușoară. Ea ține zmeul drept, ca o cârmă. Și încearcă să alergi cu spatele la vânt.”' },
      { scena: '✂️ 🎀 🎏', text: 'Tudor a mai legat la coadă câteva fundițe din panglica fratelui său. Apoi a așteptat o rafală, a alergat câțiva pași și a slăbit sfoara încet, fără grabă.' },
      { scena: '🎏 ☁️ 🏆', text: 'Zmeul s-a ridicat, s-a legănat puțin și a urcat mai sus decât toate celelalte. Tudor n-a câștigat premiul pentru cel mai frumos zmeu, ci pe cel pentru „cel mai bun inventator”. Pentru el, asta conta mai mult.' },
    ],
    intrebari: [
      ['Din ce și-a construit Tudor zmeul?', 'din bețe de bambus, hârtie colorată și fundițe', 'din plastic și metal|dintr-o pungă|l-a cumpărat de la magazin', 1],
      ['Care era problema zmeului?', 'coada era prea scurtă și prea ușoară', 'hârtia era ruptă|sfoara era prea lungă|nu bătea vântul deloc', 3],
      ['La ce folosește coada zmeului?', 'îl ține drept, ca o cârmă', 'îl face să cadă|îl face mai greu de văzut|e doar pentru decor', 3],
      ['Ce premiu a primit Tudor?', 'pentru cel mai bun inventator', 'pentru cel mai frumos zmeu|niciun premiu|pentru cel mai rapid alergător', 5],
      ['Ce înseamnă „rafală” în poveste?', 'o adiere puternică și scurtă de vânt', 'o ploaie măruntă|un fel de zmeu|o fundiță'],
    ],
  },
];

export const pentruClasa = (clasa) => POVESTI.filter((p) => !clasa || p.clasa === clasa);
