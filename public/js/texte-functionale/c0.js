// Texte funcționale – clasa pregătitoare (CP)
// Texte foarte scurte, cu pictograme; învățătorul citește întrebările cu voce tare.
// intrebari: [întrebare, răspuns corect, [3 variante greșite], nivel L/I/C]
export default [
  {
    id: 'c0tf01', tip: 'semne', titlu: 'Semne la școală', icon: '🏫', forma: 'afis',
    blocuri: [
      ['h', 'LA ȘCOALĂ'],
      ['kv', [['🚻', 'TOALETĂ'], ['📚', 'BIBLIOTECĂ'], ['🍎', 'CANTINĂ'], ['🚪', 'IEȘIRE']]],
    ],
    intrebari: [
      ['Ce scrie lângă 📚?', 'BIBLIOTECĂ', ['CANTINĂ', 'IEȘIRE', 'TOALETĂ'], 'L'],
      ['Ce semn arată ieșirea?', '🚪', ['🍎', '📚', '🚻'], 'L'],
      ['Unde mănânci la școală?', 'la cantină', ['la ieșire', 'la toaletă', 'la bibliotecă'], 'I'],
      ['Unde citești o carte?', 'la bibliotecă', ['la cantină', 'la toaletă', 'la secretariat'], 'I'],
      ['La ce folosesc desenele?', 'te ajută să găsești locul', ['fac foaia mai frumoasă', 'arată ce se mănâncă azi la prânz', 'spun cât e ora'], 'C'],
    ],
  },
  {
    id: 'c0tf02', tip: 'invitatie', titlu: 'Invitație la ziua Anei', icon: '🎂', forma: 'card',
    blocuri: [
      ['icon', '🎈 🎂 🎈'],
      ['h', 'TE INVIT LA ZIUA MEA!'],
      ['kv', [['📅', 'SÂMBĂTĂ'], ['⏰', 'ORA 12'], ['🏠', 'LA MINE ACASĂ']]],
      ['semn', 'ANA, 7 ANI'],
    ],
    intrebari: [
      ['Cine te invită?', 'Ana', ['Ioana', 'Maria', 'Elena'], 'L'],
      ['În ce zi este petrecerea?', 'sâmbătă', ['duminică', 'vineri', 'luni'], 'L'],
      ['La ce oră începe?', 'la ora 12', ['la ora 10', 'la ora 2', 'la ora 5'], 'L'],
      ['Ce sărbătorește Ana?', 'ziua ei de naștere', ['ziua școlii', 'Anul Nou', 'ziua mamei'], 'I'],
      ['Ce lipsește de pe invitație?', 'adresa Anei', ['ziua petrecerii', 'ora petrecerii', 'numele Anei'], 'C'],
    ],
  },
  {
    id: 'c0tf03', tip: 'eticheta', titlu: 'Eticheta laptelui', icon: '🥛', forma: 'eticheta',
    blocuri: [
      ['h', 'LAPTE'],
      ['icon', '🐄 🥛'],
      ['kv', [['CANTITATE', '1 LITRU'], ['PREȚ', '8 LEI']]],
      ['nota', '❄️ ȚINE LA RECE'],
    ],
    intrebari: [
      ['Ce produs este?', 'lapte', ['apă', 'suc', 'iaurt'], 'L'],
      ['Cât costă?', '8 lei', ['3 lei', '5 lei', '10 lei'], 'L'],
      ['Unde ții laptele?', 'în frigider', ['pe masă', 'în dulap', 'la soare'], 'I'],
      ['De la ce animal vine laptele?', 'de la vacă', ['de la oaie', 'de la capră', 'de la găină'], 'I'],
      ['De ce e bună eticheta?', 'afli ce cumperi', ['e frumos colorată', 'e mică și lipită', 'are multe litere'], 'C'],
    ],
  },
  {
    id: 'c0tf04', tip: 'meniu', titlu: 'Chioșcul școlii', icon: '🥐', forma: 'foaie',
    blocuri: [
      ['h', 'CHIOȘC'],
      ['kv', [['🥐 CORN', '2 LEI'], ['🍎 MĂR', '1 LEU'], ['🥛 LAPTE', '3 LEI'], ['💧 APĂ', '2 LEI']]],
    ],
    intrebari: [
      ['Cât costă un măr?', '1 leu', ['2 lei', '3 lei', '4 lei'], 'L'],
      ['Ce costă 3 lei?', 'laptele', ['cornul', 'mărul', 'apa'], 'L'],
      ['Ce e cel mai ieftin?', 'mărul', ['cornul', 'laptele', 'apa'], 'I'],
      ['Cât plătești pe un corn și un măr?', '3 lei', ['2 lei', '4 lei', '5 lei'], 'I'],
      ['Ce afli din această listă?', 'cât costă fiecare', ['cine a gătit', 'la ce oră se închide', 'unde e școala'], 'C'],
    ],
  },
  {
    id: 'c0tf05', tip: 'orar', titlu: 'Orarul de luni', icon: '🗓️', forma: 'tabel',
    blocuri: [
      ['h', 'LUNI'],
      ['tab', [['ORA', 'CE FACEM'], ['8', '🔤 CITIM'], ['9', '🔢 NUMĂRĂM'], ['10', '🎨 DESENĂM'], ['11', '⚽ SPORT']]],
    ],
    intrebari: [
      ['Ce facem la ora 8?', 'citim', ['desenăm', 'numărăm', 'sport'], 'L'],
      ['La ce oră desenăm?', 'la ora 10', ['la ora 8', 'la ora 9', 'la ora 11'], 'L'],
      ['Ce facem ultima dată?', 'sport', ['citim', 'desenăm', 'numărăm'], 'I'],
      ['De ce ai nevoie la ora 10?', 'creioane colorate', ['minge', 'pantofi sport', 'abac'], 'I'],
      ['La ce ne ajută orarul?', 'știm ce urmează', ['ne trezim devreme', 'avem pauză lungă', 'primim note bune'], 'C'],
    ],
  },
  {
    id: 'c0tf06', tip: 'bilet-calatorie', titlu: 'Bilet de autobuz', icon: '🚌', forma: 'bilet',
    blocuri: [
      ['h', 'BILET'],
      ['icon', '🚌'],
      ['kv', [['LINIA', '5'], ['PREȚ', '3 LEI']]],
      ['mic', 'O SINGURĂ CĂLĂTORIE'],
    ],
    intrebari: [
      ['Pentru ce este biletul?', 'autobuz', ['tren', 'avion', 'vapor'], 'L'],
      ['Ce linie scrie pe bilet?', 'linia 5', ['linia 3', 'linia 7', 'linia 9'], 'L'],
      ['Cât costă două bilete?', '6 lei', ['3 lei', '5 lei', '8 lei'], 'I'],
      ['De câte ori poți călători cu el?', 'o dată', ['de două ori', 'toată ziua', 'de zece ori'], 'I'],
      ['De ce păstrezi biletul în autobuz?', 'ca să-l arăți la control', ['ca să-l desenezi', 'ca să-l arunci pe jos', 'ca să-l pui la colecție acasă'], 'C'],
    ],
  },
  {
    id: 'c0tf07', tip: 'afis', titlu: 'Teatru de păpuși', icon: '🎭', forma: 'afis',
    blocuri: [
      ['h', 'TEATRU DE PĂPUȘI'],
      ['icon', '🎭 🧸 🐻'],
      ['p', 'URSULEȚUL MIC'],
      ['kv', [['📅', 'DUMINICĂ'], ['⏰', 'ORA 11'], ['🎟️', '5 LEI']]],
    ],
    intrebari: [
      ['Ce spectacol este?', 'teatru de păpuși', ['circ', 'concert', 'film'], 'L'],
      ['Când este spectacolul?', 'duminică', ['luni', 'sâmbătă', 'vineri'], 'L'],
      ['Cât costă un bilet?', '5 lei', ['2 lei', '10 lei', '7 lei'], 'L'],
      ['Cine joacă în spectacol?', 'păpușile', ['clovnii', 'câinii', 'sportivii'], 'I'],
      ['Pentru cine este spectacolul?', 'pentru copii', ['pentru bunici', 'pentru șoferi', 'pentru medici'], 'I'],
      ['De ce e lipit afișul?', 'ca să afle lumea', ['ca să acopere zidul', 'ca să fie desenat', 'ca să se vândă'], 'C'],
    ],
  },
  {
    id: 'c0tf08', tip: 'regulament', titlu: 'La piscină', icon: '🏊', forma: 'afis',
    blocuri: [
      ['h', 'LA PISCINĂ'],
      ['kv', [['🚿', 'DUȘ ÎNAINTE'], ['🧢', 'CASCĂ DE ÎNOT'], ['🏃 ⛔', 'NU ALERGA'], ['👩‍🏫', 'ÎNOȚI CU ANTRENORUL']]],
    ],
    intrebari: [
      ['Ce faci înainte să intri în apă?', 'faci duș', ['mănânci', 'dormi', 'alergi'], 'L'],
      ['Ce pui pe cap?', 'cască de înot', ['pălărie de soare', 'căciulă de iarnă', 'coroană'], 'L'],
      ['Cu cine înoți?', 'cu antrenorul', ['singur', 'cu bunicul', 'cu vânzătorul'], 'L'],
      ['De ce nu ai voie să alergi?', 'poți să aluneci', ['obosești repede', 'te vede antrenorul', 'e prea zgomot'], 'I'],
      ['De ce sunt reguli la piscină?', 'ca să fim în siguranță', ['ca să fie apa rece', 'ca să plătim mai mult', 'ca să nu venim des la piscină'], 'C'],
    ],
  },
];
