// 🎲 Jocul grupei, jocurile noi: tema anuală „Cine și cum planifică/organizează o activitate?”. Forma e descrisă în
// jocuri-grupa-noi-cine-sunt.mjs (ordonează, sortează, model pe zile; memoria pe săptămână). Texte originale.
export const NOI = {
  transport: {
    ordoneaza: [
      { intrebare: 'Cum plecăm cu mașina la bunici?', pasi: ['🚗 Urcăm în mașină.', '🔒 Ne punem centura.', '🚦 Așteptăm la semafor.', '🏡 Ajungem la bunici.'] },
      { intrebare: 'Cum mergem cu trenul?', pasi: ['🎫 Luăm bilet.', '🚉 Așteptăm în gară.', '🚆 Urcăm în tren.', '👋 Coborâm și facem cu mâna.'] },
      { intrebare: 'Cum plecăm cu barca?', pasi: ['🦺 Punem vesta de salvare.', '⛵ Urcăm în barcă.', '🌬️ Vântul umflă pânza.', '🌊 Plutim pe apă.'] },
      { intrebare: 'Cum călătorim cu avionul?', pasi: ['🧳 Facem bagajul.', '🛫 Avionul decolează.', '☁️ Zburăm peste nori.', '🛬 Avionul aterizează.'] },
      { intrebare: 'Cum ajungem la mare?', pasi: ['🚗 Mergem cu mașina la gară.', '🚆 Luăm trenul.', '⛵ La mare, urcăm în barcă.', '🏖️ Ne jucăm pe plajă.'] },
    ],
    sorteaza: [
      { intrebare: 'Merge pe drum sau pe șine?', cosuri: [['🛣️ pe drum', '🚗 mașina', '🚌 autobuzul', '🚲 bicicleta', '🚚 camionul'], ['🛤️ pe șine', '🚂 locomotiva', '🚋 tramvaiul', '🚇 metroul', '🚆 trenul']] },
      { intrebare: 'Cu motor sau cu puterea noastră?', cosuri: [['⛽ cu motor', '🚗 mașina', '🚆 trenul', '🚌 autobuzul', '🏍️ motocicleta'], ['🦵 cu puterea noastră', '🚲 bicicleta', '🛴 trotineta', '🛹 placa cu rotile', '🛶 canoea']] },
      { intrebare: 'Plutește sau se scufundă?', cosuri: [['🌊 plutește', '🦆 rățușca de cauciuc', '🍃 frunza', '⛵ bărcuța', '🪵 bucata de lemn'], ['⬇️ se scufundă', '🪨 piatra', '⚓ ancora', '🔩 șurubul', '🧲 magnetul']] },
      { intrebare: 'Zboară prin aer sau merge pe pământ?', cosuri: [['☁️ prin aer', '✈️ avionul', '🚁 elicopterul', '🎈 balonul', '🪂 parașuta'], ['🛣️ pe pământ', '🚗 mașina', '🚂 trenul', '🚜 tractorul', '🚲 bicicleta']] },
      { intrebare: 'Pe drum, pe apă sau prin aer?', cosuri: [['🛣️ pe drum', '🚗 mașina', '🚌 autobuzul', '🚚 camionul'], ['🌊 pe apă', '⛵ barca', '🛳️ vaporul', '🚤 șalupa'], ['☁️ prin aer', '✈️ avionul', '🚁 elicopterul']] },
    ],
    model: [['🚗 mașina', '🚌 autobuzul', '🚲 bicicleta'], ['🚂 locomotiva', '🚃 vagonul', '🚉 gara'], ['⛵ barca', '🚤 șalupa', '🛳️ vaporul'], ['✈️ avionul', '☁️ norul', '🚁 elicopterul'], ['🚗 mașina', '✈️ avionul', '⛵ barca']],
    memorie: ['🚗 mașina', '🚌 autobuzul', '🚆 trenul', '✈️ avionul', '⛵ barca', '🚲 bicicleta'],
  },
  'la-gradinita': {
    ordoneaza: [
      { intrebare: 'Cum sosim la grădiniță?', pasi: ['🚪 Intrăm pe ușă.', '👋 Spunem „Bună dimineața!”.', '🧥 Punem haina în dulăpior.', '🧸 Mergem la joacă.'] },
      { intrebare: 'Cum vorbim în cerc?', pasi: ['🙋 Ridicăm mâna.', '⏳ Așteptăm rândul.', '🗣️ Vorbim când ne vine rândul.', '👂 Apoi îi ascultăm pe ceilalți.'] },
      { intrebare: 'Ce facem după joacă?', pasi: ['🧱 Ne-am jucat cu cuburile.', '📦 Le punem în cutie.', '📚 Punem cartea pe raft.', '✨ Sala e în ordine.'] },
      { intrebare: 'Cum trece ziua la grădiniță?', pasi: ['☀️ Ne strângem în cerc.', '🎨 Lucrăm la ateliere.', '🍽️ Mâncăm la prânz.', '🏡 Plecăm acasă.'] },
      { intrebare: 'Cum trece ziua grupei noastre?', pasi: ['👋 Ne salutăm.', '🎵 Cântăm împreună.', '🧹 Facem ordine.', '🤗 Ne luăm la revedere.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce facem la grădiniță și ce facem doar acasă?', cosuri: [['🏫 la grădiniță', '🎨 pictăm', '🎵 cântăm', '🧩 facem puzzle', '📖 ascultăm povești'], ['🏠 doar acasă', '🛁 facem baie în cadă', '🐱 ne jucăm cu pisica noastră', '🛏️ dormim în patul nostru', '🐶 plimbăm cățelul']] },
      { intrebare: 'Ce ne ajută să vorbim pe rând?', cosuri: [['👍 ajută', '🙋 ridicăm mâna', '👂 ascultăm', '⏳ așteptăm', '🤫 vorbim încet'], ['👎 nu ajută', '📢 strigăm', '🙉 nu ascultăm', '🗯️ vorbim toți deodată', '🏃 fugim prin sală']] },
      { intrebare: 'La ce colț stă fiecare?', cosuri: [['🖼️ la colțul de artă', '🖍️ creioanele', '🖌️ pensula', '✂️ foarfeca'], ['📚 la colțul de carte', '📖 cartea', '🔖 semnul de carte', '📰 revista'], ['🧸 la jucării', '🚗 mașinuța', '🪀 yo-yo-ul']] },
      { intrebare: 'În sală sau în curte?', cosuri: [['🏫 în sală', '🧩 puzzle-ul', '🎨 pictura', '📖 povestea', '🎹 pianul'], ['🌳 în curte', '⚽ mingea', '🪁 zmeul', '🪣 găletușa de nisip', '🌼 florile din curte']] },
      { intrebare: 'Artă, muzică sau povești?', cosuri: [['🖼️ artă', '🖌️ pensula', '🖍️ creionul colorat', '✂️ foarfeca'], ['🎵 muzică', '🥁 toba', '🎹 pianul', '🎺 trompeta'], ['📚 povești', '📖 cartea', '🔖 semnul de carte']] },
    ],
    model: [['🎨 paleta', '🧩 piesa de puzzle', '📖 cartea'], ['🙋 mâna sus', '👂 urechea', '🗣️ vorbitul'], ['🧱 cubul', '📦 cutia', '🧸 ursulețul'], ['☀️ dimineața', '🍽️ masa', '😴 somnul'], ['🖍️ creionul', '🥁 toba', '📖 cartea']],
    memorie: ['🧸 ursulețul', '🧩 puzzle-ul', '🎨 paleta', '📖 cartea', '🖍️ creionul colorat', '🥁 toba'],
  },
  petrecerea: {
    ordoneaza: [
      { intrebare: 'Cum plănuim petrecerea?', pasi: ['📝 Facem o listă.', '✉️ Trimitem invitațiile.', '🎈 Pregătim sala.', '🎉 Petrecerea începe!'] },
      { intrebare: 'Cum facem o invitație?', pasi: ['📄 Luăm o foaie.', '🖍️ Desenăm baloane.', '✍️ Scriem ziua și ora, cu ajutorul doamnei.', '📬 O dăm prietenului.'] },
      { intrebare: 'Cum punem masa?', pasi: ['🧺 Punem fața de masă.', '🍽️ Punem farfuriile.', '🥤 Punem paharele.', '🍰 La urmă, tortul.'] },
      { intrebare: 'Ce facem după petrecere?', pasi: ['🍽️ Strângem farfuriile.', '♻️ Sortăm gunoiul.', '🧹 Măturăm.', '😊 Sala e curată!'] },
      { intrebare: 'Cum trece ziua petrecerii?', pasi: ['📝 Plănuim.', '✉️ Invităm.', '🎂 Sărbătorim.', '🧹 Facem ordine.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce ne trebuie la petrecere?', cosuri: [['🎉 la petrecere', '🎈 baloanele', '🎂 tortul', '🎁 cadoul', '🎶 muzica'], ['🚫 nu ne trebuie', '🛏️ patul', '🪥 periuța', '🚿 dușul', '🧤 mănușile de iarnă']] },
      { intrebare: 'Ce punem pe invitație?', cosuri: [['✉️ pe invitație', '📅 ziua', '🕒 ora', '📍 locul', '🎈 un desen vesel'], ['🚫 nu punem', '🧦 șoseta', '🥄 lingura', '🧽 buretele', '🧅 ceapa']] },
      { intrebare: 'De mâncat sau de jucat?', cosuri: [['🍰 de mâncat', '🍪 biscuiții', '🍓 căpșunile', '🥪 sendvișul', '🍉 pepenele'], ['🎲 de jucat', '🎈 balonul', '🪀 yo-yo-ul', '🧩 puzzle-ul', '🪁 zmeul']] },
      { intrebare: 'Unde le punem după petrecere?', cosuri: [['♻️ la reciclat', '🥤 paharul de plastic', '📦 cutia de carton', '📰 hârtia'], ['🗑️ la gunoi', '🍌 coaja de banană', '🧻 șervețelul folosit', '🍬 ambalajul'], ['🧺 păstrăm', '🎈 balonul întreg', '🎁 cadoul']] },
      { intrebare: 'Înainte sau după petrecere?', cosuri: [['⏳ înainte', '📝 lista', '✉️ invitația', '🎈 umflăm baloanele', '🍰 facem tortul'], ['✅ după', '🧹 măturăm', '♻️ sortăm gunoiul', '🍽️ spălăm vasele', '💌 spunem mulțumesc']] },
    ],
    model: [['🎈 balonul', '🎂 tortul', '🎁 cadoul'], ['✉️ plicul', '📄 foaia', '🖍️ creionul'], ['🍽️ farfuria', '🥤 paharul', '🍴 tacâmurile'], ['🧹 mătura', '🗑️ coșul', '♻️ reciclarea'], ['🎉 confetti', '🎈 balonul', '🎂 tortul']],
    memorie: ['🎈 balonul', '🎂 tortul', '🎁 cadoul', '✉️ invitația', '🎉 confetti', '🧹 mătura'],
  },
  timpul: {
    ordoneaza: [
      { intrebare: 'Cum trece ziua noastră?', pasi: ['🌅 Dimineața ne trezim.', '🥣 Mâncăm micul dejun.', '🍲 La prânz mâncăm supa.', '🌙 Seara ne culcăm.'] },
      { intrebare: 'În ce ordine vin zilele săptămânii?', mica: 3, pasi: ['1️⃣ Luni e prima zi.', '2️⃣ Marți e a doua.', '3️⃣ Miercuri e a treia.', '4️⃣ Joi e a patra.'] },
      { intrebare: 'În ce ordine vin anotimpurile?', pasi: ['🌷 Primăvara înfloresc florile.', '☀️ Vara e cald.', '🍂 Toamna cad frunzele.', '❄️ Iarna ninge.'] },
      { intrebare: 'Cum merge ceasul înainte?', mica: 3, pasi: ['🕐 E ora unu.', '🕑 E ora două.', '🕒 E ora trei.', '🕓 E ora patru.'] },
      { intrebare: 'Cum trece ziua de naștere?', pasi: ['📅 Numărăm zilele.', '🎂 Vine ziua mea.', '🕯️ Suflăm în lumânări.', '🎉 Am un an în plus!'] },
    ],
    sorteaza: [
      { intrebare: 'Dimineața, la prânz sau seara?', cosuri: [['🌅 dimineața', '🐓 cocoșul', '🥣 micul dejun', '🪥 spălatul pe dinți'], ['☀️ la prânz', '🍲 supa', '🏃 joaca afară', '🕛 ora douăsprezece'], ['🌙 seara', '😴 somnul', '⭐ stelele']] },
      { intrebare: 'Durează puțin sau durează mult?', cosuri: [['⚡ puțin', '👏 o bătaie din palme', '😉 o clipire', '🤧 un strănut', '👋 un salut'], ['🐢 mult', '😴 somnul de noapte', '🌱 creșterea unei flori', '🚂 o călătorie cu trenul', '🎂 un an întreg']] },
      { intrebare: 'Primăvara, vara sau toamna?', cosuri: [['🌷 primăvara', '🐣 puișorii', '🌱 iarba nouă', '🌸 florile de cireș'], ['☀️ vara', '🍉 pepenele', '🏖️ plaja', '🍦 înghețata'], ['🍂 toamna', '🍎 merele', '🎃 dovleacul']] },
      { intrebare: 'Ce ne arată timpul și ce nu?', cosuri: [['🕰️ arată timpul', '⏰ ceasul deșteptător', '⌚ ceasul de mână', '⏳ clepsidra', '📅 calendarul'], ['❓ nu arată timpul', '📏 rigla', '⚖️ cântarul', '🌡️ termometrul', '🧭 busola']] },
      { intrebare: 'Azi sau demult?', cosuri: [['🚀 azi', '🚗 mașina', '📱 telefonul', '💡 becul', '🚁 elicopterul'], ['⌛ demult', '🐎 calul cu trăsura', '🕯️ lumânarea', '📜 scrisoarea pe pergament', '🏰 castelul']] },
    ],
    model: [['🌅 dimineața', '☀️ prânzul', '🌙 seara'], ['📅 calendarul', '⏰ ceasul', '⏳ clepsidra'], ['🌷 primăvara', '☀️ vara', '🍂 toamna'], ['🕐 ora unu', '🕑 ora două', '🕒 ora trei'], ['⏰ ceasul', '📅 calendarul', '🎂 tortul']],
    memorie: ['⏰ ceasul', '⏳ clepsidra', '📅 calendarul', '🌅 dimineața', '🌙 noaptea', '🍂 toamna'],
  },
  constructii: {
    ordoneaza: [
      { intrebare: 'Cum se construiește o casă?', pasi: ['🕳️ Săpăm fundația.', '🧱 Ridicăm pereții.', '🏠 Punem acoperișul.', '🎨 Vopsim casa.'] },
      { intrebare: 'Cum construim turnul după plan?', pasi: ['📝 Desenăm planul.', '🟦 Jos, cubul albastru.', '🟩 Apoi cubul verde.', '🟥 Sus, cubul roșu.'] },
      { intrebare: 'Cum se pregătește constructorul?', pasi: ['⛑️ Pune casca.', '🦺 Pune vesta.', '🧰 Ia trusa de unelte.', '🏗️ Începe lucrul.'] },
      { intrebare: 'Cum facem un pod peste râu?', pasi: ['🏞️ Avem un râu.', '🪵 Punem stâlpi.', '🌉 Facem podul.', '🚶 Trecem pe pod.'] },
      { intrebare: 'Cum construim împreună?', pasi: ['📝 Facem planul.', '⛑️ Punem casca.', '🧱 Construim pereții.', '🏡 Casa e gata!'] },
    ],
    sorteaza: [
      { intrebare: 'Din ce e făcut?', cosuri: [['🪵 din lemn', '🪑 scaunul', '🚪 ușa', '🛶 canoea', '🎻 vioara'], ['🧱 din cărămidă', '🏠 casa', '🏫 școala', '🏭 fabrica'], ['🪟 din sticlă', '🥛 paharul', '👓 ochelarii']] },
      { intrebare: 'Pătrate sau cercuri?', cosuri: [['🟦 pătrate', '🟥 pătratul roșu', '🟩 pătratul verde', '🟨 pătratul galben', '🟫 pătratul maro'], ['🔵 cercuri', '🔴 cercul roșu', '🟢 cercul verde', '🟡 cercul galben', '⚽ mingea']] },
      { intrebare: 'Unealtă sau jucărie?', cosuri: [['🧰 unelte', '🔨 ciocanul', '🪚 fierăstrăul', '🔧 cheia franceză', '🪛 șurubelnița'], ['🧸 jucării', '🪀 yo-yo-ul', '🪁 zmeul', '🎲 zarul', '🧩 puzzle-ul']] },
      { intrebare: 'Pe pod sau sub pod?', cosuri: [['🌉 pe pod', '🚗 mașina', '🚶 omul', '🚲 bicicleta', '🚆 trenul'], ['🌊 sub pod', '⛵ barca', '🐟 peștele', '🦆 rața', '💧 apa râului']] },
      { intrebare: 'Ce folosim la construit?', cosuri: [['🧰 unelte', '🔨 ciocanul', '🪚 fierăstrăul', '🪛 șurubelnița'], ['🧱 materiale', '🪵 lemnul', '🪨 piatra', '🪟 geamul'], ['🚧 mașini de construcții', '🏗️ macaraua', '🚚 camionul']] },
    ],
    model: [['🧱 cărămida', '🪵 lemnul', '🪟 fereastra'], ['🟥 roșu', '🟦 albastru', '🟨 galben'], ['🔨 ciocanul', '🔧 cheia', '🪛 șurubelnița'], ['🌉 podul', '🚗 mașina', '⛵ barca'], ['🏗️ macaraua', '🚧 bariera', '⛑️ casca']],
    memorie: ['🧱 cărămida', '🔨 ciocanul', '⛑️ casca', '🏗️ macaraua', '🌉 podul', '🪚 fierăstrăul'],
  },
  strada: {
    ordoneaza: [
      { intrebare: 'Cum mergem pe jos până la magazin?', pasi: ['🏠 Ieșim din casă.', '🤝 Îl luăm de mână pe adult.', '🚶 Mergem pe trotuar.', '🏪 Ajungem la magazin.'] },
      { intrebare: 'Ce facem la semafor?', pasi: ['🚦 Ne oprim la semafor.', '🔴 Omulețul e roșu: așteptăm.', '🟢 Omulețul se face verde.', '🚶 Traversăm.'] },
      { intrebare: 'Cum traversăm pe zebră?', pasi: ['🦓 Mergem la trecerea de pietoni.', '✋ Ne oprim pe marginea trotuarului.', '👀 Ne uităm în stânga și în dreapta.', '🚶 Traversăm cu adultul de mână.'] },
      { intrebare: 'Cum mergem seara spre casă?', pasi: ['🌆 Se întunecă.', '🦺 Punem vesta reflectorizantă.', '🔦 Luăm lanterna.', '🏡 Ajungem acasă în siguranță.'] },
      { intrebare: 'Cum mergem pe jos la grădiniță?', pasi: ['🤝 Îl luăm de mână pe adult.', '🚶 Mergem pe trotuar.', '🚦 Așteptăm verdele.', '🏫 Ajungem la grădiniță.'] },
    ],
    sorteaza: [
      { intrebare: 'Pe trotuar sau pe drumul mașinilor?', cosuri: [['🚶 pe trotuar', '🧒 copilul', '👵 bunica', '🐕 cățelul în lesă', '🧓 bunicul'], ['🛣️ pe drum', '🚗 mașina', '🚌 autobuzul', '🚚 camionul', '🏍️ motocicleta']] },
      { intrebare: 'Roșu sau verde?', cosuri: [['🔴 roșu', '🍎 mărul', '🍓 căpșuna', '🚒 mașina de pompieri', '🛑 semnul stop'], ['🟢 verde', '🍏 mărul verde', '🥒 castravetele', '🐸 broscuța', '🌲 bradul']] },
      { intrebare: 'Ce e sigur pe stradă și ce e periculos?', cosuri: [['👍 sigur', '🦓 traversăm pe zebră', '🤝 ținem adultul de mână', '👀 ne uităm în ambele părți', '🚦 așteptăm verdele'], ['⚠️ periculos', '🏃 fugim pe stradă', '⚽ alergăm după minge pe drum', '📱 ne uităm în telefon când traversăm', '🚗 ne jucăm lângă mașini']] },
      { intrebare: 'Ce se vede bine noaptea și ce nu?', cosuri: [['✨ se vede noaptea', '🦺 vesta reflectorizantă', '🔦 lanterna', '💡 becul', '🚲 farul bicicletei'], ['🌑 nu se vede', '🧥 geaca neagră', '🐈‍⬛ pisica neagră', '🌳 copacul în întuneric', '🎩 pălăria neagră']] },
      { intrebare: 'Pietoni, vehicule sau semne?', cosuri: [['🚶 pietonii', '🧒 copilul', '👵 bunica', '🐕 cățelul'], ['🚗 vehiculele', '🚌 autobuzul', '🚲 bicicleta', '🚑 ambulanța'], ['🚦 semnele străzii', '🦓 zebra', '🛑 semnul stop']] },
    ],
    model: [['🚶 pietonul', '🚗 mașina', '🌳 copacul'], ['🔴 roșu', '🟡 galben', '🟢 verde'], ['🦓 zebra', '🚦 semaforul', '🚶 pietonul'], ['🦺 vesta', '🔦 lanterna', '🌙 luna'], ['🚦 semaforul', '🚗 mașina', '🦓 zebra']],
    memorie: ['🚦 semaforul', '🦓 zebra', '🦺 vesta', '🚶 pietonul', '🚗 mașina', '🛑 semnul stop'],
  },
};
