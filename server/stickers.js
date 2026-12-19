'use strict';
// Albumul cu abțibilduri: catalogul și regulile (plicuri, dubluri, pagini complete).
// Fiecare abțibild are pe spate o informație adevărată, legată de lecții.
// Fără noroc: plicurile și lecțiile dau abțibildurile care lipsesc, în ordinea albumului, fără dubluri.
// Ultimul abțibild al fiecărei pagini este „abțibildul paginii” (cu ramă aurie): îl primești când termini pagina.
// (În catalogul de mai jos, coloana a patra spune doar care e abțibildul paginii: 'legendar'; 'rar' nu mai contează.)

const PAGES = [
  {
    id: 'istorie',
    title: 'Eroi și domnitori',
    icon: '🏰',
    color: '#b45309',
    stickers: [
      ['burebista', 'Burebista', '⚔️', 'comun', 'Burebista a unit triburile geto-dacilor într-un stat puternic, acum mai bine de 2000 de ani.'],
      ['decebal', 'Decebal', '🛡️', 'rar', 'Decebal a fost ultimul rege al dacilor. A luptat împotriva romanilor conduși de împăratul Traian.'],
      ['traian', 'Împăratul Traian', '🏛️', 'comun', 'Împăratul roman Traian a cucerit Dacia în anul 106. Columna lui Traian din Roma povestește aceste războaie.'],
      ['mircea', 'Mircea cel Bătrân', '🏰', 'comun', 'Mircea cel Bătrân a domnit în Țara Românească și i-a învins pe turci în bătălia de la Rovine, în 1395.'],
      ['stefan', 'Ștefan cel Mare', '👑', 'legendar', 'Ștefan cel Mare a domnit în Moldova 47 de ani. A apărat țara și a ridicat multe cetăți și mănăstiri.'],
      ['vlad', 'Vlad Țepeș', '🗡️', 'comun', 'Vlad Țepeș, domn al Țării Românești, a luptat împotriva turcilor și era cunoscut pentru pedepsele lui aspre.'],
      ['mihai', 'Mihai Viteazul', '🐎', 'rar', 'Mihai Viteazul a unit pentru prima dată Țara Românească, Transilvania și Moldova, în anul 1600.'],
      ['cuza', 'Alexandru Ioan Cuza', '📜', 'rar', 'Alexandru Ioan Cuza a unit Moldova și Țara Românească în 1859. Acest moment se numește Mica Unire.'],
      ['marea-unire', 'Marea Unire', '🤝', 'comun', 'La 1 decembrie 1918, la Alba Iulia, s-a hotărât unirea Transilvaniei cu România. De aceea 1 Decembrie este Ziua Națională.'],
      ['ecaterina', 'Ecaterina Teodoroiu', '🎖️', 'comun', 'Ecaterina Teodoroiu a luptat ca soldat în Primul Război Mondial și a devenit o eroină a României.'],
    ],
  },
  {
    id: 'animale',
    title: 'Animalele României',
    icon: '🐻',
    color: '#15803d',
    stickers: [
      ['urs', 'Ursul brun', '🐻', 'comun', 'Ursul brun trăiește în pădurile Carpaților. România are una dintre cele mai mari populații de urși din Europa.'],
      ['lup', 'Lupul', '🐺', 'comun', 'Lupii trăiesc și vânează în haită. Ei comunică între ei prin urlete.'],
      ['ras', 'Râsul', '🐈', 'rar', 'Râsul este o pisică sălbatică mare, cu smocuri de păr negru în vârful urechilor.'],
      ['capra-neagra', 'Capra neagră', '🐐', 'rar', 'Capra neagră trăiește pe stâncile înalte ale munților și sare de pe o stâncă pe alta cu mare ușurință.'],
      ['zimbru', 'Zimbrul', '🦬', 'legendar', 'Zimbrul este cel mai mare mamifer sălbatic din Europa. Dispăruse din pădurile României și a fost adus înapoi în rezervații.'],
      ['cerb', 'Cerbul', '🦌', 'comun', 'Cerbul își schimbă coarnele în fiecare an: le pierde la sfârșitul iernii și îi cresc altele noi.'],
      ['vulpe', 'Vulpea', '🦊', 'comun', 'Vulpea are o coadă stufoasă, care o ajută să-și țină echilibrul și să se încălzească iarna.'],
      ['pelican', 'Pelicanul', '🐦', 'comun', 'Pelicanul trăiește în Delta Dunării. Prinde peștii cu punga de piele de sub cioc.'],
      ['arici', 'Ariciul', '🦔', 'comun', 'Ariciul doarme toată iarna. Când se sperie, se strânge ghem și își arată țepii.'],
      ['acvila', 'Acvila de munte', '🦅', 'rar', 'Acvila de munte vede de câteva ori mai bine decât omul și își face cuibul pe stânci înalte.'],
    ],
  },
  {
    id: 'spatiu',
    title: 'Sistemul Solar',
    icon: '🪐',
    color: '#4338ca',
    stickers: [
      ['soare', 'Soarele', '☀️', 'legendar', 'Soarele este o stea. Lumina lui ajunge până la Pământ în aproximativ 8 minute.'],
      ['mercur', 'Mercur', '🌑', 'comun', 'Mercur este cea mai apropiată planetă de Soare și cea mai mică planetă din Sistemul Solar.'],
      ['venus', 'Venus', '🌕', 'rar', 'Venus este cea mai fierbinte planetă. O vedem dimineața sau seara ca pe o stea foarte strălucitoare: Luceafărul.'],
      ['pamant', 'Pământul', '🌍', 'comun', 'Pământul este singura planetă pe care știm că există viață. Face un ocol complet în jurul Soarelui în 365 de zile.'],
      ['luna', 'Luna', '🌙', 'comun', 'Luna este satelitul natural al Pământului. Primii oameni au pășit pe Lună în anul 1969.'],
      ['marte', 'Marte', '🔴', 'comun', 'Marte este numită Planeta Roșie, din cauza prafului ruginiu de pe suprafața ei.'],
      ['jupiter', 'Jupiter', '🟠', 'rar', 'Jupiter este cea mai mare planetă din Sistemul Solar. În el ar încăpea peste 1000 de planete cât Pământul.'],
      ['saturn', 'Saturn', '🪐', 'rar', 'Saturn are cele mai frumoase inele, făcute din bucăți de gheață și de rocă.'],
      ['uranus', 'Uranus', '🔵', 'comun', 'Uranus se rotește culcat pe o parte, ca o minge care se rostogolește pe drumul ei în jurul Soarelui.'],
      ['neptun', 'Neptun', '🔷', 'comun', 'Neptun este cea mai îndepărtată planetă de Soare. Pe Neptun bat cele mai puternice vânturi din Sistemul Solar.'],
    ],
  },
  {
    id: 'cultura',
    title: 'Scriitori și artiști',
    icon: '📚',
    color: '#be185d',
    stickers: [
      ['creanga', 'Ion Creangă', '📖', 'comun', 'Ion Creangă a scris „Amintiri din copilărie”, „Capra cu trei iezi” și „Punguța cu doi bani”.'],
      ['eminescu', 'Mihai Eminescu', '✒️', 'legendar', 'Mihai Eminescu este poetul național al României. A scris poezii precum „Luceafărul” și „Somnoroase păsărele”.'],
      ['caragiale', 'Ion Luca Caragiale', '🎭', 'comun', 'Ion Luca Caragiale a scris comedii și schițe pline de umor, precum „D-l Goe…” și „Vizită…”.'],
      ['alecsandri', 'Vasile Alecsandri', '🌸', 'comun', 'Vasile Alecsandri a scris pasteluri despre natură și anotimpuri, precum „Iarna” și „Sfârșit de toamnă”.'],
      ['cosbuc', 'George Coșbuc', '🌾', 'comun', 'George Coșbuc a scris poezii despre viața satului, precum „Iarna pe uliță”.'],
      ['arghezi', 'Tudor Arghezi', '🐶', 'comun', 'Tudor Arghezi a scris poezii pentru copii, precum „Zdreanță”, despre un cățel năzdrăvan.'],
      ['brancusi', 'Constantin Brâncuși', '🗿', 'rar', 'Constantin Brâncuși a fost un mare sculptor. La Târgu Jiu se află „Coloana fără sfârșit” și „Poarta sărutului”.'],
      ['grigorescu', 'Nicolae Grigorescu', '🎨', 'rar', 'Nicolae Grigorescu a pictat care cu boi, ciobănițe și peisaje de la țară.'],
      ['enescu', 'George Enescu', '🎻', 'rar', 'George Enescu a fost un mare compozitor și violonist. Cele mai cunoscute lucrări ale lui sunt „Rapsodiile române”.'],
      ['porumbescu', 'Ciprian Porumbescu', '🎼', 'comun', 'Ciprian Porumbescu a compus „Balada” pentru vioară și cântecul „Pe-al nostru steag e scris Unire”.'],
    ],
  },
  {
    id: 'locuri',
    title: 'Locuri din România',
    icon: '⛰️',
    color: '#0e7490',
    stickers: [
      ['delta', 'Delta Dunării', '🛶', 'rar', 'În Delta Dunării, fluviul se varsă în Marea Neagră. Aici trăiesc peste 300 de specii de păsări.'],
      ['carpati', 'Munții Carpați', '⛰️', 'comun', 'Munții Carpați trec prin România ca un arc. Cel mai înalt vârf din țară este Moldoveanu (2544 m).'],
      ['peles', 'Castelul Peleș', '🏰', 'rar', 'Castelul Peleș, de lângă Sinaia, a fost construit pentru regele Carol I. A fost unul dintre primele castele din Europa cu lumină electrică.'],
      ['sighisoara', 'Cetatea Sighișoarei', '🕰️', 'comun', 'Sighișoara este una dintre puținele cetăți medievale din Europa în care oamenii locuiesc și astăzi.'],
      ['transfagarasan', 'Transfăgărășanul', '🛣️', 'comun', 'Transfăgărășanul este un drum care urcă peste Munții Făgăraș, cu foarte multe curbe și serpentine.'],
      ['voronet', 'Mănăstirea Voroneț', '⛪', 'rar', 'Mănăstirea Voroneț este celebră pentru picturile de pe zidurile exterioare, în culoarea numită „albastru de Voroneț”.'],
      ['marea-neagra', 'Marea Neagră', '🌊', 'comun', 'Marea Neagră se află în estul României. Pe litoral sunt plaje și stațiuni, precum Mamaia.'],
      ['scarisoara', 'Peștera Scărișoara', '🧊', 'comun', 'În Peștera Scărișoara, din Munții Apuseni, se află un ghețar subteran vechi de mii de ani.'],
      ['sfinx', 'Sfinxul din Bucegi', '🪨', 'comun', 'Sfinxul din Munții Bucegi este o stâncă modelată de vânt și ploaie, care seamănă cu un chip de om.'],
      ['cazane', 'Cazanele Dunării', '🏞️', 'legendar', 'La Cazanele Dunării, fluviul trece printr-un loc îngust între munți. Pe o stâncă este sculptat chipul lui Decebal.'],
    ],
  },
  {
    id: 'mari-romani',
    title: 'Inventatori și sportivi',
    icon: '🚀',
    color: '#c2410c',
    stickers: [
      ['coanda', 'Henri Coandă', '✈️', 'rar', 'Henri Coandă a construit în 1910 un avion fără elice și a descoperit „efectul Coandă”, folosit și astăzi în aviație.'],
      ['vuia', 'Traian Vuia', '🛩️', 'comun', 'Traian Vuia a zburat în 1906, la Paris, cu un aparat care s-a ridicat de la sol pe roțile lui.'],
      ['vlaicu', 'Aurel Vlaicu', '🛫', 'comun', 'Aurel Vlaicu și-a construit singur avioanele și a zburat cu ele în fața a mii de oameni.'],
      ['oberth', 'Hermann Oberth', '🚀', 'rar', 'Hermann Oberth, născut în Transilvania, este unul dintre părinții rachetelor și ai zborurilor în spațiu.'],
      ['paulescu', 'Nicolae Paulescu', '🔬', 'comun', 'Nicolae Paulescu a cercetat substanța din corp care scade zahărul din sânge, cunoscută astăzi ca insulină.'],
      ['babes', 'Victor Babeș', '🦠', 'comun', 'Victor Babeș a fost un mare medic care a studiat microbii și bolile pe care le produc.'],
      ['nadia', 'Nadia Comăneci', '🤸', 'legendar', 'Nadia Comăneci a primit prima notă de 10 din istoria gimnasticii, la Jocurile Olimpice din 1976.'],
      ['hagi', 'Gheorghe Hagi', '⚽', 'comun', 'Gheorghe Hagi, supranumit „Regele”, este unul dintre cei mai buni fotbaliști români din toate timpurile.'],
      ['patzaichin', 'Ivan Patzaichin', '🛶', 'comun', 'Ivan Patzaichin a câștigat patru medalii de aur la Jocurile Olimpice, la canoe.'],
      ['balas', 'Iolanda Balaș', '🏅', 'rar', 'Iolanda Balaș a fost campioană olimpică la săritura în înălțime și a bătut recordul mondial de 14 ori.'],
    ],
  },
  {
    id: 'iarna',
    title: 'Iarna și sărbătorile',
    icon: '⛄',
    color: '#2563eb',
    stickers: [
      ['fulg', 'Fulgul de zăpadă', '❄️', 'comun', 'Fiecare fulg de zăpadă are 6 brațe, dar nu există doi fulgi exact la fel.'],
      ['om-zapada', 'Omul de zăpadă', '⛄', 'comun', 'Zăpada umedă, aproape de 0 grade, se lipește cel mai bine. De aceea omul de zăpadă se face ușor când se înmoaie vremea.'],
      ['brad', 'Bradul de Crăciun', '🎄', 'comun', 'Bradul rămâne verde și iarna, pentru că frunzele lui, acele, au un strat de ceară care le apără de ger.'],
      ['colinde', 'Colindele', '🔔', 'comun', 'Colindatul este un obicei românesc atât de vechi și de frumos încât UNESCO l-a trecut pe lista patrimoniului cultural al lumii.'],
      ['sorcova', 'Sorcova', '🌸', 'comun', 'Pe 1 ianuarie, copiii merg cu sorcova și le urează oamenilor să fie sănătoși și să trăiască mult: „La anul și la mulți ani!”.'],
      ['urs-iarna', 'Ursul în bârlog', '🐻', 'comun', 'Iarna, ursul doarme în bârlog și nu mănâncă luni de zile: trăiește din grăsimea strânsă toamna.'],
      ['plugusor', 'Plugușorul', '🐂', 'rar', 'În ajunul Anului Nou, copiii merg cu Plugușorul, cu clopoței și pocnituri de bici, și urează un an bogat.'],
      ['capra', 'Capra și Ursul', '🐐', 'rar', 'Jocurile cu măști de Capră și de Urs, de la sfârșitul anului, alungă după credința veche anul rău și aduc unul bun.'],
      ['ghetute', 'Moș Nicolae', '👢', 'rar', 'În noaptea de 5 spre 6 decembrie, copiii își lustruiesc ghetuțele, iar Moș Nicolae le lasă în ele dulciuri sau o nuieluță.'],
      ['steaua', 'Steaua', '⭐', 'legendar', 'Copiii care umblă cu Steaua poartă o stea mare de hârtie, cu lumină înăuntru, și cântă „Steaua sus răsare”.'],
    ],
  },
].map((p, pi) => ({
  ...p,
  // abțibildul paginii trece la sfârșit: e ultimul primit, când pagina se completează
  stickers: [...p.stickers.filter((x) => x[3] !== 'legendar'), ...p.stickers.filter((x) => x[3] === 'legendar')]
    .map(([id, name, icon, rarity, fact], i) => ({ id, page: p.id, no: pi * 10 + i + 1, name, icon, rarity: rarity === 'legendar' ? 'pagina' : 'comun', fact })),
}));

