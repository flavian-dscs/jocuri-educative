// 🎲 Jocul grupei, jocurile noi: tema anuală „Când, cum și de ce se întâmplă?”. Forma e descrisă în
// jocuri-grupa-noi-cine-sunt.mjs (ordonează, sortează, model pe zile; memoria pe săptămână). Texte originale.
export const NOI = {
  toamna: {
    ordoneaza: [
      { intrebare: 'Ce se întâmplă cu frunza?', pasi: ['🌿 Vara, frunza e verde.', '🍂 Toamna se îngălbenește.', '🍁 Cade din copac.', '🍃 Vântul o duce departe.'] },
      { intrebare: 'Cum ajunge mărul pe masă?', pasi: ['🌳 Mărul crește în pom.', '🧺 Îl culegem în coș.', '🚰 Îl spălăm.', '😋 Îl mâncăm.'] },
      { intrebare: 'Unde pleacă rândunica toamna?', pasi: ['🌞 Vara, rândunica e la noi.', '🍂 Toamna se face frig.', '🐦 Rândunica zboară departe.', '🌴 Iernează unde e cald.'] },
      { intrebare: 'Ce facem într-o zi rece de toamnă?', pasi: ['🌡️ Afară e frig.', '🧥 Luăm geaca groasă.', '🧣 Punem fularul.', '😊 Ne e cald și bine.'] },
      { intrebare: 'Cum se pregătește natura de iarnă?', pasi: ['🍂 Frunzele cad.', '🐦 Păsările pleacă.', '🐿️ Veverița strânge alune.', '❄️ Vine iarna.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce e de toamnă și ce e de vară?', cosuri: [['🍂 toamna', '🍁 frunza ruginie', '🌰 castana', '🍄 ciuperca', '🎃 dovleacul'], ['☀️ vara', '🍉 pepenele', '🌻 floarea-soarelui', '🏖️ plaja', '🍦 înghețata']] },
      { intrebare: 'Ce culegem din pom și ce scoatem din pământ?', cosuri: [['🌳 din pom', '🍎 mărul', '🍐 para', '🌰 castana', '🍏 mărul verde'], ['🟫 din pământ', '🥕 morcovul', '🥔 cartoful', '🧅 ceapa', '🧄 usturoiul']] },
      { intrebare: 'Cine pleacă la cald și cine rămâne la noi?', cosuri: [['🌴 pleacă la cald', '🐦 rândunica', '🦆 rața sălbatică', '🦢 lebăda'], ['🏡 rămâne la noi', '🦉 bufnița', '🐿️ veverița', '🦔 ariciul', '🦊 vulpea']] },
      { intrebare: 'Ce ne ține de cald și ce ne răcorește?', cosuri: [['🔥 ne ține de cald', '🧥 geaca groasă', '🧣 fularul', '🧤 mănușile', '🍵 ceaiul cald'], ['🧊 ne răcorește', '🍦 înghețata', '🩳 pantalonii scurți', '🌬️ vântul', '🥤 sucul rece']] },
      { intrebare: 'Unde le găsim toamna?', cosuri: [['🌲 în pădure', '🍄 ciuperca', '🌰 castana', '🦔 ariciul'], ['🏡 în grădină', '🎃 dovleacul', '🥕 morcovul', '🍎 mărul'], ['☁️ pe cer', '🐦 păsările călătoare', '🌧️ ploaia']] },
    ],
    model: [['🍁 frunza', '🌰 castana', '🍄 ciuperca'], ['🍎 mărul', '🍐 para', '🍇 strugurii'], ['🐦 pasărea', '☁️ norul', '🍂 frunza'], ['🧥 geaca', '🧣 fularul', '🧤 mănușa'], ['🎃 dovleacul', '🍂 frunza', '🌰 castana']],
    memorie: ['🍂 frunza', '🌰 castana', '🍄 ciuperca', '🎃 dovleacul', '🍎 mărul', '🦔 ariciul'],
  },
  apa: {
    ordoneaza: [
      { intrebare: 'Cum bea floarea apă?', pasi: ['🌷 Floarea are sete.', '💧 O udăm.', '🌱 Rădăcina bea apa.', '🌸 Floarea se înviorează.'] },
      { intrebare: 'De unde vine ploaia?', pasi: ['☀️ Soarele încălzește apa.', '♨️ Apa se face abur.', '☁️ Aburul face nori.', '🌧️ Din nori plouă.'] },
      { intrebare: 'Cum facem baloane de săpun?', pasi: ['🥣 Punem apă în castron.', '🧼 Adăugăm săpun.', '🥄 Amestecăm ușor.', '🎈 Suflăm baloane de săpun!'] },
      { intrebare: 'Cum hrănim peștișorul?', pasi: ['🐠 Peștișorul înoată.', '🥫 Luăm hrana lui.', '🤏 Punem puțină în apă.', '😋 Peștișorul mănâncă.'] },
      { intrebare: 'Ce drum face picătura?', pasi: ['☁️ Picătura e în nor.', '🌧️ Cade ca ploaie.', '🏞️ Ajunge în râu.', '🌊 Ajunge în mare.'] },
    ],
    sorteaza: [
      { intrebare: 'Cine are nevoie de apă și cine nu?', cosuri: [['💧 are nevoie de apă', '🌻 floarea', '🐟 peștele', '🐶 cățelul', '🧒 copilul'], ['🚫 nu are nevoie', '🪨 piatra', '🧸 ursulețul de pluș', '🚗 mașinuța', '🧱 cărămida']] },
      { intrebare: 'Ce luăm când plouă și ce luăm când e soare?', cosuri: [['🌧️ când plouă', '☂️ umbrela', '🥾 cizmele de cauciuc', '🧥 pelerina'], ['☀️ când e soare', '🕶️ ochelarii de soare', '👒 pălăria', '🧴 crema de soare', '🩳 pantalonii scurți']] },
      { intrebare: 'Ce se spală cu apă și săpun?', cosuri: [['🧼 se spală', '✋ mâinile', '🍽️ farfuria', '👕 tricoul', '🐶 cățelul, la baie'], ['🚫 nu se spală cu apă', '📖 cartea', '📱 telefonul', '🍞 pâinea', '🖼️ tabloul']] },
      { intrebare: 'Cine trăiește în apă și cine pe uscat?', cosuri: [['🌊 în apă', '🐟 peștele', '🐙 caracatița', '🐳 balena', '🦀 crabul'], ['🌳 pe uscat', '🐄 vaca', '🦁 leul', '🐇 iepurele', '🐒 maimuța']] },
      { intrebare: 'Cine folosește apa?', cosuri: [['🌱 plantele', '🌻 floarea', '🌳 copacul', '🌵 cactusul'], ['🐾 animalele', '🐟 peștele', '🐘 elefantul', '🦆 rața'], ['🧒 oamenii', '🚿 la duș', '🥛 când bem']] },
    ],
    model: [['💧 picătura', '🌱 planta', '🌷 floarea'], ['☁️ norul', '🌧️ ploaia', '☀️ soarele'], ['🧼 săpunul', '💧 apa', '🛁 cada'], ['🐟 peștele', '🐠 peștișorul', '🐙 caracatița'], ['🌊 valul', '🐟 peștele', '⛵ barca']],
    memorie: ['💧 picătura', '🌧️ ploaia', '☁️ norul', '🐟 peștele', '🧼 săpunul', '☂️ umbrela'],
  },
  iarna: {
    ordoneaza: [
      { intrebare: 'Cum vine iarna?', pasi: ['🍂 Toamna e răcoare.', '🌬️ Bate vânt rece.', '🌨️ Începe să ningă.', '⛄ E iarnă!'] },
      { intrebare: 'Cum facem un om de zăpadă?', pasi: ['❄️ Facem un bulgăre mare.', '☃️ Punem un bulgăre mic deasupra.', '🥕 Punem un morcov pe post de nas.', '⛄ Omul de zăpadă e gata!'] },
      { intrebare: 'Cum ne îmbrăcăm în straturi?', pasi: ['👕 Întâi un tricou.', '🧶 Apoi un pulover.', '🧥 Apoi geaca.', '🧤 La urmă, mănușile.'] },
      { intrebare: 'Ce se întâmplă cu bulgărele în casă?', pasi: ['❄️ Aducem un bulgăre.', '🥣 Îl punem în castron, în casă.', '⏳ Așteptăm puțin.', '💧 S-a făcut apă!'] },
      { intrebare: 'Cum trece o zi de iarnă?', pasi: ['🌨️ Ninge afară.', '🧥 Ne îmbrăcăm gros.', '🛷 Ne dăm cu sania.', '🍵 Bem un ceai cald.'] },
    ],
    sorteaza: [
      { intrebare: 'Iarna sau vara?', cosuri: [['❄️ iarna', '⛄ omul de zăpadă', '🛷 sania', '🧤 mănușile', '⛸️ patinele'], ['☀️ vara', '🏖️ plaja', '🍉 pepenele', '🩱 costumul de baie', '🍦 înghețata']] },
      { intrebare: 'Ce e rece și ce e cald?', cosuri: [['🧊 rece', '❄️ zăpada', '🍦 înghețata', '⛄ omul de zăpadă', '🏔️ vârful muntelui'], ['🔥 cald', '🍵 ceaiul', '☀️ soarele', '🧦 șosetele de lână', '🥣 supa caldă']] },
      { intrebare: 'Ce luăm la săniuș și ce luăm la mare?', cosuri: [['🛷 la săniuș', '🧤 mănușile', '🧣 fularul', '🥾 cizmele', '🧥 geaca'], ['🏖️ la mare', '🩳 pantalonii scurți', '🕶️ ochelarii de soare', '🩴 papucii', '🪣 găletușa']] },
      { intrebare: 'Ce se topește la căldură?', cosuri: [['💧 se topește', '🍦 înghețata', '⛄ omul de zăpadă', '🧊 cubul de gheață', '🧈 untul'], ['🙂 nu se topește', '🪨 piatra', '🧸 ursulețul', '🥄 lingura', '🧱 cărămida']] },
      { intrebare: 'Unde le găsim iarna?', cosuri: [['❄️ pe zăpadă', '🛷 sania', '⛸️ patinele', '🎿 schiurile'], ['🏠 în casă', '🍵 ceaiul', '📖 povestea', '🧦 șosetele de lână'], ['🌲 în pădure', '🦊 vulpea', '🐿️ veverița']] },
    ],
    model: [['❄️ fulgul', '⛄ omul de zăpadă', '🧣 fularul'], ['❄️ fulgul', '🌨️ ninsoarea', '⛄ omul de zăpadă'], ['🧣 fularul', '🧤 mănușa', '🧥 geaca'], ['🧊 gheața', '💧 picătura', '☀️ soarele'], ['🛷 sania', '⛸️ patina', '🎿 schiurile']],
    memorie: ['❄️ fulgul', '⛄ omul de zăpadă', '🛷 sania', '🧤 mănușile', '🧣 fularul', '⛸️ patinele'],
  },
  primavara: {
    ordoneaza: [
      { intrebare: 'Cum vine primăvara?', pasi: ['❄️ Zăpada se topește.', '☀️ Soarele încălzește.', '🌱 Iarba răsare.', '🌷 Apar florile.'] },
      { intrebare: 'Cum se face floarea din mugur?', pasi: ['🌳 Creanga are muguri.', '🌿 Mugurii se umflă.', '🌸 Se deschide floarea.', '🍒 Apoi vin cireșele.'] },
      { intrebare: 'Cum se întoarce rândunica?', pasi: ['🌴 Iarna, rândunica e la cald.', '☀️ Vine primăvara.', '🐦 Rândunica zboară înapoi.', '🏠 Își face cuib sub streașină.'] },
      { intrebare: 'Cum apare curcubeul?', pasi: ['🌧️ Plouă.', '⛅ Iese soarele printre nori.', '🌈 Apare curcubeul.', '😮 Ne uităm uimiți.'] },
      { intrebare: 'Cum cresc florile în grădină?', pasi: ['🌰 Punem semințe în pământ.', '🌧️ Plouă peste ele.', '🌱 Răsar plăntuțe.', '🌼 Apar florile.'] },
    ],
    sorteaza: [
      { intrebare: 'Primăvara sau iarna?', cosuri: [['🌷 primăvara', '🌱 iarba nouă', '🐝 albina', '🦋 fluturele', '🌸 floarea de cireș'], ['❄️ iarna', '⛄ omul de zăpadă', '🛷 sania', '🧤 mănușile groase', '🌨️ ninsoarea']] },
      { intrebare: 'Flori sau frunze?', cosuri: [['💐 flori', '🌷 laleaua', '🌼 margareta', '🌹 trandafirul', '🌻 floarea-soarelui'], ['🍃 frunze', '🍀 trifoiul', '🌿 frunza verde', '🍁 frunza de arțar', '🌱 frunzulița nouă']] },
      { intrebare: 'Cine zboară și cine nu?', cosuri: [['☁️ zboară', '🐦 rândunica', '🦋 fluturele', '🐝 albina', '🦉 bufnița'], ['🌱 nu zboară', '🐌 melcul', '🐢 broasca țestoasă', '🐛 omida', '🐇 iepurașul']] },
      { intrebare: 'Roșu sau galben?', cosuri: [['🔴 roșu', '🍓 căpșuna', '🍒 cireașa', '🍎 mărul', '🐞 buburuza'], ['🟡 galben', '🍋 lămâia', '🌻 floarea-soarelui', '🐥 puișorul', '🍌 banana']] },
      { intrebare: 'Ce apare primăvara?', cosuri: [['🌷 flori', '🌼 margareta', '🌹 trandafirul', '🌸 floarea de cireș'], ['🐞 gâze', '🐝 albina', '🦋 fluturele', '🐛 omida'], ['🐦 păsări', '🐥 puiul', '🦆 rața']] },
    ],
    model: [['🌷 laleaua', '🌱 firul de iarbă', '☀️ soarele'], ['🌸 floarea', '🌿 frunza', '🌳 copacul'], ['🐦 pasărea', '🥚 oul', '🌳 copacul'], ['🌧️ ploaia', '🌈 curcubeul', '☀️ soarele'], ['🌼 margareta', '🐝 albina', '🦋 fluturele']],
    memorie: ['🌷 laleaua', '🌸 floarea de cireș', '🐝 albina', '🦋 fluturele', '🌈 curcubeul', '🐦 rândunica'],
  },
  cerul: {
    ordoneaza: [
      { intrebare: 'Cum trece o zi întreagă?', pasi: ['🌅 Răsare soarele.', '☀️ E prânzul.', '🌇 Apune soarele.', '🌙 Vine noaptea.'] },
      { intrebare: 'Cum usucă soarele tricoul?', pasi: ['👕 Spălăm tricoul.', '☀️ Îl punem la soare.', '⏳ Așteptăm.', '✨ Tricoul e uscat!'] },
      { intrebare: 'Cum se face luna plină?', pasi: ['🌑 Luna nu se vede.', '🌒 Apare o felie subțire.', '🌓 Se vede jumătate.', '🌕 Lună plină!'] },
      { intrebare: 'Când apar stelele?', pasi: ['🌇 Se înserează.', '🌃 Se face întuneric.', '⭐ Apare prima stea.', '✨ Cerul e plin de stele.'] },
      { intrebare: 'Ce facem de dimineața până noaptea?', pasi: ['🌅 Dimineața, ne trezim.', '☀️ La prânz, ne jucăm.', '🌙 Seara, apare luna.', '😴 Noaptea, dormim.'] },
    ],
    sorteaza: [
      { intrebare: 'Ziua sau noaptea?', cosuri: [['☀️ ziua', '🐓 cocoșul cântă', '🌈 curcubeul', '🏃 ne jucăm afară', '🌻 floarea-soarelui se deschide'], ['🌙 noaptea', '⭐ stelele', '🦉 bufnița', '😴 dormim', '🦇 liliacul']] },
      { intrebare: 'Ce dă lumină și ce nu?', cosuri: [['💡 dă lumină', '☀️ soarele', '🕯️ lumânarea', '🔦 lanterna', '🏮 felinarul'], ['🌑 nu dă lumină', '🪨 piatra', '📦 cutia', '🧸 ursulețul', '🥄 lingura']] },
      { intrebare: 'Ce vedem pe cer și ce vedem pe pământ?', cosuri: [['🌌 pe cer', '🌙 luna', '⭐ steaua', '☁️ norul', '✈️ avionul'], ['🏞️ pe pământ', '🌳 copacul', '🏠 casa', '🚗 mașina', '🐄 vaca']] },
      { intrebare: 'Departe pe cer sau aproape de noi?', cosuri: [['🔭 departe, pe cer', '⭐ stelele', '🌙 luna', '☀️ soarele', '🪐 planeta'], ['🏡 aproape de noi', '🌳 copacul din curte', '🐱 pisica', '🚲 bicicleta', '🌷 floarea din grădină']] },
      { intrebare: 'Dimineața, la prânz sau noaptea?', cosuri: [['🌅 dimineața', '🐓 cocoșul', '🥣 micul dejun', '🪥 periuța'], ['☀️ la prânz', '🍲 supa', '🏃 joaca afară', '🌻 floarea-soarelui'], ['🌙 noaptea', '⭐ stelele', '🦉 bufnița']] },
    ],
    model: [['☀️ soarele', '🌙 luna', '⭐ steaua'], ['☀️ soarele', '🌻 floarea-soarelui', '🕶️ ochelarii'], ['🌙 luna', '🌕 luna plină', '⭐ steaua'], ['⭐ steaua', '🪐 planeta', '🚀 racheta'], ['☀️ soarele', '☁️ norul', '🌙 luna']],
    memorie: ['☀️ soarele', '🌙 luna', '⭐ steaua', '🪐 planeta', '🚀 racheta', '🦉 bufnița'],
  },
  vremea: {
    ordoneaza: [
      { intrebare: 'Cum se înnorează cerul?', pasi: ['☀️ E senin.', '🌤️ Vine un nor mic.', '⛅ Vin mai mulți nori.', '☁️ Cerul e înnorat.'] },
      { intrebare: 'Cum înălțăm zmeul?', pasi: ['🪁 Luăm zmeul.', '🌬️ Bate vântul.', '🏃 Alergăm cu el.', '☁️ Zmeul zboară sus!'] },
      { intrebare: 'De la cel mai rece la cel mai cald?', pasi: ['🧊 Gheața e foarte rece.', '💧 Apa de la robinet e rece.', '🥛 Laptele e călduț.', '☕ Ceaiul e fierbinte.'] },
      { intrebare: 'Cum ne pregătim de plimbare pe ploaie?', pasi: ['👀 Ne uităm pe fereastră.', '🌧️ Vedem că plouă.', '🧥 Punem pelerina.', '☂️ Ieșim cu umbrela.'] },
      { intrebare: 'Cum se schimbă vremea?', pasi: ['☀️ Dimineața e soare.', '☁️ Vin norii.', '🌧️ Începe ploaia.', '🌈 Apare curcubeul.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce facem pe soare și ce facem pe ploaie?', cosuri: [['☀️ pe soare', '🏖️ mergem la plajă', '🚲 mergem cu bicicleta', '🧺 facem picnic', '🌻 udăm florile'], ['🌧️ pe ploaie', '☂️ deschidem umbrela', '🥾 sărim prin bălți, cu cizme', '🏠 ne jucăm în casă', '🧩 facem un puzzle']] },
      { intrebare: 'Ce mișcă vântul și ce nu?', cosuri: [['🌬️ vântul îl mișcă', '🪁 zmeul', '🍃 frunzele', '⛵ barca cu pânze', '🎈 balonul'], ['🧱 vântul nu-l mișcă', '🏠 casa', '🪨 piatra mare', '🌳 trunchiul copacului', '🚌 autobuzul']] },
      { intrebare: 'Cald sau rece?', cosuri: [['🔥 cald', '☕ ceaiul', '🍲 supa', '☀️ soarele de vară', '🛁 baia caldă'], ['🧊 rece', '🍦 înghețata', '❄️ zăpada', '⛄ omul de zăpadă', '🥤 sucul cu gheață']] },
      { intrebare: 'Ce luăm pe ce vreme?', cosuri: [['☀️ soare', '🕶️ ochelarii de soare', '👒 pălăria', '🧴 crema de soare'], ['🌧️ ploaie', '☂️ umbrela', '🥾 cizmele', '🧥 pelerina'], ['❄️ ninsoare', '🧤 mănușile', '🧣 fularul']] },
      { intrebare: 'Vânt, ploaie sau ninsoare?', cosuri: [['💨 vânt', '🪁 zmeul', '🍃 frunzele zburătoare', '⛵ barca cu pânze'], ['🌧️ ploaie', '☂️ umbrela', '🐸 broscuța', '💧 băltoaca'], ['❄️ ninsoare', '⛄ omul de zăpadă', '🛷 sania']] },
    ],
    model: [['☀️ soarele', '⛅ norul cu soare', '☁️ norul'], ['🌬️ vântul', '🍃 frunza', '🪁 zmeul'], ['🌡️ termometrul', '☀️ soarele', '❄️ fulgul'], ['☂️ umbrela', '🥾 cizma', '🧥 pelerina'], ['☀️ soarele', '🌧️ ploaia', '🌈 curcubeul']],
    memorie: ['☀️ soarele', '☁️ norul', '🌧️ ploaia', '🌬️ vântul', '🌈 curcubeul', '🌡️ termometrul'],
  },
};
