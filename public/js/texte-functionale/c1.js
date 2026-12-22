// Texte funcționale – clasa I
// intrebari: [întrebare, răspuns corect, [3 variante greșite], nivel L/I/C]
export default [
  {
    id: 'c1tf01', tip: 'bilet', titlu: 'Bilet de la mama', icon: '📝', forma: 'bilet',
    blocuri: [
      ['p', 'Dragă Matei,'],
      ['p', 'Am plecat la piață. Mă întorc la ora 11. Laptele e în frigider. Udă florile de pe balcon, te rog!'],
      ['semn', 'Mama'],
    ],
    intrebari: [
      ['Unde a plecat mama?', 'la piață', ['la serviciu', 'la școală', 'la bunica'], 'L'],
      ['La ce oră se întoarce mama?', 'la ora 11', ['la ora 10', 'la ora 12', 'la ora 1'], 'L'],
      ['Ce trebuie să facă Matei?', 'să ude florile', ['să spele vasele', 'să facă cumpărături', 'să meargă la piață'], 'L'],
      ['Unde este Matei cât lipsește mama?', 'acasă', ['la piață', 'la școală', 'la bunica'], 'I'],
      ['Ce cuvinte arată că mama cere frumos?', 'te rog', ['dragă', 'udă', 'am plecat'], 'I'],
      ['De ce a lăsat mama un bilet?', 'ca Matei să știe unde e', ['ca să-l certe pe Matei', 'ca să exerseze scrisul', 'ca să-l ia la piață'], 'C'],
    ],
  },
  {
    id: 'c1tf02', tip: 'afis', titlu: 'Târgul de toamnă', icon: '🍂', forma: 'afis',
    blocuri: [
      ['h', 'Târgul de toamnă'],
      ['p', 'Elevii clasei I vând dulciuri făcute acasă.'],
      ['kv', [['Când', 'vineri, 10 octombrie'], ['Ora', '12:00'], ['Unde', 'în curtea școlii']]],
      ['p', 'Cu banii strânși cumpărăm cărți noi pentru bibliotecă.'],
    ],
    intrebari: [
      ['Ce vând elevii?', 'dulciuri', ['jucării', 'flori', 'cărți'], 'L'],
      ['Unde are loc târgul?', 'în curtea școlii', ['în parc', 'la bibliotecă', 'în sala de sport'], 'L'],
      ['În ce lună este târgul?', 'octombrie', ['septembrie', 'noiembrie', 'decembrie'], 'L'],
      ['Ce va primi biblioteca?', 'cărți noi', ['dulciuri', 'bani de buzunar', 'mese noi'], 'I'],
      ['De ce se numește târg de toamnă?', 'e în octombrie', ['se vând frunze', 'e frig afară', 'e vacanță'], 'I'],
      ['De ce e bine să cumperi de la târg?', 'ajuți biblioteca', ['primești cărți gratis', 'mănânci fără să plătești', 'pleci mai devreme'], 'C'],
    ],
  },
  {
    id: 'c1tf03', tip: 'invitatie', titlu: 'Serbarea de iarnă', icon: '❄️', forma: 'card',
    blocuri: [
      ['h', 'Invitație'],
      ['p', 'Dragi părinți, vă invităm la serbarea de iarnă a clasei I B!'],
      ['kv', [['Data', '18 decembrie'], ['Ora', '16:00'], ['Locul', 'sala de festivități']]],
      ['p', 'Vom cânta cântece de iarnă și vom spune poezii.'],
      ['semn', 'Elevii și doamna învățătoare'],
    ],
    intrebari: [
      ['Cui îi este adresată invitația?', 'părinților', ['bunicilor', 'profesorilor', 'vecinilor'], 'L'],
      ['Ce dată este serbarea?', '18 decembrie', ['8 decembrie', '18 noiembrie', '28 decembrie'], 'L'],
      ['Ce vor face copiii?', 'vor cânta și vor recita', ['vor dansa și vor desena', 'vor juca fotbal', 'vor găti prăjituri'], 'L'],
      ['În ce anotimp este serbarea?', 'iarna', ['vara', 'toamna', 'primăvara'], 'I'],
      ['Cine a scris invitația?', 'elevii și învățătoarea', ['părinții', 'directorul școlii', 'bunicii elevilor'], 'I'],
      ['Ce ar mai fi util pe invitație?', 'cât durează serbarea', ['numele părinților', 'ce culoare are sala', 'vremea de afară'], 'C'],
    ],
  },
  {
    id: 'c1tf04', tip: 'reteta', titlu: 'Salată de fructe', icon: '🍓', forma: 'foaie',
    blocuri: [
      ['h', 'Salată de fructe'],
      ['mic', 'Pentru 2 copii · 10 minute'],
      ['h2', 'Ai nevoie de:'],
      ['li', ['1 măr', '1 banană', '5 căpșuni', '2 linguri de iaurt']],
      ['h2', 'Cum faci:'],
      ['ol', ['Spală fructele.', 'Taie-le bucăți mici.', 'Pune iaurtul deasupra.']],
      ['nota', 'Folosești cuțitul doar cu un adult lângă tine!'],
    ],
    intrebari: [
      ['Câte căpșuni îți trebuie?', '5', ['2', '3', '10'], 'L'],
      ['Ce faci prima dată?', 'speli fructele', ['tai fructele', 'pui iaurtul', 'mănânci salata'], 'L'],
      ['Pentru câți copii ajunge salata?', 'pentru 2', ['pentru 1', 'pentru 4', 'pentru 5'], 'L'],
      ['Câte feluri de fructe folosești?', '3', ['2', '4', '5'], 'I'],
      ['De ce ai nevoie de un adult?', 'cuțitul taie tare', ['iaurtul e rece', 'fructele sunt grele', 'banana e moale'], 'I'],
      ['De ce sunt pașii numerotați?', 'să știi ordinea', ['să fie mai frumos', 'să ai ce număra', 'să fie mai mulți'], 'C'],
    ],
  },
  {
    id: 'c1tf05', tip: 'orar', titlu: 'Orarul clasei I A', icon: '📅', forma: 'tabel',
    blocuri: [
      ['h', 'Orarul clasei I A'],
      ['tab', [
        ['Ora', 'Luni', 'Marți', 'Miercuri'],
        ['8:00', 'Română', 'Matematică', 'Română'],
        ['9:00', 'Matematică', 'Română', 'Muzică'],
        ['10:00', 'Desen', 'Sport', 'Engleză'],
      ]],
      ['nota', 'Marți aduceți echipamentul de sport!'],
    ],
    intrebari: [
      ['Ce oră are clasa luni la 10:00?', 'Desen', ['Sport', 'Muzică', 'Română'], 'L'],
      ['În ce zi au elevii Muzică?', 'miercuri', ['luni', 'marți', 'joi'], 'L'],
      ['Când au elevii Sport?', 'marți la 10:00', ['luni la 9:00', 'miercuri la 8:00', 'marți la 8:00'], 'L'],
      ['Ce materie au în toate cele trei zile?', 'Română', ['Desen', 'Muzică', 'Sport'], 'I'],
      ['De ce trebuie echipamentul marți?', 'au oră de sport', ['au oră de desen', 'e zi de serbare', 'merg în excursie'], 'I'],
      ['Cui îi folosește orarul?', 'elevilor și părinților', ['doar directorului', 'doar bucătarului', 'șoferului de autobuz'], 'C'],
    ],
  },
  {
    id: 'c1tf06', tip: 'eticheta', titlu: 'Semințe de floarea-soarelui', icon: '🌻', forma: 'eticheta',
    blocuri: [
      ['h', 'Floarea-soarelui'],
      ['mic', 'Semințe pentru grădină · 20 de bucăți'],
      ['kv', [['Semeni', 'în aprilie'], ['Adâncime', '2 cm'], ['Uzi', 'o dată la 2 zile'], ['Înflorește', 'în iulie']]],
      ['nota', '☀️ Îi place soarele!'],
    ],
    intrebari: [
      ['Câte semințe sunt în plic?', '20', ['10', '12', '30'], 'L'],
      ['Când semeni semințele?', 'în aprilie', ['în iulie', 'în martie', 'în mai'], 'L'],
      ['Cât de des uzi?', 'o dată la 2 zile', ['în fiecare zi', 'o dată pe săptămână', 'de 2 ori pe zi'], 'L'],
      ['Unde o plantezi?', 'într-un loc însorit', ['la umbră', 'în pivniță', 'sub un pom mare'], 'I'],
      ['Câte luni trec de la semănat la flori?', '3 luni', ['2 luni', '4 luni', '5 luni'], 'I'],
      ['De ce e utilă eticheta?', 'spune cum îngrijești planta', ['arată cât costă plicul', 'spune cine a cules semințele', 'are o floare desenată'], 'C'],
    ],
  },
  {
    id: 'c1tf07', tip: 'carte-postala', titlu: 'Salutări de la mare', icon: '🏖️', forma: 'card',
    blocuri: [
      ['h', 'Salutări de la Constanța!'],
      ['p', 'Dragă bunico, aici e foarte cald. Am făcut castele din nisip și am văzut un vapor mare. Mâine mergem la acvariu. Te iubesc!'],
      ['semn', 'Ilinca'],
      ['kv', [['Către', 'Elena Popescu'], ['Adresa', 'Str. Teilor nr. 4, Sibiu']]],
    ],
    intrebari: [
      ['Cui îi scrie Ilinca?', 'bunicii', ['mamei', 'învățătoarei', 'prietenei'], 'L'],
      ['Ce a construit Ilinca?', 'castele din nisip', ['o casă din lemn', 'un vapor de hârtie', 'un zmeu colorat'], 'L'],
      ['Unde merge Ilinca mâine?', 'la acvariu', ['la plajă', 'în port', 'la bunica'], 'L'],
      ['Unde este Ilinca în vacanță?', 'la mare', ['la munte', 'la bunica', 'la școală'], 'I'],
      ['În ce oraș locuiește bunica?', 'Sibiu', ['Constanța', 'Brașov', 'Cluj'], 'I'],
      ['De ce a trimis Ilinca o carte poștală?', 'ca să-i dea vești bunicii', ['ca să-și exerseze desenul', 'ca să ceară bani', 'ca s-o invite la școală'], 'C'],
    ],
  },
  {
    id: 'c1tf08', tip: 'anunt', titlu: 'Biblioteca este închisă', icon: '📚', forma: 'foaie',
    blocuri: [
      ['h', 'Anunț'],
      ['p', 'Biblioteca școlii este închisă luni, 3 martie, și marți, 4 martie.'],
      ['p', 'Cărțile se pot returna miercuri, de la ora 9:00.'],
      ['semn', 'Doamna bibliotecară'],
    ],
    intrebari: [
      ['Din ce zi poți returna cărțile?', 'miercuri', ['luni', 'marți', 'joi'], 'L'],
      ['De la ce oră?', 'de la ora 9:00', ['de la ora 8:00', 'de la ora 10:00', 'de la ora 12:00'], 'L'],
      ['Cine a scris anunțul?', 'bibliotecara', ['directorul', 'învățătoarea', 'un elev'], 'L'],
      ['Câte zile e închisă biblioteca?', '2 zile', ['o zi', '3 zile', '5 zile'], 'I'],
      ['Poți lua o carte marți?', 'nu, e închis', ['da, dimineața', 'da, după-amiaza', 'da, cu un adult'], 'I'],
      ['Ce nu spune anunțul?', 'de ce e închisă', ['ziua închiderii', 'ora deschiderii', 'cine l-a scris'], 'C'],
    ],
  },
  {
    id: 'c1tf09', tip: 'meniu', titlu: 'Meniul cantinei', icon: '🍲', forma: 'tabel',
    blocuri: [
      ['h', 'Meniul săptămânii'],
      ['tab', [
        ['Ziua', 'Ciorbă', 'Fel 2', 'Desert'],
        ['Luni', 'de legume', 'orez cu pui', 'măr'],
        ['Marți', 'de perișoare', 'piure cu chiftele', 'iaurt'],
        ['Miercuri', 'de fasole', 'paste cu brânză', 'pară'],
      ]],
    ],
    intrebari: [
      ['Ce desert este luni?', 'măr', ['pară', 'iaurt', 'prăjitură'], 'L'],
      ['În ce zi sunt paste cu brânză?', 'miercuri', ['luni', 'marți', 'joi'], 'L'],
      ['Ce ciorbă e marți?', 'de perișoare', ['de legume', 'de fasole', 'de pui cu tăiței'], 'L'],
      ['În ce zile primești fruct la desert?', 'luni și miercuri', ['doar marți', 'marți și miercuri', 'luni și marți'], 'I'],
      ['Ce zi alegi dacă nu mănânci carne?', 'miercuri', ['luni', 'marți', 'nicio zi'], 'I'],
      ['Este meniul complet pentru o săptămână?', 'nu, lipsesc joi și vineri', ['da, are toate zilele', 'da, are trei feluri', 'nu, lipsește luni'], 'C'],
    ],
  },
  {
    id: 'c1tf10', tip: 'semne', titlu: 'Semne pe stradă', icon: '🚦', forma: 'afis',
    blocuri: [
      ['h', 'Semne pe stradă'],
      ['kv', [['🚸', 'Atenție, copii!'], ['🚶', 'Trecere de pietoni'], ['🚲', 'Pistă de biciclete'], ['⛔', 'Accesul interzis']]],
      ['nota', 'Traversează doar pe trecere, când omulețul e verde!'],
    ],
    intrebari: [
      ['Ce înseamnă 🚲?', 'pistă de biciclete', ['trecere de pietoni', 'atenție, copii', 'acces interzis'], 'L'],
      ['Ce semn arată trecerea de pietoni?', '🚶', ['🚲', '⛔', '🚸'], 'L'],
      ['Unde traversezi strada?', 'pe trecere', ['oriunde', 'printre mașini', 'pe pista de biciclete'], 'L'],
      ['Unde vezi des semnul 🚸?', 'lângă școli', ['pe munte', 'în bucătărie', 'la piscină'], 'I'],
      ['Ce faci când omulețul e roșu?', 'aștepți', ['traversezi', 'alergi', 'te joci'], 'I'],
      ['De ce sunt desene pe semne?', 'se înțeleg repede', ['sunt mai ieftine', 'arată mai vesel', 'le fac copiii'], 'C'],
    ],
  },
];
