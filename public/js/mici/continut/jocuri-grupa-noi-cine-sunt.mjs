// 🎲 Jocul grupei, jocurile noi: tema anuală „Cine sunt/suntem?”. Pentru fiecare săptămână, câte unul pe zi (luni–vineri):
// ordoneaza: { intrebare, pasi: 4 × '🌱 propoziție' } (grupa mică: 3 cartonașe, fără pasul `mica`, implicit al treilea);
// sorteaza: { intrebare, cosuri: [['🧺 coșul', '🍎 imaginea', …], …] } (2 coșuri; al treilea doar la grupa mare);
// model: 3 × '🍁 nume' (A, B, C: grupa mică AB, mijlocie AAB / ABB, mare ABC);
// memorie: 6 × '🍎 nume' (perechile săptămânii: 3 la grupa mică, 4 la mijlocie, 6 la mare). Texte originale.
export const NOI = {
  'corpul-meu': {
    ordoneaza: [
      { intrebare: 'Cum mirosim o floare?', pasi: ['🚶 Mergem în grădină.', '🌹 Găsim un trandafir.', '👃 Apropiem nasul.', '😊 Miroase frumos!'] },
      { intrebare: 'Ce face inima când alergăm?', pasi: ['🧍 Stăm liniștiți.', '🏃 Alergăm repede.', '💓 Inima bate tare.', '😌 Ne odihnim și bate încet.'] },
      { intrebare: 'Cum ne pregătim de somn?', pasi: ['🛁 Facem baie.', '🪥 Ne spălăm pe dinți.', '📖 Ascultăm o poveste.', '😴 Adormim.'] },
      { intrebare: 'Cum ne spălăm pe dinți?', pasi: ['🧴 Punem pastă pe periuță.', '🦷 Periem dinții.', '💧 Clătim gura.', '😁 Zâmbim cu dinți curați.'] },
      { intrebare: 'Cum trece ziua noastră?', pasi: ['🌅 Ne trezim.', '🏃 Ne jucăm afară.', '🍎 Mâncăm un măr.', '🌙 Noaptea dormim.'] },
    ],
    sorteaza: [
      { intrebare: 'Cu ce vedem și cu ce auzim?', cosuri: [['👀 vedem cu ochii', '🌈 curcubeul', '⭐ steaua', '🖼️ tabloul', '🌸 floarea'], ['👂 auzim cu urechile', '🔔 clopoțelul', '🥁 toba', '🐶 lătratul', '🎵 cântecul']] },
      { intrebare: 'Ce face inima să bată repede și ce o liniștește?', cosuri: [['🐇 bate repede', '🏃 alergatul', '⚽ fotbalul', '🤸 săriturile', '💃 dansul'], ['🐢 bate încet', '😴 somnul', '📖 povestea', '🧘 respirația liniștită', '🛁 baia caldă']] },
      { intrebare: 'Ce e pentru somn și ce e pentru joacă?', cosuri: [['🛏️ la somn', '🧸 ursulețul de pluș', '🌙 luna', '🥱 căscatul', '💤 sforăitul'], ['🎈 la joacă', '⚽ mingea', '🪁 zmeul', '🚲 bicicleta', '🧩 puzzle-ul']] },
      { intrebare: 'Ce e bun pentru dinți și ce nu?', cosuri: [['😁 bun pentru dinți', '🍎 mărul', '🥕 morcovul', '🥛 laptele', '🪥 periuța'], ['🦠 nu e bun pentru dinți', '🍬 bomboana', '🍭 acadeaua', '🍩 gogoașa', '🥤 sucul dulce']] },
      { intrebare: 'Cu ce simțim?', cosuri: [['👀 vedem', '🌈 curcubeul', '🖼️ tabloul', '🌟 steluța'], ['👂 auzim', '🔔 clopoțelul', '🥁 toba', '🎺 trompeta'], ['👃 mirosim', '🌹 trandafirul', '🧄 usturoiul']] },
    ],
    model: [['👀 ochii', '👂 urechea', '👃 nasul'], ['❤️ inima', '💪 brațul', '🦵 piciorul'], ['🌙 luna', '⭐ steaua', '☁️ norul'], ['🦷 dintele', '🪥 periuța', '🧴 pasta'], ['✋ palma', '👃 nasul', '👂 urechea']],
    memorie: ['👀 ochii', '👂 urechea', '👃 nasul', '❤️ inima', '🦷 dintele', '✋ palma'],
  },
  familia: {
    ordoneaza: [
      { intrebare: 'Cum o vizităm pe bunica?', pasi: ['📞 Bunica ne sună.', '🚗 Mergem la ea.', '🤗 Ne îmbrățișăm.', '🍰 Mâncăm prăjitură împreună.'] },
      { intrebare: 'Cum ajutăm la masă?', pasi: ['🍽️ Punem farfuriile.', '🥄 Punem lingurile.', '🍲 Mâncăm împreună.', '🧽 Strângem masa.'] },
      { intrebare: 'Cum ne facem un prieten nou?', pasi: ['👋 Spunem „Bună!”.', '🙂 Spunem cum ne cheamă.', '🧱 Ne jucăm împreună.', '🤝 Suntem prieteni!'] },
      { intrebare: 'Cum așteptăm rândul la leagăn?', pasi: ['🧍 Stăm la rând.', '⏳ Așteptăm puțin.', '🎠 Ne dăm în leagăn.', '🔁 Lăsăm pe altul și ne așezăm iar la rând.'] },
      { intrebare: 'Cum trece o zi în familie?', pasi: ['🌅 Ne trezim acasă.', '🧹 Ajutăm la treabă.', '🧩 Ne jucăm cu prietenii.', '🤗 Seara ne îmbrățișăm.'] },
    ],
    sorteaza: [
      { intrebare: 'Cine e om mare și cine e copil?', cosuri: [['🧑 oameni mari', '👩 mama', '👨 tata', '👵 bunica', '👴 bunicul'], ['🧸 copii', '👶 bebelușul', '👧 surioara', '👦 frățiorul', '🧒 verișorul']] },
      { intrebare: 'Cu ce ajutăm acasă?', cosuri: [['🧹 la curățenie', '🧽 buretele', '🪣 găleata', '🧺 coșul de rufe', '🗑️ coșul de gunoi'], ['🍳 la gătit', '🥚 oul', '🥄 lingura', '🥣 castronul', '🧈 untul']] },
      { intrebare: 'Ce face un prieten bun?', cosuri: [['😊 face un prieten', '🤝 ne ajută', '🤗 ne îmbrățișează', '🧸 împarte jucăria', '👂 ne ascultă'], ['🙁 nu face un prieten', '🏃 fuge cu jucăria', '😝 râde de noi', '🚫 nu ne lasă la joacă', '🙉 nu ne ascultă']] },
      { intrebare: 'Ce împărțim cu prietenii și ce e doar al nostru?', cosuri: [['🤲 împărțim', '🧩 puzzle-ul', '🖍️ creioanele', '⚽ mingea', '🍪 biscuiții'], ['🙋 e doar al meu', '🪥 periuța de dinți', '🥤 paharul meu', '👟 pantofii mei', '🧢 șapca mea']] },
      { intrebare: 'Cine e cine?', cosuri: [['🏠 familia', '👵 bunica', '👨 tata', '👶 bebelușul'], ['🎈 prietenii', '👧 prietena de joacă', '👦 colegul de grupă', '🧒 vecinul de joacă'], ['🐾 animalele casei', '🐱 pisica', '🐶 cățelul']] },
    ],
    model: [['👩 mama', '👨 tata', '👶 bebelușul'], ['🧹 mătura', '🧽 buretele', '🪣 găleata'], ['🤝 mâna', '🤗 îmbrățișarea', '😊 zâmbetul'], ['🍪 biscuitul', '🍎 mărul', '🍌 banana'], ['🏠 casa', '❤️ inima', '🤗 îmbrățișarea']],
    memorie: ['👵 bunica', '👴 bunicul', '👩 mama', '👨 tata', '👶 bebelușul', '🤗 îmbrățișarea'],
  },
  casa: {
    ordoneaza: [
      { intrebare: 'Cum trecem prin casă dimineața?', pasi: ['🛏️ Ne trezim în dormitor.', '🚽 Mergem la baie.', '🍳 Mâncăm în bucătărie.', '🚪 Ieșim pe ușă.'] },
      { intrebare: 'Cum ajunge o scrisoare la noi acasă?', pasi: ['✍️ Bunica scrie scrisoarea.', '📮 O pune la poștă.', '📬 Ajunge în cutia noastră.', '😊 O citim acasă.'] },
      { intrebare: 'Cum facem ordine în cameră?', pasi: ['🧸 Strângem jucăriile.', '📚 Punem cărțile pe raft.', '🛏️ Facem patul.', '✨ Camera e curată!'] },
      { intrebare: 'Ce facem dacă vedem foarfeca mare pe masă?', pasi: ['👀 O vedem pe masă.', '✋ Nu o atingem.', '🗣️ Chemăm un adult.', '👍 Adultul o pune la loc.'] },
      { intrebare: 'Cum se construiește o căsuță?', pasi: ['🧱 Punem cărămizile.', '🪟 Facem ferestrele.', '🏠 Punem acoperișul.', '🏡 Ne mutăm în căsuță.'] },
    ],
    sorteaza: [
      { intrebare: 'În ce cameră stă?', cosuri: [['🍳 în bucătărie', '🍽️ farfuria', '🥄 lingura', '🫖 ceainicul', '🍲 oala'], ['🛁 în baie', '🧼 săpunul', '🪥 periuța', '🧻 hârtia igienică', '🚿 dușul']] },
      { intrebare: 'Cine locuiește în casă și cine afară?', cosuri: [['🏠 în casă', '🐱 pisica', '🐹 hamsterul', '🐠 peștișorul din acvariu', '🦜 papagalul'], ['🌳 afară', '🐦 vrabia', '🐿️ veverița', '🦔 ariciul', '🐌 melcul']] },
      { intrebare: 'Unde punem lucrurile?', cosuri: [['🧺 în cutia de jucării', '🧸 ursulețul', '🚗 mașinuța', '🧱 cuburile', '🪀 yo-yo-ul'], ['👕 în dulap', '👖 pantalonii', '🧦 șosetele', '🧥 geaca', '👗 rochița']] },
      { intrebare: 'Ce putem atinge și ce nu atingem?', cosuri: [['👍 se poate atinge', '🧸 jucăria', '📖 cartea', '🎈 balonul', '🥄 lingurița'], ['✋ nu atingem', '🔥 focul', '🔌 priza', '💊 medicamentele', '♨️ oala fierbinte']] },
      { intrebare: 'În ce cameră?', cosuri: [['🍳 bucătăria', '🍲 oala', '🥄 lingura', '🫖 ceainicul'], ['🛁 baia', '🧼 săpunul', '🪥 periuța', '🧻 hârtia'], ['🛏️ dormitorul', '🧸 ursulețul', '💤 somnul']] },
    ],
    model: [['🛏️ patul', '🛋️ canapeaua', '🚪 ușa'], ['🏠 casa', '🏢 blocul', '🏡 casa cu grădină'], ['🧸 ursulețul', '🚗 mașinuța', '🧱 cubul'], ['🚪 ușa', '🪟 fereastra', '🔑 cheia'], ['🏠 casa', '🌳 copacul', '☀️ soarele']],
    memorie: ['🛏️ patul', '🛁 cada', '🚪 ușa', '🪟 fereastra', '🔑 cheia', '🛋️ canapeaua'],
  },
  hrana: {
    ordoneaza: [
      { intrebare: 'Cum facem o salată de fructe?', pasi: ['🧼 Ne spălăm pe mâini.', '🍎 Spălăm fructele.', '🥣 Le punem în castron.', '😋 Mâncăm salata.'] },
      { intrebare: 'Ce facem când ne e sete?', pasi: ['🥵 Alergăm și ne e sete.', '🥛 Luăm un pahar.', '🚰 Punem apă.', '😊 Bem și ne simțim bine.'] },
      { intrebare: 'Cum pregătim micul dejun?', pasi: ['🥣 Luăm un castron.', '🥛 Punem lapte.', '🌾 Punem cereale.', '😋 Mâncăm cu poftă.'] },
      { intrebare: 'Cum ne spălăm pe mâini?', pasi: ['🚰 Dăm drumul la apă.', '🧼 Ne săpunim bine.', '💧 Clătim spuma.', '🧻 Ne ștergem pe mâini.'] },
      { intrebare: 'Cum ne pregătim de masă?', pasi: ['🧼 Ne spălăm pe mâini.', '🍽️ Punem farfuriile.', '🍲 Mâncăm supa.', '🍎 La desert, un măr.'] },
    ],
    sorteaza: [
      { intrebare: 'Fruct sau legumă?', cosuri: [['🍎 fructe', '🍌 banana', '🍇 strugurii', '🍓 căpșuna', '🍐 para'], ['🥕 legume', '🥦 broccoli', '🥔 cartoful', '🧅 ceapa', '🫑 ardeiul']] },
      { intrebare: 'Ce bem când ne e sete?', cosuri: [['💧 bun de băut', '🚰 apa', '🥛 laptele', '🍵 ceaiul', '🍊 sucul de portocale'], ['🚫 nu se bea', '🧴 șamponul', '🧼 săpunul', '🎨 apa de pictură', '🪣 apa de spălat pe jos']] },
      { intrebare: 'Ce ne dă putere și ce mâncăm doar uneori?', cosuri: [['💪 ne dă putere', '🥚 oul', '🍞 pâinea', '🥛 laptele', '🍌 banana'], ['🍭 doar uneori', '🍬 bomboana', '🍰 tortul', '🍫 ciocolata', '🍩 gogoașa']] },
      { intrebare: 'Când ne spălăm pe mâini?', cosuri: [['🧼 ne spălăm', '🍽️ înainte de masă', '🚽 după toaletă', '🌳 după joaca afară', '🐶 după ce mângâiem cățelul'], ['🙂 nu e nevoie', '📖 când ascultăm o poveste', '🎵 când cântăm', '😴 când dormim', '👀 când privim pe fereastră']] },
      { intrebare: 'Fructe, legume sau lactate?', cosuri: [['🍎 fructe', '🍐 para', '🍒 cireșele', '🍊 portocala'], ['🥕 legume', '🥦 broccoli', '🥔 cartoful', '🫑 ardeiul'], ['🥛 lactate', '🧀 brânza', '🧈 untul']] },
    ],
    model: [['🍎 mărul', '🍌 banana', '🍇 strugurii'], ['💧 picătura', '🥛 paharul', '🚰 robinetul'], ['🥚 oul', '🍞 pâinea', '🥛 laptele'], ['🧼 săpunul', '💧 apa', '✋ palma'], ['🍐 para', '🥕 morcovul', '🧀 brânza']],
    memorie: ['🍎 mărul', '🍌 banana', '🥕 morcovul', '🥦 broccoli', '🥛 laptele', '🍞 pâinea'],
  },
  hainele: {
    ordoneaza: [
      { intrebare: 'Cum ne pregătim de ploaie?', pasi: ['🌧️ Afară plouă.', '🧥 Punem pelerina.', '🥾 Încălțăm cizmele.', '☂️ Luăm umbrela.'] },
      { intrebare: 'În ce ordine ne îmbrăcăm?', pasi: ['🩲 Întâi chiloțeii.', '👕 Apoi tricoul.', '👖 Apoi pantalonii.', '👟 La urmă pantofii.'] },
      { intrebare: 'Cum închidem geaca?', pasi: ['🧥 Punem geaca.', '🤏 Prindem fermoarul jos.', '⬆️ Îl tragem în sus.', '😊 Geaca e închisă!'] },
      { intrebare: 'Cum spălăm hainele?', pasi: ['🧺 Strângem rufele murdare.', '🌀 Mașina le spală.', '☀️ Se usucă la soare.', '👚 Le împăturim în dulap.'] },
      { intrebare: 'Cum ne îmbrăcăm pentru zăpadă?', pasi: ['🧦 Punem șosete groase.', '👖 Punem pantalonii.', '🧥 Punem geaca.', '🧤 La urmă, mănușile.'] },
    ],
    sorteaza: [
      { intrebare: 'Haine de vară sau de iarnă?', cosuri: [['☀️ vara', '🩳 pantalonii scurți', '👒 pălăria de soare', '🩴 papucii', '👕 tricoul'], ['❄️ iarna', '🧣 fularul', '🧤 mănușile', '🧥 geaca groasă', '🥾 cizmele']] },
      { intrebare: 'Ce punem pe cap și ce în picioare?', cosuri: [['🙆 pe cap', '🧢 șapca', '👒 pălăria', '🎩 jobenul', '⛑️ casca'], ['🦶 în picioare', '👟 adidașii', '🥾 cizmele', '🧦 șosetele', '🩴 papucii']] },
      { intrebare: 'Cu ce se închid?', cosuri: [['🔘 cu nasturi', '🧥 paltonul', '👔 cămașa', '🥼 halatul', '🦺 vesta'], ['🎀 cu șiret', '👟 adidașii', '🥾 bocancii', '👞 pantofii', '⛸️ patinele']] },
      { intrebare: 'Ce se spală în mașina de spălat și ce nu?', cosuri: [['🌀 la spălat', '👕 tricoul', '🧦 șosetele', '👖 pantalonii', '🧣 fularul'], ['🚫 nu se spală la mașină', '📱 telefonul', '📖 cartea', '⌚ ceasul', '🖍️ creioanele']] },
      { intrebare: 'Când le purtăm?', cosuri: [['☀️ vara', '🩳 pantalonii scurți', '👒 pălăria', '🩴 papucii'], ['❄️ iarna', '🧣 fularul', '🧤 mănușile', '🥾 cizmele'], ['🌧️ când plouă', '☂️ umbrela', '🧥 pelerina']] },
    ],
    model: [['🧣 fularul', '🧤 mănușile', '🧥 geaca'], ['👕 tricoul', '👖 pantalonii', '🧦 șoseta'], ['🔘 nasturele', '🎀 fundița', '🧷 acul de siguranță'], ['🧺 coșul', '🌀 mașina', '👕 tricoul'], ['🧦 șoseta', '👟 adidasul', '🧢 șapca']],
    memorie: ['👕 tricoul', '👖 pantalonii', '🧦 șosetele', '🧣 fularul', '🧤 mănușile', '👟 adidașii'],
  },
  cresc: {
    ordoneaza: [
      { intrebare: 'Cum am crescut?', pasi: ['👶 Am fost bebeluș.', '🍼 Am băut lapte din biberon.', '🚶 Am învățat să merg.', '🎒 Acum merg la grădiniță.'] },
      { intrebare: 'Cum ne încălțăm singuri?', pasi: ['👟 Luăm pantofii.', '🦶 Băgăm piciorul.', '🎀 Legăm șiretul.', '🙌 Am reușit singuri!'] },
      { intrebare: 'De la cel mai mic la cel mai mare?', pasi: ['🐜 Furnica e foarte mică.', '🐁 Șoricelul e mai mare.', '🐕 Câinele e și mai mare.', '🐘 Elefantul e cel mai mare.'] },
      { intrebare: 'Cum învățăm să mergem pe bicicletă?', pasi: ['⛑️ Punem casca.', '🚲 Ne urcăm pe bicicletă.', '🔁 Încercăm de multe ori.', '🎉 Mergem singuri!'] },
      { intrebare: 'Cum creștem?', pasi: ['👶 Bebeluș în brațe.', '🚶 Primii pași.', '🧒 Copil la grădiniță.', '🎒 Elev la școală.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce folosește un bebeluș și ce folosește un copil mare?', cosuri: [['👶 bebelușul', '🍼 biberonul', '🚼 căruciorul', '🛏️ pătuțul', '🧸 jucăria de pluș'], ['🧒 copilul mare', '🚲 bicicleta', '🎒 ghiozdanul', '✏️ creionul', '🛴 trotineta']] },
      { intrebare: 'Ce pot face singur și la ce cer ajutor?', cosuri: [['💪 singur', '🥄 mănânc cu lingura', '🧦 îmi pun șosetele', '🧼 mă spăl pe mâini', '🧸 strâng jucăriile'], ['🙋 cer ajutor', '🍳 să gătesc la aragaz', '🚗 să traversez strada', '🔌 să pornesc aparatele', '📦 să ridic o cutie grea']] },
      { intrebare: 'Mic sau mare?', cosuri: [['🤏 mici', '🐜 furnica', '🐞 buburuza', '🍒 cireașa', '🐭 șoricelul'], ['🙌 mari', '🐘 elefantul', '🦒 girafa', '🌳 copacul', '🏠 casa']] },
      { intrebare: 'Ce învățăm cu mâinile și ce cu picioarele?', cosuri: [['✋ cu mâinile', '✏️ să desenăm', '✂️ să tăiem cu foarfeca', '👏 să batem din palme', '🧩 să facem puzzle'], ['🦶 cu picioarele', '⚽ să lovim mingea', '🚲 să pedalăm', '🦘 să sărim', '💃 să dansăm']] },
      { intrebare: 'Mic, mijlociu sau mare?', cosuri: [['🤏 mic', '🐜 furnica', '🍓 căpșuna', '🔑 cheița'], ['✋ mijlociu', '🐈 pisica', '⚽ mingea', '🎒 ghiozdanul'], ['🙌 mare', '🐘 elefantul', '🚌 autobuzul']] },
    ],
    model: [['👶 bebelușul', '🧒 copilul', '🧑 omul mare'], ['💪 brațul', '👍 bravo', '⭐ steaua'], ['🐜 furnica', '🐕 câinele', '🐘 elefantul'], ['✏️ creionul', '🎨 paleta', '✂️ foarfeca'], ['👶 bebelușul', '🎒 ghiozdanul', '🚲 bicicleta']],
    memorie: ['👶 bebelușul', '🍼 biberonul', '🚲 bicicleta', '🎒 ghiozdanul', '📏 rigla', '⭐ steaua'],
  },
};
