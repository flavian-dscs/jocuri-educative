// 🎲 Jocul grupei, jocurile noi: tema anuală „Cum exprimăm ceea ce simțim?”. Forma e descrisă în
// jocuri-grupa-noi-cine-sunt.mjs (ordonează, sortează, model pe zile; memoria pe săptămână). Texte originale.
export const NOI = {
  emotiile: {
    ordoneaza: [
      { intrebare: 'Ce se întâmplă când primim o surpriză?', pasi: ['🎁 Primim o cutie.', '😮 O deschidem.', '🐶 E un cățel de pluș!', '😄 Ne bucurăm!'] },
      { intrebare: 'Ce facem când un prieten e trist?', pasi: ['😢 Un prieten plânge.', '🚶 Mergem la el.', '❓ Îl întrebăm ce s-a întâmplat.', '🤗 Îl îmbrățișăm.'] },
      { intrebare: 'Cum ne liniștim când suntem furioși?', pasi: ['😠 Simțim furia.', '✋ Ne oprim.', '🌬️ Respirăm adânc de trei ori.', '🗣️ Spunem ce ne supără.'] },
      { intrebare: 'Ce facem când ne e frică de întuneric?', pasi: ['🌙 Se face întuneric.', '😨 Ne e frică.', '💡 Aprindem lumina de veghe.', '😴 Adormim liniștiți.'] },
      { intrebare: 'Ce simțim când turnul cade?', pasi: ['🧱 Construim un turn înalt.', '💥 Turnul cade.', '😢 Suntem triști.', '😄 Îl facem iar și ne bucurăm.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce ne bucură și ce ne întristează?', cosuri: [['😄 ne bucură', '🎈 un balon', '🤗 o îmbrățișare', '🎂 ziua de naștere', '☀️ o zi cu soare'], ['😢 ne întristează', '💔 o jucărie stricată', '🌧️ ploaia când voiam în parc', '🤕 genunchiul julit', '👋 un prieten care pleacă']] },
      { intrebare: 'Ce ne ajută când suntem triști?', cosuri: [['💛 ne ajută', '🤗 o îmbrățișare', '🗣️ să povestim', '🧸 ursulețul preferat', '🎵 un cântec liniștit'], ['🙈 nu ne ajută', '😝 cineva râde de noi', '📢 cineva țipă la noi', '🙅 nimeni nu ne ascultă']] },
      { intrebare: 'Ce facem când suntem furioși?', cosuri: [['👍 e bine', '🌬️ respirăm adânc', '🔢 numărăm până la zece', '🗣️ spunem „Sunt furios!”', '🧸 strângem ursulețul în brațe'], ['👎 nu e bine', '😱 țipăm la colegi', '🧱 aruncăm jucăriile', '🚪 trântim ușa', '🙊 spunem vorbe urâte']] },
      { intrebare: 'Cum se simte copilul?', cosuri: [['😄 bucuros', '🎈 primește un balon', '🎂 are ziua lui', '🎠 se dă în carusel'], ['😢 trist', '💔 i s-a stricat jucăria', '🌧️ nu poate ieși afară', '👋 pleacă prietenul'], ['😨 speriat', '⛈️ tună tare', '🌑 e întuneric']] },
      { intrebare: 'Emoții plăcute sau emoții grele?', cosuri: [['😊 plăcute', '😄 bucuria', '😌 liniștea', '🥰 dragostea', '😮 uimirea'], ['😣 grele', '😢 tristețea', '😠 furia', '😨 frica', '😳 rușinea']] },
    ],
    model: [['😄 bucuria', '🎈 balonul', '☀️ soarele'], ['😢 tristețea', '🤗 îmbrățișarea', '😊 zâmbetul'], ['😠 furia', '🌬️ respirația', '😌 liniștea'], ['😨 frica', '💡 lumina', '🧸 ursulețul'], ['😄 bucuria', '😢 tristețea', '😠 furia']],
    memorie: ['😄 bucuria', '😢 tristețea', '😠 furia', '😨 frica', '😮 uimirea', '🤗 îmbrățișarea'],
  },
  bunatatea: {
    ordoneaza: [
      { intrebare: 'Cum cerem frumos?', pasi: ['🙋 Vrem o cană cu apă.', '🙏 Spunem „Te rog!”.', '🥛 Primim apa.', '💐 Spunem „Mulțumesc!”.'] },
      { intrebare: 'Ce facem când un coleg a căzut?', pasi: ['🏃 Un coleg aleargă.', '🤕 Cade și îl doare genunchiul.', '🙋 Chemăm doamna educatoare.', '🤗 Îi ținem companie.'] },
      { intrebare: 'Ce facem când stricăm ceva din greșeală?', pasi: ['🖍️ Colegul desenează.', '💦 Vărsăm apa pe desen, din greșeală.', '🤝 Spunem „Îmi pare rău!”.', '🎨 Îl ajutăm să facă altul.'] },
      { intrebare: 'Cum ajutăm singuri, fără să ni se ceară?', pasi: ['👀 Vedem că masa e murdară.', '🧽 Luăm buretele.', '✨ Ștergem masa.', '😊 Doamna ne mulțumește.'] },
      { intrebare: 'Cum împărțim o prăjitură?', pasi: ['🍰 Avem o prăjitură.', '🍽️ O împărțim în bucăți.', '🧒 Fiecare primește o bucată.', '😊 Toți spunem „Mulțumesc!”.'] },
    ],
    sorteaza: [
      { intrebare: 'Vorbe frumoase sau vorbe urâte?', cosuri: [['🌸 vorbe frumoase', '🙏 „te rog”', '💐 „mulțumesc”', '👋 „bună dimineața”', '🤝 „îmi pare rău”'], ['🙊 vorbe urâte', '📢 „Dă-mi!”', '🙅 „Nu te las!”', '😤 „Pleacă de aici!”', '😝 „Bleah!”']] },
      { intrebare: 'Cum alinăm un prieten?', cosuri: [['💛 îl alinăm', '🤗 îl îmbrățișăm', '🧸 îi dăm ursulețul', '🗣️ îl întrebăm cum se simte', '🙋 chemăm un adult'], ['🙅 nu ajută', '😂 râdem de el', '🏃 fugim', '🙉 nu-l ascultăm']] },
      { intrebare: 'Cerem iertare sau nu e nevoie?', cosuri: [['🤝 cerem iertare', '🧱 am dărâmat turnul cuiva', '💦 am vărsat apa pe cineva', '🦶 am călcat pe cineva pe picior', '🖍️ am rupt creionul colegului'], ['🙂 nu e nevoie', '🎨 am pictat un soare', '🧩 am terminat puzzle-ul', '🍎 am mâncat un măr', '😴 am dormit la prânz']] },
      { intrebare: 'Cine are nevoie de ajutor?', cosuri: [['🙋 are nevoie', '👵 bunica, cu sacoșa grea', '🐦 puiul căzut din cuib', '🧒 colegul care nu ajunge la raft', '🌱 floarea fără apă'], ['😊 se descurcă', '🦋 fluturele care zboară', '🐶 cățelul care se joacă', '📖 doamna care citește', '🐱 pisica care doarme']] },
      { intrebare: 'Când spunem fiecare vorbă?', cosuri: [['🙏 „te rog”', '🥛 când cerem apă', '🧩 când vrem o jucărie', '🖍️ când vrem un creion'], ['💐 „mulțumesc”', '🎁 când primim un cadou', '🍪 când primim un biscuit', '🧥 când ne ajută cineva cu geaca'], ['🤝 „îmi pare rău”', '💦 când vărsăm apa pe cineva', '🧱 când dărâmăm un turn']] },
    ],
    model: [['🙏 te rog', '💐 mulțumesc', '👋 salut'], ['🤗 îmbrățișarea', '🧸 ursulețul', '💛 inima'], ['🤝 mâinile', '❤️ inima', '😊 zâmbetul'], ['🧽 buretele', '🧹 mătura', '🧺 coșul'], ['🙏 te rog', '🤝 iertarea', '🤗 îmbrățișarea']],
    memorie: ['🙏 te rog', '💐 mulțumesc', '🤗 îmbrățișarea', '🤝 strângerea de mână', '💛 inima', '🎁 cadoul'],
  },
  povestile: {
    ordoneaza: [
      { intrebare: 'Cum citim o carte?', pasi: ['📕 Ne uităm la copertă.', '📖 Deschidem cartea.', '👆 Dăm paginile pe rând.', '🔚 Ajungem la sfârșit.'] },
      { intrebare: 'Cum se face o carte?', pasi: ['✍️ Autorul scrie povestea.', '🎨 Ilustratorul face desenele.', '🖨️ Cartea se tipărește.', '📚 Ajunge la bibliotecă.'] },
      { intrebare: 'Început, mijloc, sfârșit: cum merge povestea pisicuței?', pasi: ['🐱 O pisicuță se plimbă.', '🧶 Găsește un ghem.', '😺 Se joacă cu el.', '😴 Obosită, adoarme.'] },
      { intrebare: 'Cum inventăm o poveste?', pasi: ['🐢 Alegem un personaj.', '🗺️ Alegem un loc.', '❗ Se întâmplă ceva.', '🎉 Povestea se termină cu bine.'] },
      { intrebare: 'Cum ajunge o idee să fie carte?', pasi: ['💭 Avem o idee.', '✍️ Scriem povestea.', '🎨 Facem desenele.', '📚 Citim cartea împreună.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce găsim într-o carte?', cosuri: [['📖 în carte', '🖼️ imaginile', '🔤 literele', '📄 paginile', '📕 coperta'], ['🚫 nu e în carte', '🍕 pizza', '⚽ mingea', '🛁 cada', '🌧️ ploaia adevărată']] },
      { intrebare: 'Ce folosește autorul și ce folosește ilustratorul?', cosuri: [['✍️ autorul scrie', '✏️ creionul', '📝 caietul', '⌨️ tastatura', '🖊️ pixul'], ['🎨 ilustratorul desenează', '🖌️ pensula', '🖍️ creioanele colorate', '🌈 culorile', '🖼️ desenul']] },
      { intrebare: 'Personaj sau loc?', cosuri: [['🎭 personaje', '🐻 ursul', '👸 prințesa', '🐰 iepurașul', '🦊 vulpea'], ['🗺️ locuri', '🏰 castelul', '🌲 pădurea', '🏝️ insula', '🏠 căsuța']] },
      { intrebare: 'Se poate în viață sau doar în povești?', cosuri: [['✅ se poate în viață', '🐶 un cățel care latră', '🌧️ ploaia', '🚌 un autobuz', '🐦 o pasăre care zboară'], ['✨ doar în povești', '🐉 un dragon care vorbește', '🦄 un unicorn', '🚀 un purceluș în rachetă', '🌛 o lună care râde']] },
      { intrebare: 'Personaje, locuri sau lucruri din poveste?', cosuri: [['🎭 personaje', '🐻 ursul', '🐰 iepurașul', '🦊 vulpea'], ['🗺️ locuri', '🏰 castelul', '🌲 pădurea', '🏝️ insula'], ['🎒 lucruri din poveste', '🔑 cheița', '👑 coroana']] },
    ],
    model: [['📕 cartea roșie', '📗 cartea verde', '📘 cartea albastră'], ['✍️ scrisul', '🎨 desenul', '📖 cartea'], ['🐱 pisicuța', '🧶 ghemul', '😴 somnul'], ['🐉 dragonul', '🦄 unicornul', '🏰 castelul'], ['📖 cartea', '🔖 semnul de carte', '📚 raftul']],
    memorie: ['📖 cartea', '✍️ autorul', '🎨 ilustratorul', '🏰 castelul', '🐉 dragonul', '🦄 unicornul'],
  },
  muzica: {
    ordoneaza: [
      { intrebare: 'De la cel mai încet la cel mai tare?', pasi: ['🐭 Șoricelul chițăie încet.', '🐱 Pisica miaună.', '🐶 Câinele latră.', '🦁 Leul rage tare.'] },
      { intrebare: 'Cum pregătim concertul?', pasi: ['🎻 Scoatem instrumentele.', '🎼 Ne uităm la note.', '🎵 Cântăm.', '👏 Publicul aplaudă.'] },
      { intrebare: 'Cum facem cântecul ploii cu palmele?', pasi: ['💧 Picături ușoare: tap-tap.', '🌧️ Ploaie: tap-tap-tap, repede.', '⛈️ Tunetul: bum!', '🌈 Se oprește și apare curcubeul.'] },
      { intrebare: 'Cum cântăm în cor?', pasi: ['🧍 Stăm unul lângă altul.', '👀 Ne uităm la dirijor.', '🎶 Cântăm împreună.', '🙇 Ne înclinăm la final.'] },
      { intrebare: 'Cum facem o tobă dintr-o cutie?', pasi: ['📦 Luăm o cutie goală.', '🎨 O pictăm.', '🥢 Luăm două bețișoare.', '🥁 Batem ritmul!'] },
    ],
    sorteaza: [
      { intrebare: 'Tare sau încet?', cosuri: [['🔊 tare', '🥁 toba mare', '🚒 sirena pompierilor', '⛈️ tunetul', '🦁 leul'], ['🔈 încet', '🤫 șoapta', '🐭 șoricelul', '🍃 frunzele în vânt', '😴 respirația în somn']] },
      { intrebare: 'Cum cântă fiecare instrument?', cosuri: [['✋ batem', '🥁 toba', '🔔 clopoțelul', '👏 palmele'], ['💨 suflăm', '🎺 trompeta', '🎷 saxofonul', '📯 cornul'], ['〰️ ciupim coardele', '🎸 chitara', '🎻 vioara']] },
      { intrebare: 'Repede sau încet?', cosuri: [['⚡ repede', '🐇 iepurele', '🏎️ mașina de curse', '🐝 aripile albinei', '💃 dansul vesel'], ['🐌 încet', '🐢 țestoasa', '😴 cântecul de leagăn', '☁️ norul pe cer', '🦥 leneșul']] },
      { intrebare: 'Ce face un cor frumos?', cosuri: [['🎶 ajută', '👂 ne ascultăm unii pe alții', '👀 ne uităm la dirijor', '🤫 tăcem între cântece', '😊 zâmbim'], ['🙉 nu ajută', '📢 strigăm mai tare ca toți', '🏃 fugim de pe scenă', '🗯️ vorbim când alții cântă', '🙈 nu ne uităm la dirijor']] },
      { intrebare: 'Tare, încet sau liniște?', cosuri: [['🔊 tare', '🥁 toba', '⛈️ tunetul', '🦁 leul'], ['🔈 încet', '🤫 șoapta', '🐭 șoricelul', '🍃 frunzele'], ['🔇 liniște', '😴 somnul', '🌙 noaptea']] },
    ],
    model: [['🔊 tare', '🔈 încet', '🤫 șoapta'], ['🥁 toba', '🎺 trompeta', '🎸 chitara'], ['👏 bătaia din palme', '🦶 bătaia din picior', '👐 mâinile sus'], ['🎤 microfonul', '🎶 notele', '🎼 portativul'], ['🎵 nota', '🥁 toba', '🎤 microfonul']],
    memorie: ['🥁 toba', '🎺 trompeta', '🎸 chitara', '🎻 vioara', '🎹 pianul', '🎤 microfonul'],
  },
  culorile: {
    ordoneaza: [
      { intrebare: 'Ce culori are curcubeul, de sus în jos?', mica: 3, pasi: ['🔴 Roșul e primul.', '🟠 Apoi portocaliul.', '🟡 Apoi galbenul.', '🟢 Apoi verdele.'] },
      { intrebare: 'Cum facem verde?', pasi: ['🟡 Luăm galben.', '🔵 Adăugăm albastru.', '🖌️ Amestecăm cu pensula.', '🟢 A ieșit verde!'] },
      { intrebare: 'Ce culoare are cerul de dimineața până noaptea?', pasi: ['🌅 Dimineața, cerul e roz.', '☀️ La prânz e albastru.', '🌇 Seara e portocaliu.', '🌃 Noaptea e negru.'] },
      { intrebare: 'Cum pictăm ce simțim?', pasi: ['😊 Ne gândim la o zi fericită.', '🎨 Alegem culori vesele.', '🖌️ Pictăm.', '🖼️ Arătăm tabloul prietenilor.'] },
      { intrebare: 'Cum pictăm un curcubeu?', pasi: ['📄 Luăm o foaie.', '🖌️ Înmuiem pensula.', '🌈 Pictăm arcele colorate.', '🖼️ Îl punem pe perete.'] },
    ],
    sorteaza: [
      { intrebare: 'Roșu, galben sau albastru?', cosuri: [['🔴 roșu', '🍓 căpșuna', '🍒 cireașa', '🚒 mașina de pompieri'], ['🟡 galben', '🍋 lămâia', '🌻 floarea-soarelui', '🐥 puișorul'], ['🔵 albastru', '🐳 balena', '💧 picătura']] },
      { intrebare: 'Culori calde sau culori reci?', cosuri: [['🔥 calde', '🔴 roșul', '🟠 portocaliul', '🟡 galbenul', '☀️ soarele'], ['❄️ reci', '🔵 albastrul', '🟢 verdele', '🟣 movul', '💧 apa']] },
      { intrebare: 'Verde sau galben în natură?', cosuri: [['🟢 verde', '🌲 bradul', '🐸 broasca', '🥒 castravetele', '🍀 trifoiul'], ['🟡 galben', '🌻 floarea-soarelui', '🍌 banana', '🐝 albina', '🌽 porumbul']] },
      { intrebare: 'Ce ne trebuie la pictură?', cosuri: [['🖼️ la pictură', '🖌️ pensula', '🎨 paleta', '💧 apa', '📄 foaia'], ['🚫 nu ne trebuie', '🧦 șoseta', '🔑 cheia', '🍳 tigaia', '📱 telefonul']] },
      { intrebare: 'Roșu, verde sau albastru?', cosuri: [['🔴 roșu', '🍎 mărul', '🍓 căpșuna', '🐞 buburuza'], ['🟢 verde', '🐸 broasca', '🥦 broccoli', '🌲 bradul'], ['🔵 albastru', '🐳 balena', '🧢 șapca albastră']] },
    ],
    model: [['🔴 roșu', '🟡 galben', '🔵 albastru'], ['🟢 verde', '🟠 portocaliu', '🟣 mov'], ['🌻 floarea-soarelui', '🍀 trifoiul', '🌹 trandafirul'], ['🎨 paleta', '🖌️ pensula', '🖼️ tabloul'], ['🔴 roșu', '🟢 verde', '🔵 albastru']],
    memorie: ['🎨 paleta', '🖌️ pensula', '🌈 curcubeul', '🖍️ creionul colorat', '🖼️ tabloul', '🌻 floarea-soarelui'],
  },
  teatrul: {
    ordoneaza: [
      { intrebare: 'Cum facem o păpușă din șosetă?', pasi: ['🧦 Luăm o șosetă.', '👀 Lipim doi ochi.', '👄 Desenăm o gură.', '🎭 Păpușa vorbește!'] },
      { intrebare: 'Cum mimăm dimineața, fără cuvinte?', pasi: ['🥱 Căscăm.', '🙆 Ne întindem.', '🪥 Ne spălăm pe dinți.', '👕 Ne îmbrăcăm.'] },
      { intrebare: 'Cum dansează frunza?', pasi: ['🌳 Frunza stă în copac.', '🌬️ Bate vântul.', '💃 Frunza se învârte.', '🍂 Se așază ușor pe jos.'] },
      { intrebare: 'Ce facem la spectacol?', pasi: ['🎟️ Dăm biletul.', '🪑 Ne așezăm.', '🤫 Stăm liniștiți.', '👏 La final aplaudăm.'] },
      { intrebare: 'Cum pregătim o piesă de teatru?', pasi: ['📝 Alegem povestea.', '🎭 Facem măștile.', '🔁 Repetăm.', '👏 Jucăm pentru părinți.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce e la teatru și ce e la piscină?', cosuri: [['🎭 la teatru', '🎟️ biletul', '🧸 păpușa', '💡 reflectorul', '🪑 scaunele publicului'], ['🏊 la piscină', '🩱 costumul de baie', '💦 apa', '🥽 ochelarii de înot', '🩴 papucii']] },
      { intrebare: 'Fără cuvinte: e bucuros sau e trist?', cosuri: [['😄 e bucuros', '🙌 brațele sus', '💃 dansează', '👏 bate din palme', '😁 zâmbește larg'], ['😢 e trist', '🙇 capul plecat', '😭 plânge', '🐌 merge încet', '🙁 colțurile gurii în jos']] },
      { intrebare: 'Mișcări repezi sau lente?', cosuri: [['⚡ repede', '🐇 sărim ca iepurașii', '🐝 bâzâim ca albinele', '🏃 alergăm pe loc', '🌀 ne învârtim'], ['🐢 încet', '🦢 plutim ca lebăda', '🌙 ne legănăm', '🌱 creștem ca o floare', '☁️ plutim ca un nor']] },
      { intrebare: 'Pe scenă sau în public?', cosuri: [['🎭 pe scenă', '🎤 cântărețul', '💃 dansatoarea', '🎻 violonistul', '🤹 jonglerul'], ['🪑 în public', '👏 cei care aplaudă', '🍿 spectatorul cu floricele', '👀 cei care privesc', '👨‍👩‍👧 familia']] },
      { intrebare: 'Teatru, dans sau mimă?', cosuri: [['🎭 teatru', '🎟️ biletul', '🧸 păpușa', '👑 coroana de carton'], ['💃 dans', '🩰 poantele', '🎶 muzica', '🕺 dansatorul'], ['🙊 mimă', '🤐 gura închisă', '🙌 mâinile care vorbesc']] },
    ],
    model: [['🎭 măștile', '🧸 păpușa', '🎟️ biletul'], ['🙆 mâinile sus', '🙇 aplecați', '🧍 drepți'], ['💃 dansatoarea', '🕺 dansatorul', '🎶 muzica'], ['🎟️ biletul', '🪑 scaunul', '👏 aplauzele'], ['🎭 masca', '🩰 poantele', '👑 coroana']],
    memorie: ['🎭 măștile', '🧸 păpușa', '🎟️ biletul', '💃 dansatoarea', '👏 aplauzele', '🎤 microfonul'],
  },
};
