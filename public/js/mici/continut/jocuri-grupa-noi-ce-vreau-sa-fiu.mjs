// 🎲 Jocul grupei, jocurile noi: tema anuală „Ce și cum vreau să fiu?”. Forma e descrisă în
// jocuri-grupa-noi-cine-sunt.mjs (ordonează, sortează, model pe zile; memoria pe săptămână). Texte originale.
export const NOI = {
  meserii: {
    ordoneaza: [
      { intrebare: 'Ce se întâmplă la medic?', pasi: ['🤒 Ne simțim rău.', '🏥 Mergem la medic.', '🩺 Medicul ne ascultă.', '😊 Ne facem bine.'] },
      { intrebare: 'Cum vin pompierii în ajutor?', pasi: ['💨 Iese fum dintr-o casă.', '📞 Un adult sună la 112.', '🚒 Vin pompierii.', '💧 Sting focul cu apă.'] },
      { intrebare: 'Cum se face pâinea din grâu?', pasi: ['🌾 Grâul crește pe câmp.', '🚜 Fermierul îl strânge.', '⚙️ La moară se face făină.', '🍞 Brutarul coace pâinea.'] },
      { intrebare: 'Cum se pregătește masa de prânz la grădiniță?', pasi: ['👩‍🍳 Bucătăreasa gătește.', '🍽️ Îngrijitoarea pune masa.', '🧼 Ne spălăm pe mâini.', '😋 Mâncăm împreună.'] },
      { intrebare: 'Cine ne ajută când suntem bolnavi?', pasi: ['🚑 Vine ambulanța.', '🏥 Ajungem la spital.', '🩺 Medicul ne consultă.', '🏡 Mergem acasă sănătoși.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce folosește medicul și ce folosește bucătarul?', cosuri: [['🩺 medicul', '🌡️ termometrul', '💊 medicamentul', '🩹 plasturele', '😷 masca'], ['👩‍🍳 bucătarul', '🍳 tigaia', '🥄 lingura', '🍲 oala', '🧂 sarea']] },
      { intrebare: 'Ce folosește pompierul și ce nu?', cosuri: [['🚒 la pompieri', '🧯 stingătorul', '🪜 scara', '⛑️ casca', '💧 apa'], ['🙅 nu la pompieri', '🎈 balonul', '🍦 înghețata', '🧸 ursulețul', '🎨 paleta']] },
      { intrebare: 'Din făină sau din lapte?', cosuri: [['🌾 din făină', '🍞 pâinea', '🥐 cornul', '🍪 biscuiții', '🍝 spaghetele'], ['🥛 din lapte', '🧀 brânza', '🧈 untul', '🍦 înghețata', '🍮 budinca']] },
      { intrebare: 'Unde lucrează fiecare la grădiniță?', cosuri: [['🍳 la bucătărie', '🍲 oala', '🥄 lingura', '🥕 morcovii'], ['✨ la curățenie', '🧹 mătura', '🧽 buretele', '🪣 găleata'], ['🩺 la cabinetul medical', '🌡️ termometrul', '🩹 plasturele']] },
      { intrebare: 'Ce folosește fiecare?', cosuri: [['🩺 medicul', '🌡️ termometrul', '🩹 plasturele', '💊 pastila'], ['🚒 pompierul', '🧯 stingătorul', '🪜 scara', '⛑️ casca'], ['🍞 brutarul', '🌾 făina', '🥐 cornul']] },
    ],
    model: [['🩺 stetoscopul', '🌡️ termometrul', '🩹 plasturele'], ['🚒 mașina de pompieri', '🧯 stingătorul', '🪜 scara'], ['🌾 grâul', '🍞 pâinea', '🥐 cornul'], ['👩‍🍳 bucătăreasa', '🧹 mătura', '🩺 stetoscopul'], ['🚑 ambulanța', '🚒 mașina de pompieri', '🚓 mașina de poliție']],
    memorie: ['🩺 stetoscopul', '🚒 mașina de pompieri', '🍞 pâinea', '🌾 grâul', '🧯 stingătorul', '🚑 ambulanța'],
  },
  exploratori: {
    ordoneaza: [
      { intrebare: 'Cum aflăm ceva nou?', pasi: ['❓ Ne întrebăm.', '🤔 Ghicim răspunsul.', '🔬 Încercăm.', '💡 Aflăm!'] },
      { intrebare: 'Cum privim prin lupă?', pasi: ['🔍 Luăm lupa.', '🍃 O ținem deasupra frunzei.', '👀 Ne uităm atent.', '😮 Vedem liniuțe mici!'] },
      { intrebare: 'Cum pescuim pești de hârtie cu magnetul?', pasi: ['🧲 Legăm un magnet de o sfoară.', '🐟 Punem agrafe pe peștii de hârtie.', '🎣 Coborâm magnetul.', '😄 Agrafele se lipesc!'] },
      { intrebare: 'Cum facem experimentul cu apa?', pasi: ['🥣 Umplem un lighean cu apă.', '🤔 Ghicim: plutește sau nu?', '🍊 Punem portocala în apă.', '😮 Privim ce se întâmplă.'] },
      { intrebare: 'Ce face micul explorator în parc?', pasi: ['🎒 Luăm lupa și caietul.', '🌳 Mergem în parc.', '🔍 Căutăm gâze.', '📝 Desenăm ce am găsit.'] },
    ],
    sorteaza: [
      { intrebare: 'Viu sau neviu?', cosuri: [['🌱 viu', '🐱 pisica', '🌳 copacul', '🐟 peștele', '🧒 copilul'], ['🧱 neviu', '🪨 piatra', '🚗 mașinuța', '🥄 lingura', '🧸 ursulețul']] },
      { intrebare: 'Ce vedem mai bine cu lupa?', cosuri: [['🔍 cu lupa', '🐜 furnica', '🍃 liniuțele frunzei', '❄️ fulgul de zăpadă', '🐞 punctele buburuzei'], ['👀 cu ochii, de departe', '🏠 casa', '🌳 copacul mare', '🌈 curcubeul', '🌙 luna']] },
      { intrebare: 'Ce atrage magnetul și ce nu?', cosuri: [['🧲 atrage', '📎 agrafa', '🔑 cheia', '🔩 șurubul', '🥄 lingurița de metal'], ['🙅 nu atrage', '🍃 frunza', '🧸 ursulețul', '📄 hârtia', '🪵 lemnul']] },
      { intrebare: 'Plutește sau se scufundă?', cosuri: [['🌊 plutește', '🍊 portocala', '🧽 buretele', '🪶 pana', '🏐 mingea'], ['⬇️ se scufundă', '🔑 cheia', '🪨 pietricica', '🥄 lingurița', '⚓ ancora']] },
      { intrebare: 'Cu ce cercetăm fiecare lucru?', cosuri: [['🔍 cu lupa', '🐜 furnica', '❄️ fulgul', '🍃 frunza'], ['🧲 cu magnetul', '📎 agrafa', '🔩 șurubul', '🔑 cheia'], ['💧 în apă', '🍊 portocala care plutește', '🪨 piatra care se scufundă']] },
    ],
    model: [['❓ întrebarea', '🤔 gândul', '💡 ideea'], ['🔍 lupa', '🐜 furnica', '🍃 frunza'], ['🧲 magnetul', '📎 agrafa', '🔩 șurubul'], ['🍊 portocala', '🧽 buretele', '🪨 piatra'], ['🔍 lupa', '🧲 magnetul', '🔬 microscopul']],
    memorie: ['🔍 lupa', '🧲 magnetul', '🔬 microscopul', '📎 agrafa', '💡 ideea', '🐜 furnica'],
  },
  'oameni-munca': {
    ordoneaza: [
      { intrebare: 'Cum crește fermierul porumbul?', pasi: ['🚜 Ară pământul cu tractorul.', '🌰 Pune semințele.', '🌧️ Plouă.', '🌽 Crește porumbul.'] },
      { intrebare: 'Ce drum face scrisoarea?', pasi: ['✍️ Scriem scrisoarea.', '📮 O punem la poștă.', '🚲 Poștașul o duce.', '📬 Bunica o primește.'] },
      { intrebare: 'Cum construiesc constructorii o casă?', pasi: ['🚚 Vin cărămizile cu camionul.', '⛑️ Constructorul pune casca.', '🧱 Zidește peretele.', '🏠 Casa e gata.'] },
      { intrebare: 'Cum face bucătarul clătite?', pasi: ['🥚 Sparge ouăle.', '🥛 Pune lapte și făină.', '🥄 Amestecă.', '🥞 Coace clătitele.'] },
      { intrebare: 'Cum ajunge pâinea de la câmp la masă?', pasi: ['🌾 Fermierul crește grâul.', '🚚 Camionul îl duce la brutărie.', '🍞 Brutarul face pâinea.', '😋 Noi o mâncăm.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce crește pe câmp și cine trăiește la fermă?', cosuri: [['🌾 pe câmp', '🌽 porumbul', '🌻 floarea-soarelui', '🥔 cartoful', '🍉 pepenele'], ['🏡 la fermă', '🐄 vaca', '🐔 găina', '🐖 porcul', '🐑 oaia']] },
      { intrebare: 'Ce aduce poștașul și ce nu?', cosuri: [['📬 aduce poștașul', '✉️ scrisoarea', '📦 coletul', '💌 felicitarea', '📰 ziarul'], ['🙅 nu aduce poștașul', '🌧️ ploaia', '🐶 cățelul vecinului', '🌳 copacul', '🌈 curcubeul']] },
      { intrebare: 'Mașini de lucru sau mașini de oraș?', cosuri: [['🚧 la lucru', '🏗️ macaraua', '🚜 tractorul', '🚛 camionul mare'], ['🏙️ în oraș', '🚕 taxiul', '🚌 autobuzul', '🚗 mașina', '🚲 bicicleta']] },
      { intrebare: 'Dulce sau sărat?', cosuri: [['🍯 dulce', '🍰 prăjitura', '🍩 gogoașa', '🍓 căpșuna', '🥞 clătitele cu gem'], ['🧂 sărat', '🥨 covrigul', '🧀 brânza', '🍕 pizza', '🍟 cartofii']] },
      { intrebare: 'Ce folosește fiecare?', cosuri: [['🧑‍🌾 fermierul', '🚜 tractorul', '🌽 porumbul', '🐄 vaca'], ['📬 poștașul', '✉️ scrisoarea', '📦 coletul', '🚲 bicicleta'], ['👩‍🍳 bucătarul', '🍳 tigaia', '🥞 clătitele']] },
    ],
    model: [['🚜 tractorul', '🌽 porumbul', '🌾 grâul'], ['✉️ plicul', '📦 coletul', '📮 cutia poștală'], ['⛑️ casca', '🦺 vesta', '🧱 cărămida'], ['🥚 oul', '🥛 laptele', '🥞 clătita'], ['🧑‍🌾 fermierul', '👷 constructorul', '👩‍🍳 bucătarul']],
    memorie: ['🧑‍🌾 fermierul', '📬 cutia poștală', '👷 constructorul', '👩‍🍳 bucătarul', '🚜 tractorul', '✉️ scrisoarea'],
  },
  sportul: {
    ordoneaza: [
      { intrebare: 'Ce se întâmplă când alergăm?', pasi: ['🙆 Ne încălzim.', '🏃 Alergăm.', '💓 Inima bate repede.', '💧 Bem apă și ne odihnim.'] },
      { intrebare: 'Cum jucăm baschet în echipă?', pasi: ['🏀 Primim mingea.', '👀 Căutăm un coleg.', '🤝 Îi pasăm mingea.', '🎉 Coș! Bravo, echipa!'] },
      { intrebare: 'Ce facem la piscină?', pasi: ['🩱 Punem costumul de baie.', '🚿 Facem duș.', '🥽 Punem ochelarii.', '🏊 Înotăm cu instructorul.'] },
      { intrebare: 'Ce facem după meci?', pasi: ['⚽ Jucăm un meci.', '🏁 Meciul se termină.', '🤝 Dăm mâna cu cealaltă echipă.', '😊 Spunem „Bravo!” tuturor.'] },
      { intrebare: 'Cum trece ziua sportului?', pasi: ['👟 Ne încălțăm.', '🙆 Ne încălzim.', '🏃 Facem ștafeta.', '🥤 Bem apă.'] },
    ],
    sorteaza: [
      { intrebare: 'Mișcare sau odihnă?', cosuri: [['🏃 mișcare', '⚽ fotbalul', '🚴 mersul pe bicicletă', '🤸 roata', '💃 dansul'], ['😴 odihnă', '🛏️ somnul', '📖 povestea', '🧘 respirația liniștită', '🪑 statul pe scaun']] },
      { intrebare: 'Sport cu minge sau fără minge?', cosuri: [['⚽ cu minge', '🏀 baschetul', '🏐 voleiul', '🎾 tenisul', '🏈 rugbiul'], ['🏊 fără minge', '🚴 ciclismul', '⛸️ patinajul', '🤸 gimnastica', '🏃 alergarea']] },
      { intrebare: 'La piscină sau pe zăpadă?', cosuri: [['🏊 la piscină', '🩱 costumul de baie', '🥽 ochelarii de înot', '🦆 colacul cu rățușcă', '🩴 papucii'], ['⛷️ pe zăpadă', '🎿 schiurile', '🛷 sania', '🧤 mănușile', '⛸️ patinele']] },
      { intrebare: 'Ce face un sportiv bun?', cosuri: [['👍 sportiv bun', '🤝 dă mâna', '👏 aplaudă și cealaltă echipă', '🙋 ajută un coleg căzut', '😊 zâmbește și când pierde'], ['👎 nu face așa', '😤 se supără și pleacă', '😝 râde de ceilalți', '🙅 nu dă mâna', '📢 strigă la arbitru']] },
      { intrebare: 'Cu mingea, în apă sau pe gheață?', cosuri: [['⚽ cu mingea', '🏀 baschetul', '🏐 voleiul', '🎾 tenisul'], ['🌊 în apă', '🏊 înotul', '🚣 canotajul', '🤿 scufundările'], ['❄️ pe gheață și zăpadă', '⛸️ patinajul', '🎿 schiul']] },
    ],
    model: [['🏃 alergatul', '🤸 roata', '🧘 odihna'], ['⚽ mingea de fotbal', '🏀 mingea de baschet', '🏐 mingea de volei'], ['🏊 înotătorul', '🌊 valul', '🥽 ochelarii'], ['🤝 strângerea de mână', '👏 aplauzele', '🎉 bucuria'], ['⚽ fotbalul', '🏊 înotul', '🚴 ciclismul']],
    memorie: ['⚽ mingea', '🏀 baschetul', '🏊 înotul', '🚴 bicicleta', '🎾 tenisul', '⛸️ patinele'],
  },
  'ce-vreau-sa-fiu': {
    ordoneaza: [
      { intrebare: 'Cum ajunge cineva astronaut?', pasi: ['💭 Visează să zboare în spațiu.', '📚 Învață mult.', '🧑‍🚀 Devine astronaut.', '🚀 Zboară spre stele.'] },
      { intrebare: 'Cum învățăm un cântec la pian?', pasi: ['🎹 Ne așezăm la pian.', '🐢 Cântăm încet.', '🔁 Repetăm de multe ori.', '🎶 Acum cântăm frumos!'] },
      { intrebare: 'Cum facem un tablou al grupei?', pasi: ['🖌️ Un copil pictează cerul.', '✂️ Altul decupează stele.', '🧴 Altul le lipește.', '🖼️ Tabloul grupei e gata!'] },
      { intrebare: 'Cine ne ajută dimineața?', pasi: ['🚌 Șoferul ne duce cu autobuzul.', '🏫 Ajungem la grădiniță.', '👩‍🍳 Bucătăreasa ne dă micul dejun.', '😊 Le mulțumim tuturor!'] },
      { intrebare: 'Cum devin ce vreau să fiu?', pasi: ['💭 Visez.', '📚 Învăț.', '🔁 Exersez.', '🌟 Reușesc!'] },
    ],
    sorteaza: [
      { intrebare: 'Unde lucrează: la spital sau la școală?', cosuri: [['🏥 la spital', '🩺 medicul', '🚑 ambulanța', '💊 medicamentele', '🛏️ patul de spital'], ['🏫 la școală', '📚 cărțile', '🖍️ creioanele', '🔔 clopoțelul', '🎒 ghiozdanul']] },
      { intrebare: 'Ce exersează pictorul și ce exersează fotbalistul?', cosuri: [['🎨 pictorul', '🖌️ pensula', '🖼️ pânza', '🌈 culorile', '📄 foaia'], ['🥅 fotbalistul', '⚽ mingea', '👟 ghetele', '🏃 alergarea', '🥤 apa']] },
      { intrebare: 'Cine e bun la ce?', cosuri: [['🎵 la muzică', '🥁 toba', '🎤 microfonul', '🎹 pianul'], ['🏃 la sport', '⚽ mingea', '🚴 bicicleta', '🤸 gimnastica'], ['🎨 la desen', '🖍️ creionul colorat', '🖌️ pensula']] },
      { intrebare: 'Cine ne ajută când suntem bolnavi și cine când ne e foame?', cosuri: [['🤒 când suntem bolnavi', '🩺 medicul', '💊 farmacista', '🚑 ambulanța', '🌡️ asistenta'], ['🍽️ când ne e foame', '👩‍🍳 bucătarul', '🧑‍🌾 fermierul', '🍞 brutarul', '🚚 șoferul care aduce mâncarea']] },
      { intrebare: 'Ce folosește fiecare?', cosuri: [['🩺 medicul', '🌡️ termometrul', '🩹 plasturele', '💊 pastila'], ['👨‍🏫 învățătorul', '📚 cărțile', '✏️ creionul', '🔔 clopoțelul'], ['🧑‍🚀 astronautul', '🚀 racheta', '🪐 planeta']] },
    ],
    model: [['🚀 racheta', '🧑‍🚀 astronautul', '⭐ steaua'], ['🔁 repetăm', '🐢 încet', '🎶 frumos'], ['🎨 desenul', '🎵 muzica', '⚽ sportul'], ['🚌 autobuzul', '🚒 mașina de pompieri', '🚑 ambulanța'], ['💭 visul', '📚 cartea', '🌟 steaua']],
    memorie: ['🧑‍🚀 astronautul', '🚀 racheta', '🩺 medicul', '🎨 pictorul', '⚽ fotbalistul', '🎹 pianistul'],
  },
  scoala: {
    ordoneaza: [
      { intrebare: 'Cum trece prima zi de școală?', pasi: ['🎒 Luăm ghiozdanul.', '🏫 Mergem la școală.', '🔔 Sună clopoțelul.', '🪑 Ne așezăm în bancă.'] },
      { intrebare: 'Când facem ghiozdanul?', pasi: ['🌙 Seara, facem ghiozdanul.', '😴 Dormim.', '🌅 Dimineața, îl luăm în spate.', '🏫 Plecăm la școală.'] },
      { intrebare: 'Cum numărăm în ordine?', mica: 3, pasi: ['1️⃣ Unu.', '2️⃣ Doi.', '3️⃣ Trei.', '4️⃣ Patru.'] },
      { intrebare: 'Cum ne pregătim singuri dimineața?', pasi: ['⏰ Sună ceasul.', '🪥 Ne spălăm pe dinți.', '👕 Ne îmbrăcăm.', '🎒 Luăm ghiozdanul.'] },
      { intrebare: 'Cum creștem până la școală?', pasi: ['👶 Am fost bebeluș.', '🧸 Am mers la grădiniță.', '🎒 Mergem la școală.', '🎓 Terminăm școala.'] },
    ],
    sorteaza: [
      { intrebare: 'Ce e în clasă și ce e în curte?', cosuri: [['🏫 în clasă', '🪑 banca', '📚 cărțile', '🗺️ harta', '🕰️ ceasul'], ['☀️ în curte', '🌳 copacul', '⚽ mingea', '🪁 zmeul', '🐦 vrăbiuța']] },
      { intrebare: 'Ce punem în ghiozdan?', cosuri: [['🎒 în ghiozdan', '📚 cărțile', '✏️ creionul', '📏 rigla', '🖍️ creioanele colorate'], ['🙅 nu în ghiozdan', '🐱 pisica', '🛏️ perna', '🍲 supa', '🧸 ursulețul cel mare']] },
      { intrebare: 'Literă sau cifră?', cosuri: [['🔤 litere', '🅰️ litera A', '🅱️ litera B', '🅾️ litera O', '🅿️ litera P'], ['🔢 cifre', '1️⃣ cifra unu', '2️⃣ cifra doi', '5️⃣ cifra cinci', '7️⃣ cifra șapte']] },
      { intrebare: 'Ce e bine înainte de școală?', cosuri: [['👍 e bine', '😴 dormim destul', '🥣 mâncăm micul dejun', '🪥 ne spălăm pe dinți', '🎒 facem ghiozdanul de seara'], ['👎 nu e bine', '📺 stăm la televizor până târziu', '🍭 mâncăm doar dulciuri', '⏰ ne trezim prea târziu', '🙈 uităm ghiozdanul']] },
      { intrebare: 'De scris, de desenat sau de mâncat la pauză?', cosuri: [['📝 de scris', '✏️ creionul', '🖊️ pixul', '📓 caietul'], ['🖼️ de desenat', '🖍️ creioanele colorate', '🖌️ pensula', '✂️ foarfeca'], ['🥪 gustarea', '🍎 mărul', '🥛 laptele']] },
    ],
    model: [['🏫 școala', '🎒 ghiozdanul', '🔔 clopoțelul'], ['✏️ creionul', '📏 rigla', '📚 cartea'], ['🅰️ A', '🅱️ B', '🅾️ O'], ['⏰ ceasul', '🎒 ghiozdanul', '🏫 școala'], ['🎒 ghiozdanul', '📓 caietul', '✏️ creionul']],
    memorie: ['🎒 ghiozdanul', '🏫 școala', '🔔 clopoțelul', '✏️ creionul', '📏 rigla', '📚 cărțile'],
  },
};