const ALL = PAGES.flatMap((p) => p.stickers);
const BY_ID = new Map(ALL.map((s) => [s.id, s]));
const PACK_PRICE = 20; // bănuți pentru un plic
const PACK_SIZE = 4; // abțibilduri într-un plic
const SWAP_COST = 3; // dubluri date pentru un abțibild lipsă
const PAGE_XP = 100; // XP o singură dată, pentru fiecare pagină completă
/**
 * Paginile legate de fiecare materie: la prima trecere a unei lecții, copilul primește abțibildul următor
 * din prima pagină încă necompletată a materiei (istorie → „Eroi și domnitori”, științe → animale, apoi
 * Sistemul Solar etc.). O materie fără pagină a ei (ex. engleză) dă abțibildul următor din album.
 */
const PAGINI_MATERIE = {
  istorie: ['istorie'],
  civica: ['istorie', 'locuri'],
  stiinte: ['animale', 'spatiu'],
  ecologie: ['animale', 'locuri'],
  geografie: ['locuri', 'spatiu'],
  romana: ['cultura'],
  arte: ['cultura'],
  muzica: ['cultura'],
  matematica: ['mari-romani', 'spatiu'],
  logica: ['mari-romani'],
  sah: ['mari-romani'],
  financiara: ['mari-romani'],
  sport: ['mari-romani'],
  traditii: ['iarna'],
};

