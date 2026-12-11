/*
 * Limba engleză (I–IV), Dezvoltare personală (I–II), Muzică și mișcare (I–IV), Arte vizuale și abilități practice (I–IV).
 * Lecții după programa școlară; exerciții originale, cu explicații.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const EN = 'engleza';
  const DP = 'dezvoltare';
  const MU = 'muzica';
  const AV = 'arte';

  // =================================================================== LIMBA ENGLEZĂ — clasa I
  L.adauga(EN, 1, 'Hello! Primii pași', [
    ['salutul', 'Salutul și prezentarea (Hello! My name is…)', [
      ['Cum spunem „Bună!” în engleză?', 'Hello!', 'Goodbye!|Thank you!|Sorry!', '👋'],
      ['Cum spunem „La revedere!” în engleză?', 'Goodbye!', 'Hello!|Please!|Good morning!', '👋'],
      ['Cum spunem „Mulțumesc!” în engleză?', 'Thank you!', 'Hello!|Goodbye!|Yes!', '🙏'],
      ['Cum spunem „Bună dimineața!” în engleză?', 'Good morning!', 'Good night!|Goodbye!|Thank you!', '🌅'],
      ['Ce înseamnă „My name is Ana.”?', 'Numele meu este Ana.', 'Ana este prietena mea.|Ana are un câine.|Unde este Ana?', '🙂'],
      ['Cum întrebi pe cineva cum îl cheamă?', 'What’s your name?', 'How old are you?|Where are you?|What colour is it?', '❓'],
      ['Ce răspunzi la „How are you?”', 'I’m fine, thank you.', 'My name is Dan.|I’m seven.|Goodbye!', '😊'],
    ]],
    ['culorile', 'Culorile (Colours)', [
      ['Cum se spune „roșu” în engleză?', 'red', 'blue|green|yellow', '🔴'],
      ['Cum se spune „albastru” în engleză?', 'blue', 'red|black|pink', '🔵'],
      ['Cum se spune „verde” în engleză?', 'green', 'grey|brown|white', '🟢'],
      ['Cum se spune „galben” în engleză?', 'yellow', 'orange|purple|red', '🟡'],
      ['Ce culoare este „black”?', 'negru', 'alb|maro|gri', '⚫'],
      ['Ce culoare este „white”?', 'alb', 'negru|roz|verde', '⚪'],
      ['De ce culoare este o banană coaptă? (în engleză)', 'yellow', 'blue|black|purple', '🍌'],
    ]],
    ['numerele-1-10', 'Numerele 1–10', [
      ['Cum se spune „trei” în engleză?', 'three', 'two|four|tree', '3️⃣'],
      ['Cum se spune „cinci” în engleză?', 'five', 'four|nine|six', '5️⃣'],
      ['Ce număr este „seven”?', '7', '6|8|11', '7️⃣'],
      ['Ce număr este „ten”?', '10', '2|12|20', '🔟'],
      ['Ce număr este „one”?', '1', '11|3|9', '1️⃣'],
      ['Câte degete are o mână? (în engleză)', 'five', 'four|ten|six', '✋'],
      ['Ce număr vine după „eight”?', 'nine', 'seven|ten|six', '🔢'],
    ]],
  ]);
  L.adauga(EN, 1, 'Lumea din jurul meu', [
    ['animalele', 'Animale (Animals)', [
      ['Cum se spune „pisică” în engleză?', 'cat', 'dog|cow|duck', '🐱'],
      ['Cum se spune „câine” în engleză?', 'dog', 'cat|pig|fish', '🐶'],
      ['Ce animal este „fish”?', 'peștele', 'pasărea|calul|iepurele', '🐟'],
      ['Ce animal este „bird”?', 'pasărea', 'ursul|șoarecele|vaca', '🐦'],
      ['Cum se spune „iepure” în engleză?', 'rabbit', 'mouse|horse|frog', '🐰'],
      ['Ce animal este „horse”?', 'calul', 'casa|găina|oaia', '🐴'],
    ]],
    ['jucariile', 'Jucării (Toys)', [
      ['Cum se spune „minge” în engleză?', 'ball', 'doll|car|kite', '⚽'],
      ['Ce jucărie este „doll”?', 'păpușa', 'mingea|zmeul|trenul', '🪆'],
      ['Ce jucărie este „teddy bear”?', 'ursulețul de pluș', 'mașinuța|cubul|bicicleta', '🧸'],
      ['Cum se spune „mașinuță” în engleză?', 'car', 'train|ball|boat', '🚗'],
      ['Ce jucărie este „kite”?', 'zmeul', 'păpușa|robotul|trenul', '🪁'],
      ['Ce înseamnă „I like my ball.”?', 'Îmi place mingea mea.', 'Am două mingi.|Unde e mingea?|Mingea e roșie.', '⚽'],
    ]],
    ['familia', 'Familia (Family)', [
      ['Cum se spune „mama” în engleză?', 'mother', 'father|sister|brother', '👩'],
      ['Cum se spune „tata” în engleză?', 'father', 'mother|grandma|baby', '👨'],
      ['Cine este „sister”?', 'sora', 'fratele|bunica|mama', '👧'],
      ['Cine este „brother”?', 'fratele', 'sora|tata|bunicul', '👦'],
      ['Cine este „grandma”?', 'bunica', 'mătușa|mama|sora', '👵'],
      ['Ce înseamnă „This is my family.”?', 'Aceasta este familia mea.', 'Am o pisică.|Merg la școală.|Iubesc culorile.', '👨‍👩‍👧'],
    ]],
  ]);

  // =================================================================== LIMBA ENGLEZĂ — clasa a II-a
  L.adauga(EN, 2, 'La școală și acasă', [
    ['la-scoala', 'Obiecte școlare (School things)', [
      ['Cum se spune „carte” în engleză?', 'book', 'pen|bag|desk', '📘'],
      ['Cum se spune „creion” în engleză?', 'pencil', 'rubber|ruler|book', '✏️'],
      ['Ce obiect este „schoolbag”?', 'ghiozdanul', 'penarul|caietul|banca', '🎒'],
      ['Ce obiect este „ruler”?', 'rigla', 'guma|foarfeca|creionul', '📏'],
      ['Ce înseamnă „Open your book!”?', 'Deschideți cartea!', 'Închideți cartea!|Citiți cu voce tare!|Ridicați-vă!', '📖'],
      ['Ce înseamnă „Sit down, please!”?', 'Așezați-vă, vă rog!', 'Ridicați-vă!|Faceți liniște!|Ieșiți afară!', '🪑'],
    ]],
    ['numerele-11-20', 'Numerele 11–20', [
      ['Cum se spune „doisprezece” în engleză?', 'twelve', 'twenty|eleven|two', '🔢'],
      ['Ce număr este „fifteen”?', '15', '50|5|16', '🔢'],
      ['Ce număr este „twenty”?', '20', '12|2|22', '🔢'],
      ['Cum se spune „unsprezece” în engleză?', 'eleven', 'seven|twelve|one', '🔢'],
      ['Ce număr este „eighteen”?', '18', '8|80|17', '🔢'],
      ['Cât fac „ten + ten”?', 'twenty', 'ten|twelve|thirty', '➕'],
    ]],
    ['corpul', 'Corpul (My body)', [
      ['Cum se spune „cap” în engleză?', 'head', 'hand|hair|leg', '🙂'],
      ['Ce parte a corpului este „hand”?', 'mâna', 'piciorul|capul|nasul', '✋'],
      ['Ce parte a corpului este „eyes”?', 'ochii', 'urechile|dinții|degetele', '👀'],
      ['Cum se spune „nas” în engleză?', 'nose', 'mouth|ear|knee', '👃'],
      ['Ce parte a corpului este „feet”?', 'tălpile / picioarele', 'mâinile|umerii|obrajii', '🦶'],
      ['Ce înseamnă „Touch your nose!”?', 'Atinge-ți nasul!', 'Spală-te pe mâini!|Închide ochii!|Sari în sus!', '👃'],
    ]],
  ]);
  L.adauga(EN, 2, 'Ce îmi place', [
    ['mancarea', 'Mâncare și băuturi (Food)', [
      ['Cum se spune „măr” în engleză?', 'apple', 'orange|banana|bread', '🍎'],
      ['Ce este „milk”?', 'laptele', 'apa|sucul|pâinea', '🥛'],
      ['Ce este „bread”?', 'pâinea', 'brânza|untul|oul', '🍞'],
      ['Cum se spune „apă” în engleză?', 'water', 'juice|milk|tea', '💧'],
      ['Ce înseamnă „I like cake.”?', 'Îmi place prăjitura.', 'Nu-mi place prăjitura.|Vreau apă.|Mănânc un măr.', '🍰'],
      ['Ce înseamnă „I don’t like fish.”?', 'Nu-mi place peștele.', 'Îmi place peștele.|Am un pește.|Peștele înoată.', '🐟'],
    ]],
    ['hainele', 'Haine (Clothes)', [
      ['Ce haină este „hat”?', 'pălăria', 'haina|rochia|pantoful', '👒'],
      ['Cum se spune „rochie” în engleză?', 'dress', 'shirt|skirt|shoes', '👗'],
      ['Ce sunt „shoes”?', 'pantofii', 'șosetele|mănușile|pantalonii', '👟'],
      ['Ce purtăm iarna pe mâini? (în engleză)', 'gloves', 'socks|hat|shorts', '🧤'],
      ['Ce este „T-shirt”?', 'tricoul', 'fusta|geaca|cizma', '👕'],
      ['Ce înseamnă „My jacket is blue.”?', 'Geaca mea este albastră.', 'Rochia mea este roșie.|Am o geacă nouă.|Unde este geaca?', '🧥'],
    ]],
  ]);

  // =================================================================== LIMBA ENGLEZĂ — clasa a III-a
  L.adauga(EN, 3, 'Timpul și vremea', [
    ['zilele', 'Zilele săptămânii (Days of the week)', [
      ['Cum se spune „luni” în engleză?', 'Monday', 'Sunday|Tuesday|Friday', '📅'],
      ['Ce zi este „Friday”?', 'vineri', 'joi|sâmbătă|marți', '📅'],
      ['Ce zi vine după „Tuesday”?', 'Wednesday', 'Monday|Thursday|Saturday', '📅'],
      ['Cum se spune „duminică” în engleză?', 'Sunday', 'Monday|Saturday|Thursday', '📅'],
      ['Câte zile are o săptămână? (în engleză)', 'seven', 'five|six|ten', '🗓️'],
      ['Ce zi este „Thursday”?', 'joi', 'marți|miercuri|vineri', '📅'],
    ]],
    ['lunile-anotimpurile', 'Lunile și anotimpurile (Months and seasons)', [
      ['Cum se spune „iarnă” în engleză?', 'winter', 'summer|spring|autumn', '❄️'],
      ['Ce anotimp este „summer”?', 'vara', 'iarna|toamna|primăvara', '☀️'],
      ['Ce anotimp este „spring”?', 'primăvara', 'vara|iarna|toamna', '🌷'],
      ['Care este prima lună a anului?', 'January', 'December|June|March', '📆'],
      ['În ce lună este Crăciunul?', 'December', 'November|January|July', '🎄'],
      ['Ce lună este „May”?', 'mai', 'martie|iunie|august', '🌸'],
    ]],
    ['vremea', 'Vremea (The weather)', [
      ['Ce înseamnă „It’s sunny.”?', 'Este însorit.', 'Plouă.|Ninge.|Bate vântul.', '☀️'],
      ['Cum spunem „Plouă.” în engleză?', 'It’s raining.', 'It’s snowing.|It’s hot.|It’s windy.', '🌧️'],
      ['Ce înseamnă „It’s snowing.”?', 'Ninge.', 'Plouă.|E cald.|E înnorat.', '🌨️'],
      ['Cum spunem „Este frig.” în engleză?', 'It’s cold.', 'It’s hot.|It’s sunny.|It’s cloudy.', '🥶'],
      ['Ce înseamnă „It’s windy.”?', 'Bate vântul.', 'Este ceață.|Ninge.|E soare.', '🌬️'],
      ['Ce luăm când „It’s raining”? (în engleză)', 'an umbrella', 'sunglasses|a kite|a swimsuit', '☂️'],
    ]],
  ]);
  L.adauga(EN, 3, 'Casa și abilitățile mele', [
    ['casa', 'Casa mea (My house)', [
      ['Ce cameră este „kitchen”?', 'bucătăria', 'baia|dormitorul|sufrageria', '🍳'],
      ['Cum se spune „baie” în engleză?', 'bathroom', 'bedroom|garden|kitchen', '🛁'],
      ['Unde dormim? (în engleză)', 'in the bedroom', 'in the kitchen|in the garden|in the garage', '🛏️'],
      ['Ce este „garden”?', 'grădina', 'garajul|holul|acoperișul', '🌳'],
      ['Ce înseamnă „The cat is under the table.”?', 'Pisica este sub masă.', 'Pisica este pe masă.|Pisica este lângă masă.|Pisica este în cutie.', '🐱'],
      ['Ce înseamnă „on” în „The book is on the desk.”?', 'pe', 'sub|în|lângă', '📘'],
    ]],
    ['can', 'Ce pot să fac (I can…)', [
      ['Ce înseamnă „I can swim.”?', 'Eu pot să înot.', 'Eu nu pot să înot.|Eu înot mâine.|Eu am înotat.', '🏊'],
      ['Ce înseamnă „I can’t fly.”?', 'Eu nu pot să zbor.', 'Eu pot să zbor.|Eu zbor acum.|Eu vreau să zbor.', '🕊️'],
      ['Cum spunem „Pot să alerg.” în engleză?', 'I can run.', 'I can’t run.|I like run.|I am run.', '🏃'],
      ['Ce poate face un pește?', 'It can swim.', 'It can fly.|It can climb.|It can sing.', '🐟'],
      ['Ce poate face o pasăre?', 'It can fly.', 'It can read.|It can drive.|It can write.', '🐦'],
      ['Ce înseamnă „Can you dance?”?', 'Poți să dansezi?', 'Îți place să dansezi?|Unde dansezi?|Cine dansează?', '💃'],
    ]],
  ]);

  // =================================================================== LIMBA ENGLEZĂ — clasa a IV-a
  L.adauga(EN, 4, 'Ziua mea', [
    ['ora', 'Cât e ceasul? (What time is it?)', [
      ['Ce înseamnă „It’s three o’clock.”?', 'Este ora trei fix.', 'Este trei și jumătate.|Este ora două.|Sunt trei minute.', '🕒'],
      ['Cum spunem „Este ora șapte.” în engleză?', 'It’s seven o’clock.', 'It’s eleven o’clock.|It’s half past seven.|It’s seventy.', '🕖'],
      ['Ce înseamnă „half past six”?', 'șase și jumătate', 'șase fix|șapte fără un sfert|șase și un sfert', '🕡'],
      ['Ce înseamnă „quarter past two”?', 'două și un sfert', 'două fără un sfert|două și jumătate|două fix', '🕑'],
      ['Ce întrebăm ca să aflăm ora?', 'What time is it?', 'How old are you?|What’s the weather like?|Where is it?', '⌚'],
      ['Câte minute are o oră? (în engleză)', 'sixty', 'sixteen|thirty|one hundred', '⏱️'],
    ]],
    ['rutina', 'Activitățile zilnice (Daily routine)', [
      ['Ce înseamnă „I get up at seven.”?', 'Mă trezesc la ora șapte.', 'Mă culc la ora șapte.|Mănânc la ora șapte.|Plec la ora șapte.', '⏰'],
      ['Ce înseamnă „brush my teeth”?', 'mă spăl pe dinți', 'mă pieptăn|mă îmbrac|mă spăl pe mâini', '🪥'],
      ['Cum spunem „Merg la școală.” în engleză?', 'I go to school.', 'I go to bed.|I have lunch.|I do homework.', '🏫'],
      ['Ce înseamnă „I do my homework.”?', 'Îmi fac temele.', 'Mă joc afară.|Mă uit la televizor.|Îmi fac patul.', '📝'],
      ['Ce înseamnă „She goes to bed at nine.”?', 'Ea se culcă la ora nouă.', 'Ea se trezește la nouă.|Ea are nouă ani.|Ea merge la școală la nouă.', '🛏️'],
      ['Alege forma corectă: He ___ breakfast at 8.', 'has', 'have|having|to have', '🥣', 'La „he / she / it”, verbul primește -s: he has, she plays.'],
    ]],
  ]);
  L.adauga(EN, 4, 'Orașul și oamenii', [
    ['meserii', 'Meserii (Jobs)', [
      ['Cine este „teacher”?', 'profesorul / învățătorul', 'medicul|bucătarul|polițistul', '👩‍🏫'],
      ['Cum se spune „doctor” în engleză?', 'doctor', 'driver|farmer|pilot', '🩺'],
      ['Cine gătește într-un restaurant? (în engleză)', 'a cook', 'a nurse|a vet|a pilot', '👨‍🍳'],
      ['Cine are grijă de animalele bolnave?', 'a vet', 'a dentist|a firefighter|a baker', '🐾'],
      ['Ce face „a firefighter”?', 'stinge incendiile', 'face pâine|conduce avionul|predă la școală', '🚒'],
      ['Cine pilotează un avion? (în engleză)', 'a pilot', 'a farmer|a teacher|a singer', '✈️'],
    ]],
    ['orasul', 'Locuri din oraș (Places in town)', [
      ['Ce este „hospital”?', 'spitalul', 'școala|parcul|magazinul', '🏥'],
      ['Unde cumpărăm pâine? (în engleză)', 'at the bakery', 'at the library|at the zoo|at the station', '🥖'],
      ['Ce este „library”?', 'biblioteca', 'librăria|laboratorul|cofetăria', '📚', 'Atenție: „library” = bibliotecă (împrumutăm cărți), „bookshop” = librărie.'],
      ['Unde vedem animale sălbatice în oraș? (în engleză)', 'at the zoo', 'at the bank|at the post office|at the cinema', '🦁'],
      ['Ce înseamnă „Turn left.”?', 'Fă la stânga.', 'Fă la dreapta.|Mergi înainte.|Oprește-te.', '⬅️'],
      ['Ce înseamnă „The park is next to the school.”?', 'Parcul este lângă școală.', 'Parcul este în spatele școlii.|Parcul este departe de școală.|Parcul este în școală.', '🌳'],
    ]],
    ['sport', 'Sporturi și timp liber (Sports and hobbies)', [
      ['Cum se spune „fotbal” în engleză?', 'football', 'basketball|tennis|swimming', '⚽'],
      ['Ce sport se joacă cu rachete și o minge mică?', 'tennis', 'football|skiing|running', '🎾'],
      ['Ce înseamnă „I play the piano.”?', 'Eu cânt la pian.', 'Eu ascult pianul.|Eu am un pian mare.|Eu repar pianul.', '🎹'],
      ['Ce înseamnă „My hobby is reading.”?', 'Hobby-ul meu este cititul.', 'Hobby-ul meu este cântatul.|Nu-mi place să citesc.|Citesc la școală.', '📚'],
      ['Ce sport facem iarna pe munte? (în engleză)', 'skiing', 'swimming|cycling|volleyball', '⛷️'],
      ['Ce înseamnă „Let’s play together!”?', 'Hai să ne jucăm împreună!', 'Nu vreau să mă joc.|Joacă-te singur!|Unde ne jucăm?', '🤝'],
    ]],
  ]);

  // =================================================================== DEZVOLTARE PERSONALĂ — clasa I
  L.adauga(DP, 1, 'Eu și emoțiile mele', [
    ['eu', 'Eu sunt eu! (cine sunt, ce îmi place)', [
      ['Ce ne face pe fiecare dintre noi deosebiți?', 'fiecare are calitățile lui', 'toți suntem la fel|doar hainele|doar numele', '🌟'],
      ['Ce înseamnă să te prezinți?', 'să spui cum te numești și ceva despre tine', 'să pleci fără să saluți|să vorbești despre altcineva|să taci', '🙋'],
      ['Ce este o calitate?', 'un lucru bun la cineva, de exemplu „sunt prietenos”', 'o haină nouă|o jucărie scumpă|o greșeală', '💛'],
      ['Care este o calitate?', 'răbdarea', 'lenea|minciuna|lăcomia', '⭐'],
      ['Ce faci dacă nu știi încă să faci ceva?', 'exersez și cer ajutor', 'renunț imediat|plâng mereu|mă supăr pe ceilalți', '💪'],
      ['Ce putem spune despre un coleg care desenează altfel decât noi?', 'fiecare are felul lui, și e în regulă', 'desenul lui e urât|trebuie să deseneze ca noi|nu trebuie să mai deseneze', '🎨'],
    ]],
    ['emotii-de-baza', 'Emoțiile de bază: bucurie, tristețe, frică, furie', [
      ['Ce simțim când primim un cadou drag?', 'bucurie', 'frică|furie|tristețe', '😄'],
      ['Ce simțim când pleacă un prieten departe?', 'tristețe', 'bucurie|furie|curaj', '😢'],
      ['Ce emoție poate apărea când e furtună și auzim tunete?', 'frică', 'bucurie|plictiseală|mândrie', '😨'],
      ['Ce emoție simțim când cineva ne strică jucăria intenționat?', 'furie', 'bucurie|liniște|recunoștință', '😠'],
      ['Ce putem face când suntem furioși?', 'respirăm adânc și numărăm până la 10', 'lovim pe cineva|aruncăm lucruri|țipăm la toți', '🌬️', 'Respirația adâncă ne ajută să ne liniștim înainte să vorbim.'],
      ['Ce faci când un coleg este trist?', 'îl întreb ce s-a întâmplat și îl încurajez', 'râd de el|îl las singur mereu|îi iau jucăria', '🤗'],
      ['Este în regulă să simțim tristețe uneori?', 'da, toate emoțiile sunt firești', 'nu, niciodată|doar adulții au voie|doar la școală', '💙'],
    ]],
  ]);
  L.adauga(DP, 1, 'Eu și ceilalți', [
    ['familia-prietenii', 'Familia și prietenii', [
      ['Cine face parte din familia mea?', 'părinții, frații și bunicii', 'toți colegii de școală|vecinii de bloc|toți copiii din parc', '👨‍👩‍👧'],
      ['Ce face un prieten bun?', 'te ajută și se joacă frumos cu tine', 'râde de tine|îți ia lucrurile|te minte', '🤝'],
      ['Cum poți ajuta acasă?', 'îmi strâng jucăriile', 'las totul în dezordine|mă cert cu frații|nu ascult pe nimeni', '🧸'],
      ['Ce spui când greșești față de cineva?', 'Îmi pare rău!', 'Nu-mi pasă!|Tu ești de vină!|Nimic', '🙏'],
      ['Cum ne purtăm când ne jucăm cu alți copii?', 'așteptăm să ne vină rândul', 'luăm toate jucăriile|împingem|plecăm supărați', '⏳'],
      ['Ce faci când un coleg nou nu are cu cine să se joace?', 'îl invit să se joace cu noi', 'mă prefac că nu-l văd|râd de el|îi spun să plece', '😊'],
    ]],
    ['reguli-clasa', 'Reguli în clasă și în familie', [
      ['Ce facem când vrem să vorbim în clasă?', 'ridicăm mâna', 'strigăm|ne ridicăm pe bancă|vorbim toți odată', '✋'],
      ['Ce cuvânt magic folosim când cerem ceva?', 'te rog', 'dă-mi|imediat|repede', '✨'],
      ['Ce facem când vorbește altcineva?', 'ascultăm până termină', 'îl întrerupem|vorbim mai tare|ne uităm pe geam', '👂'],
      ['De ce avem reguli în clasă?', 'ca să ne simțim bine și în siguranță', 'ca să ne pedepsim|ca să nu ne jucăm deloc|fără niciun motiv', '📋'],
      ['Ce spunem când primim ajutor?', 'Mulțumesc!', 'Pa!|Nu vreau!|Gata!', '🙏'],
      ['Ce facem cu lucrurile colegilor?', 'le cerem voie înainte să le folosim', 'le luăm fără să întrebăm|le ascundem|le stricăm', '✏️'],
    ]],
    ['meserii-1', 'Meserii din jurul meu', [
      ['Cine ne învață să citim și să scriem?', 'învățătoarea', 'brutarul|pompierul|mecanicul', '👩‍🏫'],
      ['Cine are grijă de sănătatea noastră?', 'medicul', 'zidarul|croitorul|șoferul', '🩺'],
      ['Cine face pâinea?', 'brutarul', 'poștașul|pictorul|pilotul', '🍞'],
      ['Cine stinge incendiile?', 'pompierul', 'bucătarul|vânzătorul|grădinarul', '🚒'],
      ['Cine aduce scrisorile?', 'poștașul', 'medicul|polițistul|frizerul', '✉️'],
      ['Ce unealtă folosește un grădinar?', 'sapa', 'stetoscopul|pensula de machiaj|volanul', '🌱'],
    ]],
  ]);

  // =================================================================== DEZVOLTARE PERSONALĂ — clasa a II-a
  L.adauga(DP, 2, 'Mă cunosc și îmi înțeleg emoțiile', [
    ['calitati', 'Calitățile și interesele mele', [
      ['Care dintre acestea este o calitate?', 'sunt harnic', 'sunt leneș|sunt nepoliticos|sunt mincinos', '⭐'],
      ['Ce este un interes (o pasiune)?', 'un lucru care îmi place mult să-l fac', 'o regulă a școlii|o temă obligatorie|o greșeală', '🎯'],
      ['Ce putem face cu un lucru pe care încă nu-l facem bine?', 'să-l exersăm ca să ne îmbunătățim', 'să râdem de noi|să-l ascundem|să-i certăm pe alții', '📈'],
      ['Ce înseamnă să fii perseverent?', 'să nu renunți ușor', 'să te superi repede|să lucrezi doar o dată|să copiezi', '🧗'],
      ['Cum ne arătăm respectul față de cei care sunt diferiți de noi?', 'îi acceptăm și îi tratăm frumos', 'îi poreclim|nu vorbim cu ei|râdem de ei', '🤝'],
      ['Ce spune despre tine propoziția „Îmi place să ajut”?', 'că ești săritor', 'că ești leneș|că ești zgârcit|că ești supărat', '💛'],
    ]],
    ['emotii-2', 'Emoții: cum le recunosc și ce fac cu ele', [
      ['Ce emoție simți când ți se întâmplă ceva neașteptat?', 'surpriză', 'plictiseală|furie|rușine', '😮'],
      ['Cum ne dăm seama ce simte un coleg?', 'după fața lui, după voce și după ce face', 'după culoarea hainelor|după ghiozdan|nu se poate deloc', '🧐'],
      ['Ce putem face când ne este frică de o lucrare?', 'ne pregătim și vorbim cu un adult', 'nu mai venim la școală|ne ascundem|mințim', '📚'],
      ['Ce înseamnă să fii empatic?', 'să înțelegi ce simte altcineva', 'să râzi de alții|să te gândești doar la tine|să câștigi mereu', '💞'],
      ['Ce faci când ești supărat pe un prieten?', 'îi spun calm ce m-a supărat', 'îl lovesc|nu mai vorbesc niciodată cu el|îl vorbesc de rău', '🗣️'],
      ['Ce simte, probabil, un copil care a câștigat un concurs?', 'mândrie și bucurie', 'frică și tristețe|furie|dezgust', '🏆'],
    ]],
  ]);
  L.adauga(DP, 2, 'Învăț să învăț și descopăr meseriile', [
    ['organizare', 'Cum îmi organizez timpul și lucrurile', [
      ['Când ne pregătim ghiozdanul?', 'seara, după orar', 'dimineața, în fugă|niciodată|în pauza mare', '🎒'],
      ['Ce ne ajută să ne amintim ce avem de făcut?', 'un program (orar) al zilei', 'să ne grăbim|să ne jucăm toată ziua|să uităm', '🗓️'],
      ['Când e bine să ne facem temele?', 'după o scurtă pauză, înainte de joacă lungă', 'noaptea târziu|în drum spre școală|deloc', '📝'],
      ['Ce faci dacă nu înțelegi o temă?', 'întreb învățătoarea sau un părinte', 'o las nefăcută|copiez de la un coleg|o arunc', '❓'],
      ['De ce e bine să avem un loc ordonat pentru învățat?', 'găsim ușor lucrurile și ne concentrăm', 'ca să ne plictisim|ca să ne jucăm mai mult|nu contează', '🗂️'],
      ['Cât ar trebui să doarmă un școlar?', 'aproximativ 10 ore pe noapte', '3 ore|5 ore|cât vrea, chiar deloc', '😴'],
    ]],
    ['meserii-2', 'Meserii, unelte și locuri de muncă', [
      ['Ce unealtă folosește tâmplarul?', 'ferăstrăul', 'seringa|foarfeca de frizerie|lingura de lemn', '🪚'],
      ['Unde lucrează o asistentă medicală?', 'la spital', 'la brutărie|pe șantier|în livadă', '🏥'],
      ['Ce face un fermier?', 'cultivă plante și crește animale', 'repară mașini|vinde bilete|conduce trenul', '🚜'],
      ['Cine repară instalația electrică?', 'electricianul', 'croitorul|cofetarul|bibliotecarul', '💡'],
      ['Ce folosește un medic ca să asculte inima?', 'stetoscopul', 'ciocanul|pensula|cântarul de bucătărie', '🩺'],
      ['De ce sunt importante toate meseriile?', 'fiecare ajută oamenii într-un fel', 'doar unele contează|ca să câștigăm concursuri|nu sunt importante', '🌍'],
    ]],
  ]);

  // =================================================================== MUZICĂ ȘI MIȘCARE — clasa I
  L.adauga(MU, 1, 'Lumea sunetelor', [
    ['sunete', 'Sunete din jur: tare, încet, înalt, jos', [
      ['Cum este sunetul unui tunet?', 'tare', 'încet|șoptit|abia se aude', '⛈️'],
      ['Cum este foșnetul frunzelor?', 'încet', 'foarte tare|asurzitor|ca o sirenă', '🍃'],
      ['Care sunet este mai înalt (mai subțire)?', 'ciripitul unei păsărele', 'mormăitul unui urs|tunetul|vuietul unui camion', '🐦'],
      ['Care sunet este mai jos (mai gros)?', 'mugetul vacii', 'piuitul puiului|clinchetul unui clopoțel|fluieratul', '🐄'],
      ['Ce facem ca să nu deranjăm pe cei care dorm?', 'vorbim încet', 'cântăm tare|bătem din palme|strigăm', '🤫'],
      ['Ce sunet este lung?', 'sunetul unei sirene care ține mult', 'o bătaie scurtă în ușă|un pocnet|un pas', '🚨'],
    ]],
    ['cantarea', 'Cântăm frumos', [
      ['Cum stăm când cântăm?', 'drepți, cu spatele drept', 'cocoșați|întinși pe bancă|cu capul în jos', '🧍'],
      ['Ce facem înainte de a începe un vers?', 'tragem aer pe nas, liniștit', 'ținem respirația mult|tușim|vorbim', '🌬️'],
      ['Cum cântăm în cor?', 'împreună, ascultându-ne unii pe alții', 'fiecare cât mai tare|fiecare alt cântec|doar cine vrea', '🎶'],
      ['Ce este un cântec?', 'versuri unite cu o melodie', 'un desen colorat|o poveste fără sunet|un joc de cuburi', '🎵'],
      ['Ce este refrenul?', 'partea din cântec care se repetă', 'titlul cântecului|ultimul cuvânt|un instrument', '🔁'],
      ['De ce nu strigăm când cântăm?', 'ca să ne protejăm vocea și să sune frumos', 'ca să nu ne audă nimeni|fiindcă e interzis să cântăm|ca să terminăm repede', '🎤'],
    ]],
  ]);
  L.adauga(MU, 1, 'Ritm, mișcare și instrumente', [
    ['ritm-miscare', 'Bătăi din palme și mișcare pe muzică', [
      ['Cum ne mișcăm pe o muzică rapidă?', 'repede, vioi', 'foarte încet|deloc|doar cu ochii', '🏃'],
      ['Cum ne mișcăm pe un cântec de leagăn?', 'lin, încet', 'sărind repede|bătând din picioare tare|alergând', '🌙'],
      ['Ce putem face pe ritmul unui cântec?', 'batem din palme', 'ne astupăm urechile|ne culcăm|plecăm din clasă', '👏'],
      ['Ce este un dans popular românesc în cerc?', 'hora', 'valsul|tangoul|baletul', '💃'],
      ['Ce înseamnă să mergem „în ritm”?', 'pașii se potrivesc cu bătăile muzicii', 'mergem cât vrem|alergăm la întâmplare|stăm pe loc', '🥁'],
      ['Ce facem în jocul cu „statuile muzicale” când se oprește muzica?', 'încremenim pe loc', 'dansăm mai repede|cântăm tare|ieșim din joc', '🗿'],
    ]],
    ['instrumente-1', 'Instrumente muzicale', [
      ['La ce instrument batem cu bețe?', 'tobă', 'vioară|pian|flaut', '🥁'],
      ['Ce instrument are clape albe și negre?', 'pianul', 'toba|chitara|trompeta', '🎹'],
      ['La ce instrument suflăm?', 'flaut', 'tobă|pian|xilofon', '🪈'],
      ['Ce instrument are corzi și se cântă cu arcuș?', 'vioara', 'toba|trompeta|naiul', '🎻'],
      ['Ce instrument are clopoței mici și se scutură?', 'tamburina', 'pianul|vioara|orga', '🪇'],
      ['Ce instrument cântă cu tuburi de lemn, suflând (instrument popular)?', 'naiul', 'chitara electrică|toba mare|pianul', '🎶'],
    ]],
  ]);

  // =================================================================== MUZICĂ ȘI MIȘCARE — clasa a II-a
  L.adauga(MU, 2, 'Elemente de limbaj muzical', [
    ['durate', 'Sunete lungi și scurte (ta și ti-ti)', [
      ['Cum citim ritmic o pătrime?', 'ta', 'ti-ti|ta-a|pauză', '♩', 'Pătrimea are o bătaie: o citim „ta”.'],
      ['Cum citim ritmic două optimi?', 'ti-ti', 'ta|ta-a|ta-ta-ta', '♫', 'Două optimi durează cât o pătrime: „ti-ti”.'],
      ['Câte optimi încap într-o pătrime?', '2', '1|3|4', '🎵'],
      ['Care sunet durează mai mult?', 'pătrimea', 'optimea|ambele la fel|niciunul', '⏳', 'Optimea durează cât o jumătate de pătrime.'],
      ['Ce facem la o pauză în muzică?', 'tăcem, dar păstrăm ritmul', 'cântăm mai tare|ne oprim din tot cântecul|batem din picioare', '🤫'],
      ['Ce arată semnul de repetiție dintr-un cântec?', 'că o parte se cântă încă o dată', 'că se termină cântecul|că trebuie să tăcem|că se cântă mai încet', '🔁'],
    ]],
    ['tempo-nuante', 'Repede sau rar, tare sau încet', [
      ['Ce înseamnă tempo?', 'cât de repede sau rar se cântă', 'cât de tare se cântă|ce instrument cântă|cine cântă', '⏱️'],
      ['Cum este, de obicei, tempoul unui cântec de leagăn?', 'rar', 'foarte repede|grăbit|alergat', '🌙'],
      ['Cum este tempoul unui dans vesel?', 'repede', 'foarte rar|oprit|trist', '💃'],
      ['Cum cântăm un cântec de leagăn?', 'încet și lin', 'foarte tare|strigând|cu bătăi puternice', '👶'],
      ['Cum cântăm un marș?', 'hotărât, cu pași egali', 'foarte trist|șoptit și rar|fără ritm', '🥁'],
      ['Ce face un dirijor?', 'conduce corul sau orchestra', 'vinde bilete|repară instrumente|scrie versuri', '🎼'],
    ]],
  ]);
  L.adauga(MU, 2, 'Cântece și obiceiuri', [
    ['colinde', 'Colinde și cântece de sărbători', [
      ['Când se cântă colindele?', 'de Crăciun', 'de Paști|vara|de 1 Iunie', '🎄'],
      ['Ce obicei de Anul Nou se face cu un plug împodobit?', 'Plugușorul', 'Mărțișorul|Paparuda|Drăgaica', '🌾'],
      ['Ce primesc colindătorii, după tradiție?', 'colaci, mere și nuci', 'ghiozdane|jucării electronice|bilete de cinema', '🥨'],
      ['Ce obicei de Anul Nou se face aruncând boabe de grâu, pentru belșug?', 'Semănatul', 'Mărțișorul|Ouăle roșii|Paparuda', '🌾'],
      ['Ce instrument sună în multe colinde, la cei ce merg cu „Capra”?', 'toba', 'pianul|vioara electrică|orga', '🥁'],
      ['Care este un colind românesc cunoscut?', '„O, ce veste minunată!”', '„Mulți ani trăiască!”|„Deșteaptă-te, române!”|„Hora Unirii”', '⭐'],
    ]],
    ['instrumente-2', 'Familii de instrumente', [
      ['Din ce familie face parte vioara?', 'instrumente cu coarde', 'instrumente de suflat|instrumente de percuție|instrumente electronice', '🎻'],
      ['Din ce familie face parte trompeta?', 'instrumente de suflat', 'instrumente cu coarde|instrumente de percuție|niciuna', '🎺'],
      ['Din ce familie face parte toba?', 'instrumente de percuție', 'instrumente cu coarde|instrumente de suflat|instrumente cu clape', '🥁'],
      ['Ce instrument cu coarde se ciupește cu degetele?', 'chitara', 'trompeta|toba|flautul', '🎸'],
      ['Ce este o orchestră?', 'un grup mare de instrumentiști', 'un singur cântăreț|o sală de sport|un cântec', '🎼'],
      ['Ce instrument popular are un burduf și clape?', 'acordeonul', 'naiul|fluierul|toaca', '🪗'],
    ]],
  ]);

  // =================================================================== MUZICĂ ȘI MIȘCARE — clasa a III-a
  L.adauga(MU, 3, 'Notația muzicală', [
    ['portativul', 'Portativul și cheia sol', [
      ['Câte linii are portativul?', '5', '4|6|7', '🎼'],
      ['Câte spații are portativul între linii?', '4', '5|3|6', '🎼'],
      ['Cum se numesc semnele care arată sunetele pe portativ?', 'note', 'litere|cifre|puncte cardinale', '🎵'],
      ['Pe ce linie a portativului se scrie cheia sol?', 'linia a 2-a', 'linia 1|linia a 3-a|linia a 5-a', '🎵', 'Cheia sol pornește de pe linia a doua, unde se află nota sol.'],
      ['Cum numărăm liniile portativului?', 'de jos în sus', 'de sus în jos|de la dreapta|la întâmplare', '⬆️'],
      ['Unde se scrie nota do (do1)?', 'pe o linie suplimentară, sub portativ', 'pe linia a 5-a|în spațiul 4|deasupra cheii', '🎵'],
    ]],
    ['notele', 'Notele muzicale', [
      ['Care este nota care urmează după do?', 're', 'mi|si|fa', '🎶'],
      ['Ce notă vine după sol?', 'la', 'fa|si|do', '🎶'],
      ['Câte note diferite are gama do (do–si)?', '7', '5|8|12', '🎹', 'Do, re, mi, fa, sol, la, si — apoi se reia do, mai sus.'],
      ['Care este ordinea corectă?', 'do, re, mi, fa', 'do, mi, re, fa|re, do, mi, fa|fa, mi, re, do', '🎼'],
      ['Ce notă se află între mi și sol?', 'fa', 're|la|si', '🎶'],
      ['Ce notă vine înainte de do2 (do de sus)?', 'si', 'la|re|sol', '🎶'],
    ]],
  ]);
  L.adauga(MU, 3, 'Ritm și măsură', [
    ['durate-3', 'Pătrimea, optimea, doimea', [
      ['Câte pătrimi durează o doime?', '2', '1|3|4', '🎵', 'Doimea ține două bătăi: „ta-a”.'],
      ['Câte optimi durează o pătrime?', '2', '1|4|3', '♩'],
      ['Câte optimi durează o doime?', '4', '2|3|8', '🎵'],
      ['Cum citim ritmic o doime?', 'ta-a', 'ta|ti-ti|ti', '🎵'],
      ['Ce durată are o bătaie în măsura de 2/4?', 'pătrimea', 'doimea|nota întreagă|optimea', '♩'],
      ['Ce semn arată că tăcem o pătrime?', 'pauza de pătrime', 'cheia sol|bara de măsură|semnul de repetiție', '🤫'],
    ]],
    ['masura', 'Măsura de 2/4', [
      ['Ce desparte măsurile pe portativ?', 'bara de măsură', 'cheia sol|pauza|nota do', '🎼'],
      ['Câte pătrimi are o măsură de 2/4?', '2', '3|4|1', '🥁'],
      ['Ce dans românesc este, de obicei, în măsura de 2/4?', 'hora', 'valsul|menuetul|tangoul', '💃'],
      ['Care bătaie este mai accentuată în măsura de 2/4?', 'prima', 'a doua|niciuna|ultima din cântec', '👏'],
      ['Ce arată bara dublă de final?', 'sfârșitul cântecului', 'începutul cântecului|o pauză scurtă|schimbarea notei', '🏁'],
      ['Ce durate încap exact într-o măsură de 2/4?', 'o doime', 'trei pătrimi|o notă întreagă|patru pătrimi', '🎵'],
    ]],
  ]);

  // =================================================================== MUZICĂ ȘI MIȘCARE — clasa a IV-a
  L.adauga(MU, 4, 'Limbaj muzical', [
    ['masura-3-4', 'Măsura de 3/4 și nota întreagă', [
      ['Câte pătrimi are o măsură de 3/4?', '3', '2|4|6', '🎼'],
      ['Ce dans se cântă de obicei în măsura de 3/4?', 'valsul', 'hora|marșul|sârba', '💃'],
      ['Câte pătrimi durează nota întreagă?', '4', '2|3|1', '🎵'],
      ['Ce durată are doimea cu punct?', '3 pătrimi', '2 pătrimi|4 pătrimi|o pătrime', '🎵', 'Punctul adaugă jumătate din durata notei: 2 + 1 = 3 pătrimi.'],
      ['Care bătaie e accentuată în măsura de 3/4?', 'prima', 'a doua|a treia|toate la fel', '👏'],
      ['Cum numărăm o măsură de 3/4?', 'unu-doi-trei', 'unu-doi|unu-doi-trei-patru|unu', '🔢'],
    ]],
    ['nuante', 'Nuanțe și tempo (piano, forte)', [
      ['Ce înseamnă „piano” (p) în muzică?', 'încet', 'tare|repede|rar', '🤫'],
      ['Ce înseamnă „forte” (f) în muzică?', 'tare', 'încet|lin|șoptit', '📢'],
      ['Ce înseamnă „crescendo”?', 'crescând treptat intensitatea', 'scăzând intensitatea|oprind muzica|repetând', '📈'],
      ['Ce este un canon?', 'același cântec început pe rând de mai multe grupe', 'un cântec cântat de un singur copil|un instrument|o pauză lungă', '🔁'],
      ['Ce înseamnă să cântăm legato?', 'legat, fără întreruperi între sunete', 'sacadat|în șoaptă|fără melodie', '〰️'],
      ['Ce înseamnă „allegro”?', 'repede, vesel', 'foarte rar|foarte încet|trist și lent', '⚡'],
    ]],
  ]);
  L.adauga(MU, 4, 'Muzica românească', [
    ['muzica-romaneasca', 'Compozitori și cântece românești', [
      ['Cine a compus „Rapsodia română”?', 'George Enescu', 'Ciprian Porumbescu|Mihai Eminescu|Ion Creangă', '🎻'],
      ['Cine a compus „Balada” pentru vioară și pian?', 'Ciprian Porumbescu', 'George Enescu|Anton Pann|Nicolae Grigorescu', '🎻'],
      ['Care este imnul național al României?', '„Deșteaptă-te, române!”', '„Hora Unirii”|„O, brad frumos”|„Mulți ani trăiască!”', '🇷🇴'],
      ['Cine a scris versurile imnului „Deșteaptă-te, române!”?', 'Andrei Mureșanu', 'Mihai Eminescu|Vasile Alecsandri|George Coșbuc', '📜'],
      ['Ce cântec se cântă de 24 ianuarie, la Ziua Unirii?', '„Hora Unirii”', '„O, ce veste minunată!”|„Mulți ani trăiască!”|„Doina”', '🤝'],
      ['Ce este doina?', 'un cântec popular românesc, de obicei trist și liber', 'un dans foarte rapid|un instrument de suflat|o notă muzicală', '🎶'],
    ]],
    ['instrumente-populare', 'Instrumente populare românești', [
      ['Ce instrument popular este făcut din mai multe tuburi de lungimi diferite?', 'naiul', 'cobza|țambalul|toba', '🎶'],
      ['Ce instrument popular simplu, de lemn, are găuri și se suflă?', 'fluierul', 'vioara|cobza|țambalul', '🪈'],
      ['Ce instrument are corzi pe care se bate cu ciocănele?', 'țambalul', 'naiul|fluierul|buciumul', '🎵'],
      ['Ce instrument lung, de lemn, folosesc ciobanii la munte ca să cheme?', 'buciumul', 'pianul|vioara|acordeonul', '⛰️'],
      ['Ce instrument cu corzi, cu burta rotunjită, se ciupește?', 'cobza', 'naiul|toba|trompeta', '🪕'],
      ['Ce este taraful?', 'un grup de muzicanți populari', 'un dans|un costum popular|un fel de mâncare', '🎻'],
    ]],
  ]);

  // =================================================================== ARTE VIZUALE ȘI ABILITĂȚI PRACTICE — clasa I
  L.adauga(AV, 1, 'Punctul, linia și culoarea', [
    ['punct-linie', 'Punctul și linia', [
      ['Ce fel de linie este marginea unei rigle?', 'dreaptă', 'curbă|ondulată|frântă', '📏'],
      ['Ce linie seamănă cu valurile mării?', 'ondulată', 'dreaptă|punctată|verticală', '🌊'],
      ['Ce linie seamănă cu dinții unui fierăstrău?', 'în zigzag (frântă)', 'ondulată|dreaptă|circulară', '⚡'],
      ['Ce linie stă „în picioare”, de sus în jos?', 'verticală', 'orizontală|oblică|ondulată', '⬇️'],
      ['Ce linie seamănă cu linia orizontului?', 'orizontală', 'verticală|în zigzag|spirală', '🌅'],
      ['Ce obținem dacă punem multe puncte unul lângă altul?', 'o linie punctată', 'o culoare nouă|o pată de apă|un cerc colorat', '⋯'],
    ]],
    ['culori-primare', 'Culorile primare', [
      ['Care sunt culorile primare?', 'roșu, galben, albastru', 'verde, oranj, violet|alb, negru, gri|roz, maro, verde', '🎨', 'Culorile primare nu se pot obține din amestec.'],
      ['Care culoare este primară?', 'galben', 'verde|oranj|violet', '🟡'],
      ['Ce culoare are cerul senin?', 'albastru', 'roșu|maro|negru', '🔵'],
      ['Ce culoare primară are o căpșună coaptă?', 'roșu', 'albastru|galben|verde', '🍓'],
      ['Ce folosim ca să pictăm cu acuarele?', 'pensula și apă', 'foarfeca și lipici|rigla și guma|ciocanul', '🖌️'],
      ['Ce facem cu pensula după ce am terminat?', 'o spălăm cu apă', 'o aruncăm|o lăsăm plină de culoare|o rupem', '💧'],
    ]],
  ]);
  L.adauga(AV, 1, 'Abilități practice', [
    ['hartie', 'Lucrăm cu hârtia: rupem, decupăm, lipim', [
      ['Cum ținem foarfeca atunci când o dăm unui coleg?', 'cu vârful închis, spre noi', 'cu vârful spre el|aruncată|deschisă', '✂️'],
      ['Cu ce lipim hârtia?', 'cu lipici', 'cu apă|cu plastilină|cu creionul', '🧴'],
      ['Ce este colajul?', 'o lucrare din bucăți de hârtie lipite', 'un cântec|un desen doar cu creionul|o figurină din lut', '🖼️'],
      ['Ce este origami?', 'arta de a îndoi hârtia', 'pictura pe sticlă|modelarea lutului|cusutul', '🦢'],
      ['Ce facem cu resturile de hârtie după lucru?', 'le punem la coșul de hârtie (reciclare)', 'le aruncăm pe jos|le ascundem în bancă|le lăsăm pe masă', '♻️'],
      ['Ce trebuie să facem înainte să decupăm o formă?', 'să o desenăm pe hârtie', 'să o lipim|să o pictăm cu apă|să o rupem', '✏️'],
    ]],
    ['modelaj', 'Modelajul cu plastilină', [
      ['Ce putem modela cu plastilina?', 'figurine și forme', 'desene pe hârtie|cântece|texte', '🧸'],
      ['Ce formă obținem rulând plastilina între palme, în cerc?', 'o bilă', 'un cub|o foaie|un triunghi', '⚪'],
      ['Ce formă obținem rulând plastilina pe masă, înainte și înapoi?', 'un sul (un cârnăcior)', 'o bilă|o placă|un cub', '〰️'],
      ['Ce obținem dacă apăsăm o bilă de plastilină cu palma?', 'o turtă (o formă plată)', 'un sul|un con|un cub', '🫓'],
      ['Ce facem după ce lucrăm cu plastilina?', 'ne spălăm pe mâini și strângem masa', 'o lipim de bancă|o mâncăm|o lăsăm pe jos', '🧼'],
      ['Din ce mai putem modela, în afară de plastilină?', 'din lut sau din aluat', 'din apă|din fum|din hârtie de calc', '🏺'],
    ]],
  ]);

  // =================================================================== ARTE VIZUALE ȘI ABILITĂȚI PRACTICE — clasa a II-a
  L.adauga(AV, 2, 'Culorile', [
    ['culori-secundare', 'Culorile secundare (amestecuri)', [
      ['Ce culoare obținem din galben și albastru?', 'verde', 'oranj|violet|maro', '🟢'],
      ['Ce culoare obținem din roșu și galben?', 'oranj (portocaliu)', 'verde|violet|roz', '🟠'],
      ['Ce culoare obținem din roșu și albastru?', 'violet (mov)', 'verde|oranj|galben', '🟣'],
      ['Care culoare este secundară?', 'verde', 'roșu|galben|albastru', '🎨', 'Culorile secundare se obțin amestecând două culori primare.'],
      ['Ce culoare obținem din roșu și alb?', 'roz', 'violet|maro|gri', '🩷'],
      ['Ce culoare obținem din negru și alb?', 'gri', 'roz|maro|albastru', '🩶'],
    ]],
    ['forme', 'Forma: plană și cu volum', [
      ['Ce formă are o minge?', 'sferă (formă rotundă, cu volum)', 'pătrat|triunghi|dreptunghi', '⚽'],
      ['Ce formă are o felie de pâine privită din față?', 'aproape pătrată, plată', 'sferă|con|cilindru', '🍞'],
      ['Ce formă are o pălărie de clovn?', 'con', 'cub|sferă|cilindru', '🥳'],
      ['Ce obiect are formă de cub?', 'zarul', 'mingea|creionul|farfuria', '🎲'],
      ['Desenul pe hârtie are formă…', 'plană', 'cu volum|lichidă|sonoră', '📄'],
      ['O figurină din plastilină are formă…', 'cu volum (spațială)', 'plană|desenată|invizibilă', '🧸'],
    ]],
  ]);
  L.adauga(AV, 2, 'Tehnici de lucru', [
    ['tehnici-2', 'Amprentare, dactilopictură, colaj', [
      ['Ce este dactilopictura?', 'pictura cu degetele', 'pictura cu pensula pe perete|modelajul|cusutul', '🖐️'],
      ['Ce este amprentarea?', 'imprimarea unei forme (frunză, burete) pe hârtie', 'decuparea hârtiei|cântatul la tobă|modelarea lutului', '🍂'],
      ['Ce obținem dacă îndoim foaia cu o pată de culoare încă udă?', 'o formă simetrică (de exemplu un fluture)', 'o foaie albă|o linie dreaptă|o gaură', '🦋'],
      ['Ce materiale putem folosi la un colaj?', 'hârtie colorată, material textil, frunze', 'apă și sare|nisip ud și pietre mari|doar creion', '🖼️'],
      ['Ce este un mozaic?', 'o imagine făcută din bucățele mici lipite', 'un cântec popular|o pictură cu degetele|o sculptură mare', '🧩'],
      ['Cum ne protejăm hainele când pictăm?', 'purtăm un șorț', 'nu ne protejăm|pictăm în pat|purtăm hainele de sărbătoare', '🥼'],
    ]],
    ['materiale-naturale', 'Lucrări din materiale naturale și reciclabile', [
      ['Ce putem folosi toamna pentru o lucrare cu materiale naturale?', 'frunze, ghinde și castane', 'sticle sparte|baterii|medicamente', '🌰'],
      ['Ce putem face dintr-o cutie de carton?', 'o căsuță sau o mașinuță', 'o prăjitură|o lampă electrică|un cântec', '📦'],
      ['De ce refolosim materialele?', 'ca să protejăm natura', 'ca să facem mizerie|ca să le stricăm|nu are niciun rost', '♻️'],
      ['Ce putem face dintr-un rulou de carton?', 'un binoclu de jucărie', 'un pahar cu apă|o pernă|o foarfecă', '🔭'],
      ['Ce NU folosim în lucrări, fiindcă e periculos?', 'cioburi de sticlă', 'hârtie colorată|frunze uscate|dopuri de plută', '⚠️'],
      ['Din ce putem face o mărgea pentru un colier?', 'din paste uscate colorate', 'din apă|din gheață|din aer', '📿'],
    ]],
  ]);

  // =================================================================== ARTE VIZUALE ȘI ABILITĂȚI PRACTICE — clasa a III-a
  L.adauga(AV, 3, 'Culoare și compoziție', [
    ['calde-reci', 'Culori calde și culori reci', [
      ['Care culoare este caldă?', 'roșu', 'albastru|verde|violet', '🔥', 'Culorile calde ne amintesc de soare și foc: roșu, oranj, galben.'],
      ['Care culoare este rece?', 'albastru', 'oranj|roșu|galben', '❄️'],
      ['Ce culori am folosi ca să pictăm un apus de soare?', 'culori calde', 'culori reci|doar gri|doar negru', '🌅'],
      ['Ce culori am folosi ca să pictăm iarna și gheața?', 'culori reci', 'culori calde|doar roșu|doar oranj', '🧊'],
      ['Care sunt nonculorile?', 'alb, negru și gri', 'roșu, galben, albastru|verde, oranj, violet|roz, maro, bej', '⚫'],
      ['Ce se întâmplă cu o culoare dacă îi adăugăm alb?', 'devine mai deschisă', 'devine mai închisă|dispare|devine caldă', '⚪'],
    ]],
    ['compozitie', 'Compoziția: prim-plan și fundal', [
      ['Unde desenăm lucrurile mai apropiate de noi?', 'mai jos și mai mari, în prim-plan', 'foarte sus și mici|doar pe margine|nicăieri', '🖼️'],
      ['Cum par lucrurile aflate departe?', 'mai mici', 'mai mari|la fel de mari|colorate în negru', '🏔️'],
      ['Ce este fundalul unei picturi?', 'partea din spate a imaginii', 'rama|semnătura pictorului|pensula', '🌄'],
      ['Ce este un peisaj?', 'o pictură cu natură (munți, câmpii, ape)', 'portretul unui om|o pictură cu fructe|o sculptură', '🏞️'],
      ['Ce este un portret?', 'imaginea unei persoane', 'imaginea unui munte|o vază cu flori|un desen cu mașini', '🧑‍🎨'],
      ['Ce este o natură statică?', 'o pictură cu obiecte nemișcate, de ex. fructe și vase', 'o pictură cu un râu|un film|un dans', '🍇'],
    ]],
  ]);
  L.adauga(AV, 3, 'Tehnici și materiale', [
    ['tehnici-3', 'Tehnici: tempera, pastel, hașură', [
      ['Ce sunt culorile tempera?', 'culori groase, care acoperă bine', 'creioane de ceară|cerneală de stilou|plastilină', '🎨'],
      ['Ce este hașura?', 'linii apropiate care umplu o suprafață', 'o pată de culoare|o gaură în hârtie|o bucată de lut', '✏️'],
      ['Cu ce desenăm, de obicei, schița unei lucrări?', 'cu creionul', 'cu pensula groasă|cu lipiciul|cu foarfeca', '✏️'],
      ['Ce este pasta (creta) pastel?', 'creioane moi, care se pot estompa cu degetul', 'acuarele lichide|vopsea de perete|lipici colorat', '🖍️'],
      ['Ce este tehnica „pe ud” la acuarelă?', 'pictăm pe hârtia umezită, culorile se întrepătrund', 'pictăm cu degetele|lipim hârtie|modelăm lut', '💧'],
      ['De ce aranjăm materialele înainte de lucru?', 'ca să lucrăm ordonat și în siguranță', 'ca să le stricăm|ca să ne jucăm|nu e nevoie', '🗂️'],
    ]],
    ['textile', 'Lucrul cu materiale textile', [
      ['Cu ce cusem?', 'cu acul și ața', 'cu foarfeca|cu pensula|cu rigla', '🪡'],
      ['Ce folosim ca să nu ne înțepăm degetul când cusem?', 'degetarul', 'lipiciul|creionul|radiera', '🧵'],
      ['Ce este un nasture?', 'un mic obiect care închide haina', 'o unealtă de tăiat|un fel de ață|un tip de vopsea', '🔘'],
      ['Ce este „punctul înainte”?', 'o cusătură simplă, cu împunsături la distanță egală', 'un pas de dans|o notă muzicală|un nod la șiret', '🪡'],
      ['Ce putem face dintr-o șosetă veche?', 'o păpușă-marionetă', 'o farfurie|un creion|un pahar', '🧦'],
      ['Ce facem cu acul după ce terminăm de cusut?', 'îl punem înapoi în suportul lui', 'îl lăsăm pe scaun|îl aruncăm pe jos|îl ținem în gură', '📍'],
    ]],
  ]);

  // =================================================================== ARTE VIZUALE ȘI ABILITĂȚI PRACTICE — clasa a IV-a
  L.adauga(AV, 4, 'Artă și artiști', [
    ['artisti-romani', 'Artiști români', [
      ['Cine a pictat „Car cu boi”?', 'Nicolae Grigorescu', 'Constantin Brâncuși|George Enescu|Ion Creangă', '🐂'],
      ['Cine a sculptat „Coloana fără sfârșit”?', 'Constantin Brâncuși', 'Nicolae Grigorescu|Ion Andreescu|Mihai Eminescu', '🗿'],
      ['În ce oraș se află „Masa tăcerii” și „Poarta sărutului”?', 'Târgu Jiu', 'Cluj-Napoca|Constanța|Iași', '🚪'],
      ['Ce este un sculptor?', 'un artist care face statui', 'un artist care cântă|un om care scrie cărți|un bucătar', '🗿'],
      ['Unde putem vedea tablouri ale marilor pictori?', 'la muzeu', 'la brutărie|la stadion|la gară', '🏛️'],
      ['Ce este un autoportret?', 'portretul pe care pictorul și-l face sieși', 'portretul unui prieten|o pictură cu animale|o hartă', '🪞'],
    ]],
    ['arta-populara', 'Arta populară românească', [
      ['Ce este ia?', 'cămașa tradițională românească, cusută cu motive populare', 'un instrument muzical|un dans|un fel de pâine', '👚'],
      ['Ce sunt ouăle încondeiate?', 'ouă decorate cu modele tradiționale, de Paști', 'ouă fierte simplu|ouă de ciocolată|ouă de jucărie', '🥚'],
      ['Ce este un motiv decorativ popular?', 'un desen care se repetă (romb, spirală, brăduț)', 'un cântec trist|o regulă de joc|o unealtă', '🔷'],
      ['Ce meșteșug popular lucrează lutul?', 'olăritul', 'țesutul|tâmplăria|fierăria', '🏺'],
      ['Cu ce se țes covoarele tradiționale?', 'cu războiul de țesut', 'cu mașina de spălat|cu foarfeca|cu pensula', '🧶'],
      ['Ce se folosește pentru a picta modelele pe ouă, cu ceară?', 'chișița (încondeierul)', 'stiloul|rigla|ciocanul', '🖊️'],
    ]],
  ]);
  L.adauga(AV, 4, 'Proiecte practice', [
    ['simetrie-model', 'Simetrie și modele care se repetă', [
      ['Ce înseamnă că o figură este simetrică?', 'are două jumătăți la fel, ca în oglindă', 'are colțuri rotunde|e colorată doar cu roșu|e foarte mare', '🦋'],
      ['Care este un exemplu de obiect simetric?', 'aripile unui fluture', 'o pată de cerneală întâmplătoare|o piatră spartă|un nor', '🦋'],
      ['Ce este un ornament (chenar) decorativ?', 'un model care se repetă pe margine', 'o singură linie oblică|o pată mare|o gaură', '🔁'],
      ['Ce linie împarte o figură simetrică în două jumătăți egale?', 'axa de simetrie', 'linia orizontului|linia frântă|marginea foii', '📐'],
      ['Ce obținem dacă decupăm o foaie îndoită în două?', 'o formă simetrică', 'două forme diferite|nicio formă|o formă rotundă mereu', '✂️'],
      ['Ce literă mare este simetrică?', 'A', 'F|G|J', '🔠'],
    ]],
    ['machete', 'Machete și obiecte utile', [
      ['Ce este o machetă?', 'un model mic al unui obiect sau loc', 'o hartă desenată|un tablou|o carte', '🏠'],
      ['Ce materiale folosim pentru macheta unei case?', 'carton, lipici, hârtie colorată', 'apă, sare, nisip|ciocolată, lapte|baterii vechi', '📦'],
      ['Cu ce măsurăm dimensiunile când facem o machetă?', 'cu rigla', 'cu termometrul|cu ceasul|cu cântarul', '📏'],
      ['Ce trebuie făcut înainte de a construi un obiect?', 'un plan (o schiță) al lui', 'să-l vopsim|să-l lipim de masă|să-l dăm cuiva', '📝'],
      ['De ce lucrăm în echipă la un proiect mare?', 'ca să împărțim sarcinile și să ne ajutăm', 'ca să se certe toată lumea|ca să lucreze doar unul|ca să terminăm fără plan', '🤝'],
      ['Ce putem face dintr-o sticlă de plastic, în siguranță?', 'un ghiveci pentru o plantă', 'o farfurie de mâncare caldă|o jucărie cu foc|o oglindă', '🪴'],
    ]],
  ]);
})();
