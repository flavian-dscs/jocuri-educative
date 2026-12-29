// 🎲 Jocul grupei, jocurile noi: tema anuală „Cum este, a fost și va fi aici pe pământ?”. Forma e descrisă în
// jocuri-grupa-noi-cine-sunt.mjs (ordonează, sortează, model pe zile; memoria pe săptămână). Texte originale.
export const NOI = {
  ferma: {
    ordoneaza: [
      { intrebare: 'Cum se naște puișorul?', pasi: ['🐔 Găina face un ou.', '🥚 Găina clocește oul.', '🐣 Puiul iese din ou.', '🐥 Puișorul crește.'] },
      { intrebare: 'Cum ajunge brânza pe masă?', pasi: ['🐄 Vaca mănâncă iarbă.', '🪣 Fermierul o mulge.', '🥛 Avem lapte.', '🧀 Din lapte facem brânză.'] },
      { intrebare: 'Cum începe dimineața la fermă?', pasi: ['🐓 Cocoșul cântă cucurigu.', '🧑‍🌾 Fermierul se trezește.', '🌾 Dă grăunțe găinilor.', '🐔 Găinile ciugulesc.'] },
      { intrebare: 'Cum avem grijă de cal?', pasi: ['🌾 Îi dăm fân.', '💧 Îi dăm apă.', '🧹 Curățăm grajdul.', '🐴 Calul e mulțumit.'] },
      { intrebare: 'Cum ajunge lâna oii în șosete?', pasi: ['🐑 Oaia are lână multă.', '✂️ Fermierul o tunde.', '🧶 Din lână facem fir.', '🧦 Din fir, șosete calde.'] },
    ],
    sorteaza: [
      { intrebare: 'Cine are pene și cine are blană?', cosuri: [['🪶 pene', '🐔 găina', '🦆 rața', '🦃 curcanul', '🐓 cocoșul'], ['🧶 blană', '🐑 oaia', '🐄 vaca', '🐴 calul', '🐇 iepurele']] },
      { intrebare: 'Ce ne dă fiecare?', cosuri: [['🐄 vaca', '🥛 laptele', '🧀 brânza', '🧈 untul'], ['🐑 oaia', '🧶 lâna', '🧦 șosetele de lână', '🧣 fularul de lână'], ['🐔 găina', '🥚 oul', '🍳 omleta']] },
      { intrebare: 'Cine trăiește la fermă și cine în pădure? Spunem și glasul lor!', cosuri: [['🏡 la fermă', '🐄 vaca', '🐖 porcul', '🐐 capra', '🐴 calul'], ['🌲 în pădure', '🐻 ursul', '🦊 vulpea', '🐺 lupul', '🦌 căprioara']] },
      { intrebare: 'Ce mănâncă fiecare?', cosuri: [['🌾 iarbă și fân', '🐄 vaca', '🐴 calul', '🐑 oaia', '🐇 iepurele'], ['🌽 grăunțe', '🐔 găina', '🦆 rața', '🦃 curcanul', '🐓 cocoșul']] },
      { intrebare: 'Ce găsim la fermă?', cosuri: [['🐾 animale', '🐄 vaca', '🐖 porcul', '🐐 capra'], ['🧰 unelte', '🚜 tractorul', '🪣 găleata', '🧺 coșul'], ['🍽️ hrana animalelor', '🌾 fânul', '🌽 porumbul']] },
    ],
    model: [['🐔 găina', '🥚 oul', '🐥 puișorul'], ['🥛 laptele', '🧀 brânza', '🥚 oul'], ['🐄 vaca', '🐖 porcul', '🐑 oaia'], ['🌾 fânul', '💧 apa', '🐴 calul'], ['🐖 porcul', '🐐 capra', '🐴 calul']],
    memorie: ['🐄 vaca', '🐖 porcul', '🐑 oaia', '🐔 găina', '🐴 calul', '🐐 capra'],
  },
  padurea: {
    ordoneaza: [
      { intrebare: 'Cum se pregătește ursul de iarnă?', pasi: ['🍯 Toamna mănâncă mult.', '🕳️ Își caută o vizuină.', '😴 Doarme toată iarna.', '🌷 Primăvara se trezește.'] },
      { intrebare: 'Cum strânge veverița provizii?', pasi: ['🌳 Urcă în copac.', '🌰 Găsește o alună.', '🕳️ O ascunde în scorbură.', '❄️ Iarna o mănâncă.'] },
      { intrebare: 'Ce face ariciul când vine vulpea?', pasi: ['🦔 Ariciul se plimbă.', '🦊 Vulpea se apropie.', '🌰 Ariciul se face ghem cu țepi.', '🌲 Vulpea pleacă mai departe.'] },
      { intrebare: 'Cum își face pasărea cuib?', pasi: ['🌿 Strânge crenguțe.', '🌳 Le duce în copac.', '🥚 Face ouă în cuib.', '🐣 Ies puii.'] },
      { intrebare: 'Cum e copacul în fiecare anotimp?', pasi: ['🌸 Primăvara înflorește.', '🌳 Vara e verde.', '🍂 Toamna își pierde frunzele.', '❄️ Iarna doarme sub zăpadă.'] },
    ],
    sorteaza: [
      { intrebare: 'Cine doarme iarna și cine nu?', cosuri: [['😴 doarme iarna', '🐻 ursul', '🦔 ariciul', '🐢 broasca țestoasă', '🦇 liliacul'], ['👀 e treaz iarna', '🦊 vulpea', '🐺 lupul', '🦌 căprioara', '🐇 iepurele']] },
      { intrebare: 'Ce mănâncă veverița și ce nu-i dăm niciodată?', cosuri: [['🐿️ mănâncă veverița', '🌰 alunele', '🥜 arahidele', '🍄 ciupercile', '🌻 semințele'], ['🚫 nu-i dăm', '🍬 bomboanele', '🍕 pizza', '🍟 cartofii prăjiți', '🍫 ciocolata']] },
      { intrebare: 'Ce înțeapă și ce e moale?', cosuri: [['📌 înțeapă', '🦔 ariciul', '🌵 cactusul', '🌹 tulpina de trandafir', '🌰 coaja de castană'], ['☁️ moale', '🧸 ursulețul de pluș', '🐑 lâna oii', '🪶 pana', '🐇 blana iepurașului']] },
      { intrebare: 'Unde locuiește fiecare?', cosuri: [['🌳 în copac', '🐿️ veverița', '🦉 bufnița', '🐦 pițigoiul'], ['🕳️ în vizuină', '🦊 vulpea', '🐇 iepurele', '🦡 bursucul'], ['🌊 în apă', '🐟 peștele', '🦫 castorul']] },
      { intrebare: 'Ce găsim în pădure?', cosuri: [['🐾 animale', '🐻 ursul', '🦊 vulpea', '🦌 căprioara'], ['🌿 plante', '🌲 bradul', '🍄 ciuperca', '🌳 stejarul'], ['🔍 gâze', '🐜 furnica', '🐞 buburuza']] },
    ],
    model: [['🐻 ursul', '🍯 mierea', '🌲 bradul'], ['🐿️ veverița', '🌰 aluna', '🌳 copacul'], ['🦔 ariciul', '🍎 mărul', '🍂 frunza'], ['🦉 bufnița', '🐿️ veverița', '🦊 vulpea'], ['🌲 bradul', '🍄 ciuperca', '🐻 ursul']],
    memorie: ['🐻 ursul', '🦊 vulpea', '🐿️ veverița', '🦔 ariciul', '🦉 bufnița', '🦌 căprioara'],
  },
  plantele: {
    ordoneaza: [
      { intrebare: 'Cum crește floarea?', pasi: ['🌰 Punem sămânța în pământ.', '💧 O udăm.', '🌱 Răsare.', '🌻 Crește o floare mare.'] },
      { intrebare: 'Planta, de jos în sus: ce vine întâi?', pasi: ['🥕 Rădăcina e în pământ.', '🌿 Tulpina crește în sus.', '🍃 Pe tulpină sunt frunzele.', '🌸 Sus de tot e floarea.'] },
      { intrebare: 'Cum se face cireașa din floare?', pasi: ['🌸 Cireșul înflorește.', '🐝 Vine albina.', '🍃 Petalele cad.', '🍒 Cresc cireșele.'] },
      { intrebare: 'Cum facem supa de legume?', pasi: ['🧺 Culegem legumele.', '🚰 Le spălăm.', '🍲 Fierbem supa.', '😋 Mâncăm cu poftă.'] },
      { intrebare: 'Cum crește boaba de fasole în pahar?', pasi: ['🥤 Punem vată udă în pahar.', '🌰 Punem o boabă.', '🌱 Răsare un firicel.', '🌿 Crește cu frunze.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce îi trebuie plantei și ce nu?', cosuri: [['🌱 îi trebuie', '💧 apa', '☀️ lumina soarelui', '🟫 pământul', '💨 aerul'], ['🚫 nu îi trebuie', '🍬 bomboanele', '📺 televizorul', '🧸 jucăriile', '👟 pantofii']] },
      { intrebare: 'Floare sau copac?', cosuri: [['💐 flori', '🌷 laleaua', '🌹 trandafirul', '🌻 floarea-soarelui', '🌼 margareta'], ['🪵 copaci', '🌳 stejarul', '🌲 bradul', '🌴 palmierul']] },
      { intrebare: 'Ce crește în pom și ce crește jos, lângă pământ?', cosuri: [['🌳 în pom', '🍎 mărul', '🍒 cireașa', '🍐 para', '🍑 piersica'], ['🌱 jos', '🍓 căpșuna', '🍉 pepenele', '🎃 dovleacul', '🥒 castravetele']] },
      { intrebare: 'Ce culoare au legumele?', cosuri: [['🟠 portocalii', '🥕 morcovul', '🎃 dovleacul', '🍊 portocala'], ['🟢 verzi', '🥦 broccoli', '🥒 castravetele', '🥬 salata'], ['🔴 roșii', '🍅 roșia', '🌶️ ardeiul iute']] },
      { intrebare: 'Flori, fructe sau legume?', cosuri: [['💐 flori', '🌷 laleaua', '🌹 trandafirul', '🌼 margareta'], ['🧺 fructe', '🍒 cireșele', '🍐 para', '🍓 căpșuna'], ['🥕 legume', '🥦 broccoli', '🥔 cartoful']] },
    ],
    model: [['🌰 sămânța', '🌱 planta mică', '🌻 floarea'], ['🌿 tulpina', '🍃 frunza', '🌸 floarea'], ['🌸 floarea', '🐝 albina', '🍒 cireașa'], ['🥕 morcovul', '🥔 cartoful', '🥦 broccoli'], ['🌷 laleaua', '🌹 trandafirul', '🌼 margareta']],
    memorie: ['🌰 sămânța', '🌱 răsadul', '🌻 floarea-soarelui', '🌷 laleaua', '🍒 cireșele', '🥕 morcovul'],
  },
  gazele: {
    ordoneaza: [
      { intrebare: 'Ce drum face fluturele?', pasi: ['🥚 Un ou pe frunză.', '🐛 Iese o omidă.', '🌀 Omida se face cocon.', '🦋 Iese fluturele!'] },
      { intrebare: 'Cum fac albinele miere?', pasi: ['🌼 Albina zboară la floare.', '🐝 Strânge nectar.', '🍯 Face miere în stup.', '🥄 Gustăm o linguriță de miere.'] },
      { intrebare: 'Cum cară furnicile o frunză?', pasi: ['🐜 O furnică găsește o frunză.', '📣 Își cheamă prietenele.', '🤝 O ridică împreună.', '🏠 O duc la mușuroi.'] },
      { intrebare: 'Ce face râma după ploaie?', pasi: ['🌧️ Plouă.', '🪱 Râma iese din pământ.', '☀️ Iese soarele.', '🕳️ Râma intră înapoi.'] },
      { intrebare: 'Ce face melcul pe ploaie?', pasi: ['🌧️ Plouă.', '🐌 Melcul iese din cochilie.', '🥬 Mănâncă o frunză.', '☀️ La soare, intră în cochilie.'] },
    ],
    sorteaza: [
      { intrebare: 'Cine zboară și cine merge pe jos?', cosuri: [['☁️ zboară', '🐝 albina', '🐞 buburuza', '🪲 cărăbușul'], ['🌿 merge pe jos', '🐛 omida', '🪱 râma', '🐌 melcul', '🐜 furnica']] },
      { intrebare: 'Ce e dulce și ce e acru?', cosuri: [['🍯 dulce', '🍌 banana', '🍰 prăjitura', '🍓 căpșuna', '🍉 pepenele'], ['😖 acru', '🍋 lămâia', '🍏 mărul verde', '🥒 castravetele murat', '🍊 grepfrutul']] },
      { intrebare: 'Ce e mai ușor de făcut împreună?', cosuri: [['🤝 împreună', '🛋️ mutăm canapeaua', '🎶 cântăm în cor', '🎂 facem un tort mare', '⛺ ridicăm cortul'], ['🙋 singur', '🪥 mă spăl pe dinți', '👟 mă încalț', '😴 dorm', '🍽️ mănânc']] },
      { intrebare: 'Cine stă pe frunză și ce e în pământ?', cosuri: [['🌿 pe frunză', '🐞 buburuza', '🐛 omida', '🐌 melcul', '🦗 greierele'], ['🟫 în pământ', '🪱 râma', '🐜 mușuroiul furnicilor', '🥕 morcovul', '🥔 cartoful']] },
      { intrebare: 'Zboară, merge sau sare?', cosuri: [['☁️ zboară', '🦋 fluturele', '🐝 albina', '🐞 buburuza'], ['🌿 merge', '🐜 furnica', '🐛 omida', '🐌 melcul'], ['⬆️ sare', '🦗 greierele', '🐸 broscuța']] },
    ],
    model: [['🥚 oul', '🐛 omida', '🦋 fluturele'], ['🐝 albina', '🌼 floarea', '🍯 mierea'], ['🐜 furnica', '🍃 frunza', '🌾 spicul'], ['🐞 buburuza', '🪱 râma', '🍃 frunza'], ['🐜 furnica', '🐞 buburuza', '🐝 albina']],
    memorie: ['🐝 albina', '🦋 fluturele', '🐞 buburuza', '🐜 furnica', '🐛 omida', '🐌 melcul'],
  },
  natura: {
    ordoneaza: [
      { intrebare: 'Ce facem după picnic?', pasi: ['🧺 Facem picnic în parc.', '🍌 Rămâne o coajă.', '🗑️ O punem la coș.', '🌳 Parcul rămâne curat.'] },
      { intrebare: 'Ce drum face paharul de plastic?', pasi: ['🥤 Bem sucul.', '♻️ Punem paharul la reciclat.', '🏭 La fabrică se topește.', '🧸 Se face o jucărie nouă.'] },
      { intrebare: 'Cum ne spălăm pe dinți fără să risipim apa?', mica: 3, pasi: ['🚰 Udăm periuța.', '✋ Închidem robinetul.', '🪥 Periem dinții.', '🥛 Clătim cu un pahar de apă.'] },
      { intrebare: 'Cum plantăm un copac?', pasi: ['🕳️ Săpăm o groapă.', '🌱 Punem puietul.', '🪣 Îl udăm.', '🌳 Crește un copac mare.'] },
      { intrebare: 'Cum facem curățenie în parc?', pasi: ['🧤 Punem mănuși.', '🗑️ Strângem gunoaiele.', '♻️ Le sortăm la reciclat.', '🌷 Plantăm flori.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce punem la coș și ce lăsăm în natură?', cosuri: [['🗑️ la coș', '🍌 coaja de banană', '🥤 paharul folosit', '📰 hârtia', '🍬 ambalajul de bomboană'], ['🌳 rămâne în natură', '🍂 frunza', '🪨 piatra', '🌸 floarea', '🐞 buburuza']] },
      { intrebare: 'În ce coș de reciclat?', cosuri: [['🔵 hârtie', '📰 ziarul', '📦 cutia de carton', '✉️ plicul'], ['🟡 plastic și metal', '🧴 flaconul de șampon', '🥤 paharul de plastic', '🥫 conserva goală'], ['🟢 sticlă', '🍯 borcanul gol', '🥛 sticla de lapte']] },
      { intrebare: 'Păstrăm sau risipim apa?', cosuri: [['💧 păstrăm apa', '✋ închidem robinetul', '🥛 bem cât ne trebuie', '🌧️ udăm florile cu apă de ploaie', '🚿 facem duș scurt'], ['😟 risipim apa', '🚰 robinetul lăsat deschis', '🛁 cada plină până sus', '💦 ne stropim fără rost', '🚗 spălăm mașina prea des']] },
      { intrebare: 'Ce ne dă copacul și ce nu?', cosuri: [['🌳 de la copac', '🍎 fructele', '🪵 lemnul', '🍃 umbra frunzelor', '🐦 casa păsărelelor'], ['🏭 nu e de la copac', '🧱 cărămida', '🥛 laptele', '🧊 gheața', '🔋 bateria']] },
      { intrebare: 'Unde ajunge fiecare?', cosuri: [['🗑️ la coș', '🍌 coaja', '🍬 ambalajul', '🧻 șervețelul folosit'], ['♻️ la reciclat', '🥤 paharul de plastic', '📦 cutia de carton', '🥫 conserva'], ['🌳 rămâne în natură', '🍂 frunza', '🪨 piatra']] },
    ],
    model: [['🗑️ coșul', '🌳 copacul', '🌸 floarea'], ['♻️ reciclarea', '📦 cutia', '🥤 paharul'], ['💧 picătura', '🚰 robinetul', '🪣 găleata'], ['🌳 copacul', '🌱 puietul', '💧 apa'], ['♻️ reciclarea', '🌍 Pământul', '🌳 copacul']],
    memorie: ['🌍 Pământul', '♻️ reciclarea', '🗑️ coșul de gunoi', '🌳 copacul', '💧 apa', '🌱 puietul'],
  },
  'animale-departe': {
    ordoneaza: [
      { intrebare: 'Cum bea elefantul apă?', pasi: ['🐘 Elefantului îi e sete.', '🏞️ Merge la lac.', '💧 Trage apa cu trompa.', '😊 Bea și se răcorește.'] },
      { intrebare: 'Cum mănâncă girafa?', pasi: ['🦒 Girafa vede un copac.', '⬆️ Își întinde gâtul.', '🍃 Ajunge la frunze.', '😋 Le mănâncă.'] },
      { intrebare: 'Cum trece cămila deșertul?', pasi: ['🐪 Cămila bea multă apă.', '🏜️ Pornește prin deșert.', '☀️ Merge zile întregi la soare.', '🌴 Ajunge la o oază.'] },
      { intrebare: 'Cum crește puiul de pinguin?', pasi: ['🥚 Mama pinguin face un ou.', '🐧 Tata pinguin îl ține la cald.', '🐣 Iese puiul.', '🌊 Puiul învață să înoate.'] },
      { intrebare: 'Cum călătorim să vedem animalele?', pasi: ['🎒 Facem bagajul.', '✈️ Zburăm cu avionul.', '🗺️ Ajungem departe.', '🦁 Vedem leul!'] },
    ],
    sorteaza: [
      { intrebare: 'Mare sau mic?', cosuri: [['🐘 mari', '🦏 rinocerul', '🦒 girafa', '🐋 balena', '🦛 hipopotamul'], ['🔎 mici', '🦎 șopârla', '🐜 furnica', '🦜 papagalul', '🐸 broscuța']] },
      { intrebare: 'Gât lung sau gât scurt?', cosuri: [['🦒 gât lung', '🦢 lebăda', '🦩 flamingoul', '🦕 dinozaurul cu gât lung', '🦙 lama'], ['🐷 gât scurt', '🐸 broasca', '🐻 ursul', '🐟 peștele', '🐹 hamsterul']] },
      { intrebare: 'În deșert sau la gheață?', cosuri: [['🏜️ în deșert', '🐪 cămila', '🌵 cactusul', '🦎 șopârla', '☀️ soarele fierbinte'], ['❄️ la gheață', '🐧 pinguinul', '🐻‍❄️ ursul polar', '🦭 foca', '🧊 aisbergul']] },
      { intrebare: 'Cine înoată și cine nu?', cosuri: [['🌊 înoată', '🐧 pinguinul', '🐬 delfinul', '🦭 foca', '🐢 țestoasa de mare'], ['🏜️ nu înoată', '🐪 cămila', '🦒 girafa', '🦘 cangurul', '🦓 zebra']] },
      { intrebare: 'Unde trăiește fiecare?', cosuri: [['🏜️ deșert', '🐪 cămila', '🦎 șopârla', '🌵 cactusul'], ['🧊 gheață', '🐧 pinguinul', '🐻‍❄️ ursul polar', '🦭 foca'], ['🌴 junglă', '🐒 maimuța', '🦜 papagalul']] },
    ],
    model: [['🐘 elefantul', '🦒 girafa', '🦁 leul'], ['🦒 girafa', '🌳 copacul', '🍃 frunza'], ['🐪 cămila', '🌵 cactusul', '☀️ soarele'], ['🐧 pinguinul', '🧊 gheața', '🐟 peștele'], ['🦁 leul', '🦓 zebra', '🐘 elefantul']],
    memorie: ['🐘 elefantul', '🦒 girafa', '🐪 cămila', '🐧 pinguinul', '🦁 leul', '🦓 zebra'],
  },
};