const areId = (owned, id) => (owned instanceof Map || owned instanceof Set ? owned.has(id) : false);

/** Abțibildurile care lipsesc, în ordinea albumului (pagină cu pagină), cel mult n; întâi paginile date. */
function lipsa(owned = new Set(), n = Infinity, pagini = []) {
  const ordine = [...pagini.map((id) => PAGES.find((p) => p.id === id)).filter(Boolean), ...PAGES];
  const out = [];
  const vazute = new Set();
  for (const p of ordine)
    for (const st of p.stickers) {
      if (out.length >= n) return out;
      if (vazute.has(st.id) || areId(owned, st.id)) continue;
      vazute.add(st.id);
      out.push(st);
    }
  return out;
}

/** Plicul: următoarele PACK_SIZE abțibilduri lipsă, în ordine, fără dubluri (gol dacă albumul e complet). */
const drawPack = (owned) => lipsa(owned, PACK_SIZE);

/** Abțibildul pentru o lecție trecută prima dată, după materia ei (sau null dacă albumul e complet). */
const pentruLectie = (owned, materie) => lipsa(owned, 1, PAGINI_MATERIE[materie] || [])[0] || null;

module.exports = { PAGES, ALL, BY_ID, PACK_PRICE, PACK_SIZE, SWAP_COST, PAGE_XP, PAGINI_MATERIE, lipsa, drawPack, pentruLectie };
