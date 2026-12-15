/*
 * Mai multe exerciții la explorarea mediului, științe, istorie, geografie și educație civică.
 * Din grupe și perechi scurte ies mai multe feluri de întrebări. Exerciții originale.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const S = L.sablon;
  const { pick, shuffle } = L.util;
  const x = (id, ...a) => L.extinde(id, ...a);
  const da = (lista) => S.adevarat(lista.split(';').map((r) => [r.replace(/\s*[+-]$/, '').trim(), r.trim().endsWith('+')]).filter((r) => r[0]));

  // ============================================================ EXPLORAREA MEDIULUI (I–II)
  x('1-explorare-corpul-1', ...S.grupe({
    'văzul (ochii)': 'culorile curcubeului;literele din carte;stelele de pe cer;culoarea semaforului;zâmbetul mamei',
    'auzul (urechile)': 'cântecul păsărilor;soneria de la ușă;tunetul;vocea învățătoarei;sunetul tobei',
    'mirosul (nasul)': 'parfumul florilor;mirosul de pâine caldă;fumul de la foc;mirosul de cozonac',
    'gustul (limba)': 'gustul dulce al mierii;gustul acru al lămâii;gustul sărat al covrigilor;gustul amar al unei pastile',
    'pipăitul (pielea)': 'blana moale a pisicii;apa rece din râu;ghimpele trandafirului;nisipul fierbinte;coaja aspră a copacului',
  }, { din: (v) => `Ce simț folosim pentru: ${v}?`, care: (g) => `Ce simțim cu ${g.replace(/.*\((.*)\)/, '$1')}?`, intrebareIntrus: 'Care nu se simte cu același simț ca celelalte?' }));
  x('1-explorare-corpul-1', ...S.perechi('dinții=mestecăm mâncarea;picioarele=mergem și alergăm;mâinile=apucăm lucruri și scriem;ochii=vedem;urechile=auzim;nasul=mirosim;limba=simțim gustul;pielea=simțim cald, rece, moale, aspru', (a) => `La ce ne folosesc ${a}?`, (b) => `Cu ce ${b}?`));
  x('1-explorare-corpul-1', [
    ['Câți ochi avem?', '2', '1|3|4', '👀'], ['Câte urechi avem?', '2', '1|3|4', '👂'], ['Câte degete avem la ambele mâini?', '10', '5|8|12', '🙌'], ['Câte picioare are omul?', '2', '4|1|3', '🦵'],
    ['Ce parte a corpului este între cap și umeri?', 'gâtul', 'genunchiul|cotul|glezna'], ['Unde se află genunchiul?', 'la picior', 'la mână|la cap|la spate', '🦵'], ['Unde se află cotul?', 'la mână (braț)', 'la picior|la cap|la gât', '💪'],
  ]);
  x('1-explorare-igiena', ...S.grupe({
    'obicei sănătos': 'ne spălăm pe mâini înainte de masă;ne spălăm pe dinți dimineața și seara;dormim destul;mâncăm fructe și legume;bem apă;facem mișcare afară;ne schimbăm hainele murdare;facem baie;tușim în cot;aerisim camera;ne tăiem unghiile;stăm drept la birou',
    'obicei nesănătos': 'mâncăm multe dulciuri;stăm toată ziua la telefon;nu ne spălăm pe mâini;bem mult suc acidulat;ne culcăm foarte târziu;mâncăm fructe nespălate;sărim peste micul dejun;ne roadem unghiile;împrumutăm periuța de dinți;mâncăm în fugă',
  }, { din: (v) => `„${v}” este un…`, care: (g) => `Care este un ${g}?` }));
  x('1-explorare-igiena', ...S.grupe({
    'de mâncat des': 'merele;morcovii;iaurtul;pâinea integrală;peștele;ouăle;fasolea;roșiile;brânza;nucile',
    'de mâncat rar': 'bomboanele;chipsurile;prăjiturile;sucul acidulat;cartofii prăjiți;guma de mestecat;ciocolata;covrigii foarte sărați',
  }, { din: (v) => `Cât de des e bine să mâncăm ${v}?`, care: (g) => `Ce alimente sunt bune ${g}?`, intrus: false }));
  x('1-explorare-anotimpurile', ...S.grupe({
    'iarna': 'ninge;ne dăm cu sania;facem om de zăpadă;sărbătorim Crăciunul;apa din lac îngheață;purtăm căciulă și mănuși',
    'primăvara': 'înfloresc ghioceii;se întorc berzele;primim mărțișoare;înverzesc copacii;ies mieii la păscut;sărbătorim Paștele (de obicei)',
    'vara': 'e foarte cald;mergem la mare;se coc cireșele;avem vacanța mare;culegem grâul;purtăm pălărie de soare',
    'toamna': 'cad frunzele;culegem strugurii;începe școala;pleacă păsările călătoare;culegem merele și nucile;plouă mai des și e răcoare',
  }, { din: (v) => `În ce anotimp ${v}?`, care: (g) => `Ce se întâmplă ${g}?`, intrebareIntrus: 'Care nu se întâmplă în același anotimp cu celelalte?' }));
  x('1-explorare-anotimpurile', ...S.perechi('decembrie=iarna;ianuarie=iarna;februarie=iarna;martie=primăvara;aprilie=primăvara;mai=primăvara;iunie=vara;iulie=vara;august=vara;septembrie=toamna;octombrie=toamna;noiembrie=toamna', (a) => `În ce anotimp este luna ${a}?`, null));
  x('1-explorare-soarele-pamantul', ...S.grupe({
    'ziua': 'Soarele luminează;mergem la școală;ne jucăm afară;cântă cocoșul;florile își deschid petalele;albinele adună nectar',
    'noaptea': 'dormim;vedem stelele;Luna strălucește pe cer;bufnița vânează;liliecii zboară;aprindem lumina în casă',
  }, { din: (v) => `Când ${v}: ziua sau noaptea?`, care: (g) => `Ce se întâmplă de obicei ${g}?`, intrus: false }));
  x('1-explorare-soarele-pamantul', da('Soarele ne dă lumină și căldură. +;Noaptea Soarele luminează partea noastră de Pământ. -;Pământul are formă aproape rotundă. +;Luna este o stea. -;Stelele se văd mai bine noaptea. +;Ploaia vine din nori. +;Soarele răsare seara. -;Soarele este o stea. +;Pe Pământ trăiesc oameni, animale și plante. +;Luna își schimbă forma pe care o vedem. +;Noi trăim pe planeta Marte. -;Ziua urmează după noapte. +;Fără Soare, plantele ar crește mai bine. -;Vântul este aer în mișcare. +;Curcubeul apare după ploaie, când iese soarele. +;Pământul este plat ca o masă. -;Norii sunt făcuți din picături mici de apă. +;Iarna zilele sunt mai lungi decât vara. -'));
  x('1-explorare-soarele-pamantul', [
    ['Ce culoare are cerul senin ziua?', 'albastru', 'verde|roșu|negru', '🌤️'], ['Ce vedem pe cer când plouă și iese soarele?', 'curcubeul', 'Luna|stelele|zăpada', '🌈'],
    ['Ce ne arată că e dimineață?', 'răsare Soarele', 'apar stelele|apune Soarele|răsare Luna', '🌅'], ['Când apune Soarele?', 'seara', 'dimineața|la prânz|la miezul nopții', '🌇'],
    ['Cum se numește planeta noastră?', 'Pământ', 'Marte|Luna|Soare', '🌍'], ['Ce se vede pe cer și are coadă luminoasă?', 'cometa', 'curcubeul|norul|avionul', '☄️'],
    ['Ce ne apără ochii de soarele puternic?', 'ochelarii de soare', 'mănușile|fularul|cizmele', '😎'], ['Ce fel de nori aduc furtuna?', 'nori negri, groși', 'nori albi, mici|niciun nor|ceața', '⛈️'],
  ]);
  const MANCAM = S.grupe({
    'rădăcina': 'morcovul;ridichea;sfecla;pătrunjelul (rădăcina albă);păstârnacul',
    'frunzele': 'salata;spanacul;varza;ștevia;leurda',
    'florile': 'conopida;broccoli',
    'fructele': 'roșia;ardeiul;castravetele;dovlecelul;vânăta',
    'semințele': 'fasolea;mazărea;porumbul;floarea-soarelui (semințele)',
  }, { din: (v) => `Ce parte a plantei mâncăm la ${v}?`, care: (g) => `La ce plantă mâncăm ${g}?` });
  x('2-explorare-plante-2', ...MANCAM);
  x('2-explorare-apa-2', ...S.grupe({
    'solidă': 'gheața;zăpada;grindina;țurțurii;fulgii de nea',
    'lichidă': 'ploaia;apa din râu;roua;apa din pahar;lacrimile;apa de mare',
    'gazoasă': 'aburul de la ceainic;vaporii de apă din aer;vaporii care se ridică din bălți la soare',
  }, { din: (v) => `În ce stare este apa din: ${v}?`, care: (g) => `Unde găsim apa în stare ${g}?`, intrebareIntrus: 'Care nu este în aceeași stare cu celelalte?' }));
  x('2-explorare-apa-2', ...S.perechi('topirea=solid → lichid;înghețarea=lichid → solid;evaporarea=lichid → vapori;condensarea=vapori → lichid', (a) => `Ce se întâmplă cu apa la ${a}?`, (b) => `Cum se numește trecerea apei: ${b}?`));
  x('2-explorare-apa-2', ...S.grupe({
    'apă dulce': 'râurile;lacurile de munte;izvoarele;apa de ploaie;ghețarii',
    'apă sărată': 'Marea Neagră;oceanele;mările;lacul Techirghiol',
  }, { din: (v) => `Ce fel de apă găsim în ${v}?`, care: (g) => `Unde găsim ${g}?`, intrus: false }));
  x('2-explorare-apa-2', da('Apa îngheață la frig. +;Gheața se topește la căldură. +;Apa fierbinte se transformă în vapori. +;Zăpada este apă în stare lichidă. -;Norii se formează din vapori de apă. +;Apa din mare este dulce. -;Toate viețuitoarele au nevoie de apă. +;Roua apare dimineața pe iarbă. +;Apa nu are miros când e curată. +;Gheața este mai grea decât apa și se duce la fund. -;Putem bea apă din orice baltă. -;Ploaia, ninsoarea și grindina sunt precipitații. +'));
  x('2-explorare-magnet-lumina', ...S.grupe({
    'este atras de magnet': 'agrafa de fier;cuiul;acul de cusut;șurubul de fier;cheia de fier;capacul de tablă;pilitura de fier',
    'nu este atras de magnet': 'creionul de lemn;radiera;foaia de hârtie;paharul de sticlă;mingea de plastic;frunza;lingura de lemn;nasturele de plastic',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)}…`, care: (g) => `Ce obiect ${g}?`, intrus: false }));
  x('2-explorare-magnet-lumina', ...S.grupe({
    'lasă lumina să treacă (transparent)': 'geamul;paharul de sticlă;apa limpede;folia transparentă;ochelarii',
    'nu lasă lumina să treacă (opac)': 'ușa de lemn;cartea;zidul;cutia de carton;tava de metal;pietrele',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)}…`, care: (g) => `Ce obiect ${g}?`, intrus: false }));
  x('2-explorare-magnet-lumina', ...S.grupe({
    'sursă de lumină': 'Soarele;becul aprins;lanterna;lumânarea aprinsă;focul;fulgerul;licuriciul',
    'nu produce lumină': 'Luna (doar reflectă lumina Soarelui);oglinda;masa;creionul;norul;ghiozdanul',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)} este…`, care: (g) => `Care este ${g === 'sursă de lumină' ? 'o sursă de lumină' : 'un obiect care nu produce lumină'}?`, intrus: false }));
  x('2-explorare-magnet-lumina', da('Magnetul are doi poli: nord și sud. +;Doi poli la fel se resping. +;Doi poli diferiți se atrag. +;Magnetul atrage lemnul. -;Umbra apare în partea opusă luminii. +;Seara, umbrele sunt mai lungi decât la amiază. +;Luna produce lumina ei proprie. -;Busola are un ac magnetic. +'));

  // ============================================================ ȘTIINȚE (III–IV)
  x('3-stiinte-schelet-muschi', ...S.grupe({
    'os': 'craniul;coastele;femurul (osul coapsei);coloana vertebrală;clavicula;vertebrele;stern',
    'mușchi': 'bicepsul;tricepsul;mușchii abdominali;mușchii feței;mușchiul inimii;mușchii gambei',
    'articulație (încheietură)': 'genunchiul;cotul;umărul;glezna;încheietura mâinii;șoldul',
  }, { din: (v) => `Ce este ${v}?`, care: (g) => `Care este ${g === 'os' ? 'un os' : g === 'mușchi' ? 'un mușchi' : 'o articulație'}?`, intrebareIntrus: 'Care nu face parte din aceeași grupă?' }));
  x('3-stiinte-schelet-muschi', da('Scheletul susține corpul. +;Craniul protejează creierul. +;Mușchii se contractă și ne mișcă oasele. +;Oasele nu cresc niciodată. -;Laptele și brânza ajută oasele să fie puternice. +;Stăm cocoșați ca să avem spatele drept. -;Inima este și ea un mușchi. +;Omul adult are aproximativ 206 oase. +;Mișcarea și sportul întăresc mușchii. +;Coloana vertebrală este formată din vertebre. +;Genunchiul este un os lung. -;Ghiozdanul prea greu poate strâmba spatele. +'));
  x('3-stiinte-schelet-muschi', [
    ['Care este cel mai lung os din corp?', 'femurul (osul coapsei)', 'craniul|o coastă|clavicula', '🦴'], ['Ce mușchi îndoaie brațul la cot?', 'bicepsul', 'tricepsul|mușchii feței|mușchii gambei', '💪'],
    ['Cum trebuie purtat ghiozdanul?', 'pe ambii umeri', 'pe un singur umăr|în mână tot timpul|târât pe jos', '🎒'], ['Ce ne ajută să zâmbim?', 'mușchii feței', 'coastele|femurul|vertebrele', '😊'],
  ]);
  x('3-stiinte-organe-3', ...S.perechi('inima=pompează sângele în tot corpul;plămânii=ne ajută să respirăm;stomacul=începe digestia hranei;creierul=gândește și conduce tot corpul;intestinele=preiau hrana folositoare pentru corp;rinichii=curăță sângele;traheea=duce aerul spre plămâni;esofagul=duce mâncarea spre stomac;pielea=ne învelește și ne protejează;dinții=mărunțesc mâncarea', (a) => `Ce face ${a}?`, (b) => `Ce organ ${b}?`));
  x('3-stiinte-organe-3', ...S.grupe({
    'respirație': 'nasul;traheea;plămânii',
    'digestie': 'gura;esofagul;stomacul;intestinele',
    'circulația sângelui': 'inima;vasele de sânge;sângele',
  }, { din: (v) => `La ce ne ajută ${v}?`, care: (g) => `Ce organ ne ajută la ${g}?` }));
  x('3-stiinte-organe-3', da('Inima bate mai repede când alergăm. +;Plămânii sunt în burtă. -;Inspirăm oxigen și expirăm dioxid de carbon. +;Creierul este protejat de craniu. +;Stomacul este în cap. -;Fumul de țigară face rău plămânilor. +;Mestecatul bun ajută digestia. +;Inima stă tot timpul pe loc și nu bate. -;Sângele duce oxigen la toate organele. +;Putem trăi fără să respirăm o zi întreagă. -;Apa ajută corpul să funcționeze bine. +;Mâncarea ajunge întâi în esofag, apoi în stomac. +'));
  x('3-stiinte-ciclul-plantelor', ...S.perechi('rădăcina=ia apa și sărurile din pământ;tulpina=susține planta și duce seva;frunza=produce hrana cu ajutorul luminii;floarea=din ea se formează fructul;fructul=protejează semințele;sămânța=din ea crește o plantă nouă', (a) => `Ce rol are ${a}?`, (b) => `Ce parte a plantei ${b}?`));
  x('3-stiinte-ciclul-plantelor', ...MANCAM);
  x('3-stiinte-ciclul-plantelor', ...S.grupe({
    'cu ajutorul vântului': 'semințele de păpădie;semințele cu aripioare ale arțarului;semințele de tei',
    'cu ajutorul animalelor': 'sâmburii de cireașă mâncați de păsări;scaieții prinși în blana animalelor;ghindele îngropate de veverițe;semințele de măceș',
    'cu ajutorul apei': 'nuca de cocos;semințele de nufăr;semințele de arin de pe malul râului',
  }, { din: (v) => `Cum se împrăștie ${v}?`, care: (g) => `Care semințe se împrăștie ${g}?` }));
  x('3-stiinte-ciclul-plantelor', da('Din sămânță crește o plantă nouă. +;Florile sunt polenizate de albine. +;Plantele nu au nevoie de lumină. -;Rădăcina ia apa din pământ. +;Fructul se formează din frunză. -;Germinația este încolțirea seminței. +;Toate plantele au flori colorate. -;Cartoful se poate înmulți din tubercul. +'));
  x('3-stiinte-materiale', ...S.grupe({
    'natural': 'lâna;lemnul;bumbacul;piatra;lutul;mătasea naturală;inul',
    'făcut de om': 'plasticul;sticla;betonul;nailonul;polistirenul;oțelul inoxidabil',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)} este un material…`, care: (g) => `Care material este ${g}?` }));
  x('3-stiinte-materiale', ...S.grupe({
    'plutește': 'dopul de plută;bucata de lemn;mingea de plastic;frunza uscată;rața de cauciuc',
    'se scufundă': 'cheia de fier;pietricica;moneda;bila de sticlă;cuiul',
  }, { din: (v) => `Ce se întâmplă cu ${v} în apă?`, care: (g) => `Ce obiect ${g} în apă?`, intrus: false }));
  x('3-stiinte-materiale', ...S.perechi('fereastra=sticlă;fularul=lână;tricoul=bumbac;cuiul=fier;sticla de apă minerală=plastic;caietul=hârtie;masa=lemn;anvelopa=cauciuc;cărămida=lut ars;oala=metal;ghiozdanul=material textil;statuia=piatră sau bronz', (a) => `Din ce material este făcut(ă) ${a}?`, null));
  x('3-stiinte-materiale', da('Metalul conduce bine căldura. +;Lemnul plutește pe apă. +;Sticla este transparentă. +;Plasticul se descompune repede în natură. -;Hârtia se poate recicla. +;Lâna ne ține de cald. +;Cauciucul este elastic. +;Piatra este un material moale. -'));
  x('3-stiinte-forte-miscare', ...S.grupe({
    'împingem': 'căruciorul de cumpărături;leagănul;butonul liftului;mingea cu piciorul;ușa ca să o deschidem spre exterior',
    'tragem': 'sertarul ca să-l deschidem;sania pe zăpadă;găleata din fântână;lesa câinelui;frânghia la jocul „trage de frânghie”',
  }, { din: (v) => `Ce facem cu ${v}: împingem sau tragem?`, care: (g) => `Pe care îl ${g}?`, intrus: false }));
  x('3-stiinte-forte-miscare', ...S.grupe({
    'alunecă ușor (frecare mică)': 'pe gheață;pe zăpadă;pe un tobogan lustruit;pe parchetul ceruit;pe o suprafață udă și netedă',
    'alunecă greu (frecare mare)': 'pe covor;pe asfalt;pe nisip;pe glaspapir;pe iarbă deasă',
  }, { din: (v) => `Cum alunecă o sanie (sau un obiect) ${v}?`, care: (g) => `Unde un obiect ${g}?`, intrus: false }));
  x('3-stiinte-forte-miscare', da('O forță poate pune un obiect în mișcare. +;O forță poate opri un obiect. +;O forță poate schimba forma unui obiect. +;Gravitația trage obiectele în jos. +;Frecarea ne ajută să nu alunecăm. +;Pe gheață frecarea este mare. -;Un obiect greu se mișcă mai ușor decât unul ușor, cu aceeași forță. -;Sunetul se aude mai tare de aproape. +;Sunetul este produs de vibrații. +;Sunetul nu poate trece prin apă. -;Ecoul este sunetul care se întoarce. +;Frânele bicicletei folosesc frecarea ca să oprească roata. +;Mingea aruncată în sus nu mai cade. -;Un magnet poate mișca un cui fără să-l atingă. +;Parașuta încetinește căderea. +;Roțile ajută obiectele să se miște mai ușor. +'));
  x('3-stiinte-forte-miscare', [
    ['Ce forță face ca merele să cadă din pom?', 'gravitația', 'frecarea|magnetismul|vântul', '🍎'], ['Ce face o parașută?', 'încetinește căderea', 'grăbește căderea|oprește vântul|face zgomot', '🪂'],
    ['De ce au pantofii de sport talpa zimțată?', 'ca să nu alunecăm (frecare mare)', 'ca să fie frumoși|ca să fie ușori|ca să alergăm mai încet', '👟'], ['Ce se întâmplă cu o minge de plastilină aruncată în perete?', 'își schimbă forma', 'nu se întâmplă nimic|devine mai mare|se topește', '🟠'],
    ['Ce produce sunetul la o tobă?', 'vibrațiile pielii tobei', 'culoarea tobei|lumina|aerul rece', '🥁'], ['Cum se numește sunetul care se întoarce de la un perete de stâncă?', 'ecou', 'tunet|șoaptă|vibrație', '⛰️'],
    ['Ce ne ajută să tragem ușor o greutate mare?', 'roțile și scripetele', 'o frânghie udă|o cutie|nimic', '🛞'], ['Ce mișcă o morișcă de vânt?', 'aerul în mișcare (vântul)', 'gravitația|frecarea|lumina', '🎐'],
    ['Ce se întâmplă când frânezi cu bicicleta?', 'frecarea oprește roata', 'roata se învârte mai repede|bicicleta zboară|nu se întâmplă nimic', '🚲'], ['Ce aude mai bine liliacul, care zboară noaptea?', 'ecoul sunetelor pe care le scoate', 'lumina|culorile|mirosul florilor', '🦇'],
  ]);
  x('3-stiinte-pamantul-3', ...S.grupe({
    'planetă': 'Mercur;Venus;Marte;Jupiter;Saturn;Uranus;Neptun;Pământul',
    'nu este planetă': 'Soarele;Luna;Steaua Polară;o cometă;Calea Lactee',
  }, { din: (v) => `Ce este ${v}?`, care: (g) => `Care ${g === 'planetă' ? 'este o planetă' : 'nu este o planetă'}?` }));
  x('3-stiinte-pamantul-3', da('Pământul se învârte în jurul Soarelui. +;Soarele se învârte în jurul Pământului. -;Luna se învârte în jurul Pământului. +;Rotația Pământului face ziua și noaptea. +;Luna are lumina ei proprie. -;Jupiter este cea mai mare planetă. +;Marte este numită „planeta roșie”. +;Saturn are inele. +;Soarele este o stea. +;Pe Lună sunt oceane cu apă. -;Pământul este a treia planetă de la Soare. +;Un an are aproximativ 365 de zile. +;Mercur este cea mai apropiată planetă de Soare. +;Stelele sunt aprinse doar noaptea. -'));
  x('3-stiinte-pamantul-3', [
    ['Ce planetă este cea mai apropiată de Soare?', 'Mercur', 'Marte|Neptun|Jupiter', '☀️'], ['Ce planetă are inele foarte frumoase?', 'Saturn', 'Mercur|Venus|Marte', '🪐'],
    ['Care este cea mai mare planetă?', 'Jupiter', 'Pământul|Marte|Mercur', '🪐'], ['Cum se numește galaxia noastră?', 'Calea Lactee', 'Steaua Polară|Carul Mare|Luna', '🌌'],
    ['Cine a fost primul om care a pășit pe Lună?', 'Neil Armstrong', 'Iuri Gagarin|Dumitru Prunariu|Galileo Galilei', '🧑‍🚀'], ['Cine este primul cosmonaut român?', 'Dumitru Prunariu', 'Neil Armstrong|Traian Vuia|Henri Coandă', '🚀'],
    ['Cu ce instrument privim stelele de aproape?', 'telescopul', 'microscopul|busola|termometrul', '🔭'], ['Câte planete sunt în Sistemul Solar?', '8', '7|9|12', '🪐'],
    ['Ce formă are Luna plină?', 'un cerc întreg', 'o seceră|jumătate de cerc|nu se vede', '🌕'], ['Ce anotimp este în România când Pământul e înclinat cu emisfera noastră spre Soare?', 'vara', 'iarna|toamna|niciunul', '☀️'],
    ['Ce constelație are forma unui car?', 'Carul Mare', 'Calea Lactee|Steaua Polară|Orion', '✨'], ['Ce stea ne arată nordul noaptea?', 'Steaua Polară', 'Soarele|Venus|Luna', '⭐'],
  ]);
  x('4-stiinte-sisteme-4', ...S.grupe({
    'sistemul circulator': 'inima;vasele de sânge;sângele;arterele;venele',
    'sistemul respirator': 'nasul;traheea;plămânii;bronhiile',
    'sistemul digestiv': 'stomacul;intestinele;ficatul;esofagul;dinții',
    'sistemul nervos': 'creierul;măduva spinării;nervii',
    'sistemul excretor': 'rinichii;vezica urinară',
    'sistemul osos': 'craniul;coloana vertebrală;coastele',
  }, { din: (v) => `Din ce sistem fac parte ${v}?`, care: (g) => `Ce organ face parte din ${g}?`, intrebareIntrus: 'Care nu face parte din același sistem cu celelalte?' }));
  x('4-stiinte-sanatate-4', ...S.grupe({
    'te ajută să fii sănătos': 'mișcarea zilnică;somnul de 9–10 ore;fructele și legumele;apa;spălatul pe mâini;vaccinurile;controlul la medic;aerul curat;periajul dinților;o gustare sănătoasă la școală',
    'îți face rău': 'fumatul;dulciurile în exces;statul ore întregi la ecran;somnul prea puțin;mâncarea nespălată;băuturile energizante;sedentarismul;alimentele foarte sărate',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)}…`, care: (g) => `Ce ${g}?` }));
  x('4-stiinte-sanatate-4', ...S.grupe({
    'proteine (pentru creștere)': 'carnea;ouăle;peștele;fasolea;brânza',
    'vitamine și fibre': 'merele;morcovii;portocalele;spanacul;ardeiul',
    'energie (cereale)': 'pâinea;orezul;pastele;cartofii;fulgii de ovăz',
  }, { din: (v) => `Ce ne dau mai ales ${v}?`, care: (g) => `Ce aliment ne dă mai ales ${g}?` }));
  x('4-stiinte-sanatate-4', da('Microbii se pot răspândi prin mâini nespălate. +;Vaccinurile ne ajută să ne apărăm de unele boli. +;Medicamentele se iau fără să întrebăm un adult. -;Când strănutăm, punem cotul la gură. +;Sucul acidulat e mai sănătos decât apa. -;Soarele puternic de vară poate arde pielea. +;Dacă te doare ceva, spui unui adult. +;Antibioticele vindecă răceala obișnuită. -;Fructele trebuie spălate înainte de a fi mâncate. +;Somnul ajută creierul să se odihnească. +'));
  x('4-stiinte-lanturi-trofice', ...S.grupe({
    'erbivor': 'iepurele;cerbul;vaca;oaia;capra;căprioara;zimbrul;calul',
    'carnivor': 'lupul;vulpea;râsul;bufnița;uliul;leul;rechinul',
    'omnivor': 'ursul;mistrețul;omul;cioara;șobolanul',
  }, { din: (v) => `Ce fel de animal este ${v} după hrană?`, care: (g) => `Care animal este ${g}?`, intrebareIntrus: 'Care animal nu se hrănește la fel ca celelalte?' }));
  x('4-stiinte-protectia-mediului', ...S.grupe({
    'containerul galben (plastic și metal)': 'sticla de plastic;doza de suc;punga de plastic;conserva goală;caserola de plastic',
    'containerul albastru (hârtie și carton)': 'ziarul vechi;cutia de carton;caietul vechi;revista;punga de hârtie',
    'containerul verde (sticlă)': 'borcanul gol;sticla de sticlă;sticluța de parfum goală',
    'compost (resturi vegetale)': 'cojile de banană;resturile de legume;frunzele uscate;cojile de ou;zațul de cafea',
  }, { din: (v) => `Unde aruncăm ${v}?`, care: (g) => `Ce aruncăm în ${g}?`, intrebareIntrus: 'Care nu se aruncă în același loc cu celelalte?' }));
  x('4-stiinte-protectia-mediului', ...S.grupe({
    'ajută natura': 'plantăm copaci;stingem lumina când ieșim;închidem robinetul când ne spălăm pe dinți;mergem pe jos sau cu bicicleta;folosim sacoșe de pânză;reparăm lucrurile în loc să le aruncăm;colectăm separat deșeurile;facem căsuțe pentru păsări',
    'dăunează naturii': 'aruncăm gunoaie în pădure;lăsăm robinetul deschis;rupem florile ocrotite;facem foc în pădure;aruncăm bateriile la gunoi;folosim multe pungi de plastic;tăiem copacii fără să plantăm alții;speriem animalele sălbatice',
  }, { din: (v) => `Când ${v}…`, care: (g) => `Ce faptă ${g}?` }));
  x('4-stiinte-transformari', ...S.grupe({
    'se poate întoarce (reversibilă)': 'topirea gheții;înghețarea apei;topirea ciocolatei;evaporarea apei;topirea lumânării;dizolvarea sării în apă',
    'nu se mai poate întoarce (ireversibilă)': 'arderea lemnului;coacerea pâinii;ruginirea fierului;fierberea oului;prăjirea cartofilor;putrezirea fructelor;arderea hârtiei',
  }, { din: (v) => `Ce fel de transformare este ${v}?`, care: (g) => `Care transformare ${g}?` }));
  x('4-stiinte-transformari', ...S.grupe({
    'se dizolvă în apă': 'sarea;zahărul;cafeaua solubilă;sucul praf',
    'nu se dizolvă în apă': 'nisipul;pietricelele;uleiul;făina;pilitura de fier',
  }, { din: (v) => `Ce face ${v} amestecat(ă) în apă?`, care: (g) => `Ce ${g}?`, intrus: false }));
  x('4-stiinte-transformari', ...S.perechi('nisipul din apă=prin filtrare;sarea din apa sărată=prin evaporarea apei;pietrele mari din nisip=prin cernere, cu sita;pilitura de fier din nisip=cu un magnet;uleiul de pe apă=îl lăsăm să se ridice și îl luăm de deasupra', (a) => `Cum separăm ${a}?`, null));
  x('4-stiinte-transformari', da('Gheața topită devine apă. +;Lemnul ars poate redeveni lemn. -;Fierul ruginește în aer umed. +;Oul fiert poate redeveni crud. -;Apa sărată lăsată la soare lasă sare în urmă. +;Ciocolata topită se întărește din nou la rece. +;Arderea produce căldură și lumină. +;Nisipul se dizolvă în apă. -'));
  x('4-stiinte-electricitate', ...S.grupe({
    'conduce curentul (conductor)': 'cuprul;fierul;aluminiul;argintul;un cui;o agrafă de metal;o monedă',
    'nu conduce curentul (izolator)': 'plasticul;cauciucul;lemnul uscat;sticla;hârtia;porțelanul;guma de șters',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)}…`, care: (g) => `Ce material ${g}?` }));
  x('4-stiinte-electricitate', ...S.grupe({
    'regenerabilă (nu se termină)': 'energia Soarelui;energia vântului;energia apei râurilor;energia valurilor;căldura din adâncul pământului',
    'neregenerabilă (se poate termina)': 'cărbunele;petrolul;gazul natural',
  }, { din: (v) => `Ce fel de sursă de energie este ${v}?`, care: (g) => `Care sursă de energie este ${g}?` }));
  x('4-stiinte-electricitate', ...S.perechi('becul=lumină;radiatorul electric=căldură;ventilatorul=mișcare;difuzorul=sunet;fierul de călcat=căldură;mixerul=mișcare', (a) => `În ce transformă ${a} curentul electric?`, null));
  x('4-stiinte-electricitate', da('Nu atingem prizele cu mâinile ude. +;Un circuit deschis aprinde becul. -;Bateria este o sursă de curent. +;Cablurile rupte sunt periculoase. +;Apa conduce curentul, de aceea e periculoasă lângă aparatele electrice. +;Panourile solare fac curent din lumina Soarelui. +;Putem băga obiecte în priză ca să vedem ce se întâmplă. -;Întrerupătorul deschide și închide circuitul. +;Fulgerul este o descărcare electrică. +;Lemnul ud este un izolator sigur. -'));

  // ============================================================ ISTORIE
  x('4-istorie-familia-comunitatea', ...S.grupe({
    'din trecut': 'războiul de țesut;lampa cu gaz;fântâna cu cumpănă;plugul tras de boi;telefonul cu disc;căruța;râșnița de mână;fierul de călcat cu cărbuni;cuptorul de pâine din curte',
    'de azi': 'telefonul mobil;tableta;mașina electrică;aspiratorul;cuptorul cu microunde;mașina de spălat;calculatorul',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)} este un obiect…`, care: (g) => `Care obiect este ${g}?` }));
  x('4-istorie-familia-comunitatea', ...S.grupe({
    'sursă scrisă': 'o scrisoare veche;un jurnal;o cronică;un certificat de naștere vechi;o carte veche;o inscripție pe o piatră',
    'sursă nescrisă': 'o fotografie veche;o monedă veche;o ie (bluză populară);o casă veche;un vas de lut;o unealtă veche',
  }, { din: (v) => `Ce fel de sursă istorică este ${v}?`, care: (g) => `Care este o ${g}?` }));
  x('4-istorie-familia-comunitatea', ...S.perechi('mama mamei=bunica;fratele tatălui=unchiul;sora mamei=mătușa;fiica mătușii=verișoara;tatăl bunicului=străbunicul;copiii copiilor=nepoții;soțul mătușii=unchiul (prin alianță)', (a) => `Cine este ${a}?`, null));
  x('4-istorie-dacii', ...S.perechi('Burebista=a unit triburile geto-dacilor;Decebal=a luptat împotriva împăratului Traian;Sarmizegetusa=capitala Daciei;Zamolxis=zeul principal al dacilor;Herodot=istoricul grec care i-a numit pe geți „cei mai viteji și mai drepți dintre traci”;Deceneu=marele preot din vremea lui Burebista;balaurul dacic=steagul de luptă al dacilor;sica=sabia curbată a dacilor;tarabostes (pileații)=nobilii daci, care purtau căciulă;comații=oamenii de rând, cu plete', (a) => `Ce sau cine a fost ${a}?`, (b) => `Cum se numea ${b}?`));
  x('4-istorie-dacii', da('Dacii trăiau pe teritoriul de azi al României. +;Burebista a fost rege după Decebal. -;Dacii credeau în nemurirea sufletului. +;Capitala Daciei era la Roma. -;Dacii lucrau aurul și argintul. +;Decebal a luptat cu romanii. +;Balaurul dacic avea cap de lup. +;Geto-dacii nu aveau cetăți. -;Cetățile dacice din Munții Orăștiei sunt în patrimoniul UNESCO. +;Dacii cultivau grâu și creșteau animale. +'));
  x('4-istorie-romanii', ...S.perechi('Traian=împăratul roman care a cucerit Dacia;Columna lui Traian=monumentul de la Roma cu războaiele daco-romane;101–102=anii primului război daco-roman;105–106=anii celui de-al doilea război daco-roman;Ulpia Traiana Sarmizegetusa=capitala Daciei romane;latina=limba vorbită de romani;Aurelian=împăratul care a retras armata romană din Dacia;Tropaeum Traiani=monumentul de la Adamclisi;Apolodor din Damasc=arhitectul podului peste Dunăre;Drobeta=orașul unde era podul lui Apolodor', (a) => `Ce sau cine a fost ${a}?`, (b) => `Care a fost ${b}?`));
  x('4-istorie-romanii', ...S.grupe({
    'din latină': 'apă;om;pâine;lună;soare;cal;câine;lapte;masă;cap',
    'moștenit de la daci': 'brânză;mazăre;viezure;barză;mânz;copac',
  }, { din: (v) => `De unde vine cuvântul „${v}”?`, care: (g) => `Care cuvânt este ${g === 'din latină' ? 'de origine latină' : 'moștenit de la daci'}?` }));
  x('4-istorie-romanii', da('Romanii au cucerit Dacia în anul 106. +;Poporul român s-a format din daci și romani. +;Limba română vine din limba greacă. -;Columna lui Traian se află la București. -;Romanii au construit drumuri și orașe în Dacia. +;Podul lui Apolodor trecea peste Dunăre. +;Decebal a câștigat ultimul război cu romanii. -;Romanizarea înseamnă că dacii au preluat limba și obiceiurile romanilor. +;Retragerea romană din Dacia a avut loc pe vremea împăratului Aurelian. +;Româna este o limbă romanică, la fel ca italiana și franceza. +'));
  x('4-istorie-romania-azi', ...S.grupe({
    'face parte din Uniunea Europeană': 'Franța;Germania;Italia;Spania;Bulgaria;Ungaria;Grecia;Austria;Polonia;Portugalia',
    'nu face parte din Uniunea Europeană': 'Elveția;Norvegia;Ucraina;Serbia;Turcia;Regatul Unit;Republica Moldova',
  }, { din: (v) => `${v}…`, care: (g) => `Care țară ${g}?` }));
  x('4-istorie-romania-azi', ...S.perechi('drapelul României=albastru, galben, roșu;imnul României=„Deșteaptă-te, române!”;stema României=vulturul cu crucea în cioc;Ziua Națională a României=1 Decembrie;capitala României=București;moneda României=leul;Ziua Europei=9 Mai;Ziua Drapelului=26 iunie;Ziua Imnului Național=29 iulie', (a) => `Care este ${a}?`, (b) => `Ce este „${b}”?`));

  // ============================================================ GEOGRAFIE
  const CARD = ['nord', 'est', 'sud', 'vest'];
  x('4-geografie-orientare', (rng, recap, u) => {
    const i = Math.floor(rng() * 4);
    const f = Math.floor(rng() * 4);
    if (f === 0) {
      const [k, nume] = pick(rng, [[2, 'în spate'], [1, 'în dreapta'], [3, 'în stânga']]);
      const c = CARD[(i + k) % 4];
      return u.exercitiu('', '', `Stai cu fața spre ${CARD[i]}. Ce punct cardinal ai ${nume}?`, c, CARD.filter((y) => y !== c), rng, { visual: '🧭' });
    }
    if (f === 1) {
      const dr = rng() < 0.5;
      const c = CARD[(i + (dr ? 1 : 3)) % 4];
      return u.exercitiu('', '', `Mergi spre ${CARD[i]} și faci la ${dr ? 'dreapta' : 'stânga'}. Spre ce punct cardinal mergi acum?`, c, CARD.filter((y) => y !== c), rng, { visual: '🚶' });
    }
    if (f === 2) {
      const c = CARD[(i + 2) % 4];
      return u.exercitiu('', '', `Ce punct cardinal este opus ${CARD[i] === 'nord' ? 'nordului' : CARD[i] === 'sud' ? 'sudului' : CARD[i] === 'est' ? 'estului' : 'vestului'}?`, c, CARD.filter((y) => y !== c), rng, { visual: '🧭' });
    }
    const inter = ['nord-est', 'sud-est', 'sud-vest', 'nord-vest'];
    const c = inter[i];
    return u.exercitiu('', '', `Ce punct se află între ${c.split('-')[0]} și ${c.split('-')[1]}?`, c, inter.filter((y) => y !== c), rng, { visual: '🧭' });
  }, 40);
  x('4-geografie-orientare', da('Soarele răsare la est. +;Soarele apune la est. -;La amiază, umbra noastră arată spre nord. +;Steaua Polară arată nordul. +;Busola arată mereu sudul. -;Pe hartă, nordul este de obicei sus. +;Mușchiul crește adesea pe partea de nord a copacilor. +;Punctele cardinale sunt cinci. -'));
  x('4-geografie-harta', ...S.perechi('o linie albastră=un râu;o pată albastră=un lac;un punct sau un pătrățel roșu=un oraș;un triunghi negru sau maro=un vârf de munte;o linie neagră cu liniuțe=o cale ferată;o linie roșie groasă=un drum important;o linie punctată=o graniță;un cerc mare cu steluță=capitala', (a) => `Ce reprezintă pe hartă ${a}?`, (b) => `Cum este desenat(ă) pe hartă ${b}?`));
  x('4-geografie-harta', ...S.perechi('verde=câmpie;galben=deal sau podiș;maro deschis=munte;maro închis=munte foarte înalt;albastru=apă', (a) => `Ce formă de relief arată culoarea ${a} pe harta fizică?`, (b) => `Ce culoare are pe harta fizică: ${b}?`));
  x('4-geografie-harta', da('Legenda explică semnele de pe hartă. +;Scara hărții arată cât de micșorat e desenul. +;Pe hartă, câmpiile sunt maro închis. -;Planul clasei este tot o hartă, foarte mică. +;Globul pământesc este o machetă a Pământului. +;Marea este colorată cu verde pe hartă. -;Harta are mereu un titlu. +;Pe o hartă fizică vedem relieful și apele. +'));
  x('4-geografie-ape-romania', ...S.grupe({
    'râu': 'Mureșul;Oltul;Siretul;Prutul;Jiul;Argeșul;Ialomița;Someșul;Crișul Repede',
    'lac': 'Sfânta Ana;Bâlea;Vidraru;Razim;Snagov;Lacul Roșu;Techirghiol;Izvorul Muntelui',
  }, { din: (v) => `${v} este…`, care: (g) => `Care este un ${g} din România?` }));
  x('4-geografie-clima-vegetatie', ...S.grupe({
    'la munte': 'capra neagră;ursul brun;râsul;cocoșul de munte;acvila de munte',
    'în Delta Dunării': 'pelicanul;egreta;cormoranul;stârcul;lebăda',
    'la câmpie': 'popândăul;iepurele de câmp;prepelița;dropia;hârciogul',
    'în pădurile de deal': 'căprioara;veverița;mistrețul;ciocănitoarea;bursucul',
  }, { din: (v) => `Unde trăiește ${v} în România?`, care: (g) => `Ce animal trăiește ${g}?`, intrebareIntrus: 'Care animal nu trăiește în același loc cu celelalte?' }));
  x('4-geografie-clima-vegetatie', ...S.grupe({
    'pe munții cei mai înalți': 'pajiștile alpine;jneapănul;smirdarul (bujorul de munte)',
    'pe munții mijlocii': 'molidul;bradul;pinul',
    'pe dealuri': 'fagul;stejarul;viile;livezile',
    'la câmpie': 'grâul;porumbul;floarea-soarelui;pădurile de stejar pufos',
  }, { din: (v) => `Unde găsim ${v}?`, care: (g) => `Ce crește ${g}?` }));
  x('4-geografie-clima-vegetatie', da('România are o climă temperată, cu patru anotimpuri. +;În România vara este foarte rece. -;Pe munți este mai frig decât la câmpie. +;Ploile sunt mai multe la munte. +;Pelicanul trăiește în Delta Dunării. +;Capra neagră trăiește la câmpie. -;Crivățul este un vânt rece de iarnă. +;Coniferele își păstrează acele și iarna. +;Zimbrul este un animal ocrotit. +;În Delta Dunării cresc multe trestii. +'));

  // ============================================================ EDUCAȚIE CIVICĂ
  x('4-civica-drepturi', ...S.grupe({
    'drept': 'să mergi la școală;să te joci;să fii îngrijit când ești bolnav;să ai un nume;să ai o familie;să-ți spui părerea;să fii protejat de violență',
    'îndatorire': 'să înveți;să respecți regulile școlii;să ai grijă de manuale;să-i respecți pe ceilalți;să-ți ajuți familia;să protejezi natura',
  }, { din: (v) => `„${v[0].toUpperCase() + v.slice(1)}” este un…`, care: (g) => `Care este ${g === 'drept' ? 'un drept al copilului' : 'o îndatorire a copilului'}?` }));
  x('4-civica-drepturi', da('Toți copiii au aceleași drepturi. +;Copiii au dreptul să fie ascultați. +;Un copil poate fi pus să muncească în loc să meargă la școală. -;Dreptul la joacă este un drept al copilului. +;Îndatoririle sunt lucruri pe care trebuie să le facem. +;Dacă cineva te lovește, e bine să nu spui nimănui. -;Ziua Copilului este pe 1 Iunie. +;Respectarea regulilor ne ajută să trăim împreună. +;Doar copiii bogați au dreptul la educație. -;Avem datoria să avem grijă de bunurile școlii. +'));
  // mai multe la educație civică
  x('3-civica-persoana', ...S.grupe({
    'trăsătură fizică': 'înălțimea;culoarea ochilor;culoarea părului;forma feței;vocea;pistruii',
    'trăsătură de caracter': 'bunătatea;curajul;sinceritatea;răbdarea;hărnicia;generozitatea;modestia;politețea;încăpățânarea;lenea;lăcomia;invidia',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)} este o…`, care: (g) => `Care este o ${g}?` }));
  x('3-civica-persoana', ...S.grupe({
    'calitate': 'bunătatea;curajul;sinceritatea;răbdarea;hărnicia;generozitatea;modestia;politețea;responsabilitatea;recunoștința',
    'defect': 'încăpățânarea;lenea;lăcomia;invidia;minciuna;egoismul;lăudăroșenia;neatenția;nepăsarea;răutatea',
  }, { din: (v) => `${v[0].toUpperCase() + v.slice(1)} este o calitate sau un defect?`, care: (g) => (g === 'calitate' ? 'Care este o calitate?' : 'Care este un defect?') }));
  x('3-civica-persoana', ...S.perechi('își spune părerea deschis=sinceritatea;ajută fără să ceară ceva în schimb=generozitatea;nu renunță ușor=perseverența;așteaptă liniștit=răbdarea;își face treaba la timp=responsabilitatea;mulțumește pentru ajutor=recunoștința;nu se laudă=modestia;salută și cere voie=politețea;muncește cu drag=hărnicia;își învinge frica=curajul', (a) => `Cum se numește calitatea celui care ${a}?`, (b) => `Ce face un om care are ${b}?`));
  x('3-civica-persoana', da('Fiecare om are calități și defecte. +;Un defect nu se poate îndrepta niciodată. -;Respectul de sine înseamnă să ai grijă de tine. +;Trăsăturile fizice spun dacă un om e bun. -;Sinceritatea ne face demni de încredere. +;Putem învăța să fim mai răbdători. +;Lăcomia este o calitate. -;Fiecare persoană merită respect. +;Să-ți recunoști greșeala este un semn de curaj. +;Oamenii care arată diferit de noi au mai puțină valoare. -'));
  x('3-civica-relatii', ...S.grupe({
    'relație de prietenie': 'ne jucăm împreună;ne spunem secretele;ne ajutăm la teme;ne bucurăm unul pentru altul;ne iertăm după o ceartă',
    'relație de familie': 'mama și copilul;bunicul și nepotul;fratele și sora;unchiul și nepoata;verii primari',
    'relație de colegialitate': 'lucrăm în echipă la proiect;stăm în aceeași bancă;ne împărțim sarcinile la școală;împrumutăm o riglă unui coleg;învățăm în aceeași clasă',
    'relație de vecinătate': 'locuim pe aceeași scară;ne salutăm pe hol;udăm florile vecinei în vacanță;ajutăm bătrânul de alături cu cumpărăturile',
  }, { din: (v) => `Ce fel de relație este: „${v}”?`, care: (g) => `Ce se potrivește cu o ${g}?` }));
  x('3-civica-relatii', ...S.grupe({
    'ne ajută să ne înțelegem': 'ascultăm până la capăt;spunem ce simțim fără să jignim;căutăm o soluție împreună;ne cerem scuze;cedăm puțin fiecare;cerem ajutorul unui adult',
    'face cearta mai mare': 'strigăm;ne jignim;lovim;nu ne mai vorbim;spunem minciuni;râdem de celălalt',
  }, { din: (v) => `Când ${v}, asta…`, care: (g) => `Ce ${g}?` }));
  x('3-civica-relatii', da('Într-o prietenie ne respectăm unul pe altul. +;Un prieten adevărat ne cere să facem lucruri rele. -;Și între frați pot apărea neînțelegeri. +;O ceartă se rezolvă cel mai bine prin lovituri. -;Toleranța înseamnă să-i acceptăm pe ceilalți așa cum sunt. +;Cooperarea înseamnă să lucrăm împreună. +;Vecinii pot avea grijă unii de alții. +;Un coleg nou trebuie ignorat câteva zile. -;Prietenia se bazează pe încredere. +;Este în regulă să avem și alți prieteni în afară de cel mai bun. +'));
  x('4-civica-grupuri', ...S.grupe({
    'familia': 'părinții;frații;bunicii;mătușile și unchii;verii',
    'clasa': 'colegii;învățătoarea;șeful clasei;colegul de bancă',
    'echipa sportivă': 'antrenorul;căpitanul echipei;jucătorii;rezervele',
    'comunitatea locală': 'primarul;vecinii;medicul de familie;preotul;polițistul din cartier;bibliotecara',
  }, { din: (v) => `Din ce grup fac parte ${v}?`, care: (g) => `Cine face parte din ${g}?` }));
  x('4-civica-grupuri', ...S.perechi('liderul=conduce grupul și ia decizii împreună cu ceilalți;regula=ne spune cum să ne purtăm în grup;votul=alegem ce vrea majoritatea;cooperarea=lucrăm împreună pentru un scop;conflictul=o neînțelegere între membrii grupului;membrul=persoana care face parte din grup;voluntariatul=ajutăm alți oameni fără să fim plătiți', (a) => `Ce înseamnă ${a}?`, (b) => `Cum se numește când ${b}?`));
  x('4-civica-grupuri', da('Un om poate face parte din mai multe grupuri. +;Într-un grup, toți trebuie să fie la fel. -;Regulile grupului se respectă de toți membrii. +;Liderul are voie să nu respecte regulile. -;Prin vot, grupul ia o decizie împreună. +;Familia este primul grup din viața noastră. +;Comunitatea locală înseamnă oamenii din același oraș sau sat. +;Un grup nu are nevoie de reguli. -;Voluntarii ajută comunitatea. +;Fiecare membru al grupului are și drepturi, și îndatoriri. +'));
  x('4-civica-drepturi', ...S.perechi('dreptul la educație=să mergem la școală;dreptul la sănătate=să fim îngrijiți de medic când suntem bolnavi;dreptul la joacă=să avem timp liber pentru joacă;dreptul la nume=să avem un nume și o cetățenie;dreptul la familie=să creștem alături de cei dragi;dreptul la opinie=să ne spunem părerea;dreptul la protecție=să fim apărați de violență', (a) => `Ce înseamnă ${a}?`, (b) => `Ce drept avem când putem ${b}?`));
  x('4-civica-drepturi', ...S.grupe({
    'drept al copilului': 'să mergem la școală;să fim îngrijiți când suntem bolnavi;să ne jucăm;să fim ascultați;să avem un nume;să fim protejați de violență;să avem o locuință',
    'îndatorire a copilului': 'să ne facem temele;să respectăm regulile clasei;să avem grijă de lucrurile noastre;să-i respectăm pe ceilalți;să ajutăm acasă după puterile noastre;să păstrăm curățenia',
  }, { din: (v) => `„${v[0].toUpperCase() + v.slice(1)}” este un…`, care: (g) => `Care este un ${g === 'drept al copilului' ? 'drept' : 'lucru pe care trebuie să-l facem (o îndatorire)'}?` }));
  // ---- completări
  x('1-explorare-soarele-pamantul', ...S.perechi('Soarele=ne dă lumină și căldură;Luna=luminează noaptea cu lumina primită de la Soare;stelele=sunt puncte luminoase pe cerul nopții;norii=aduc ploaia și ninsoarea;vântul=mișcă norii și frunzele;curcubeul=apare când plouă și e soare în același timp', (a) => `Ce știi despre ${a}?`, (b) => `Despre ce vorbim: ${b}?`));
  x('1-explorare-soarele-pamantul', ...S.grupe({
    'e senin și cald': 'luăm ochelari de soare;ne punem pălărie;mergem la ștrand;bem multă apă',
    'plouă': 'luăm umbrela;purtăm cizme de cauciuc;sărim prin bălți;luăm pelerina',
    'ninge': 'ne dăm cu sania;facem om de zăpadă;purtăm mănuși;ne aruncăm cu bulgări',
  }, { din: (v) => `Când ${v}, cum este vremea?`, care: (g) => `Ce facem când ${g}?` }));
  x('3-stiinte-forte-miscare', ...S.grupe({
    'sunet puternic (tare)': 'tunetul;sirena ambulanței;toba mare;avionul la decolare;claxonul;artificiile',
    'sunet slab (încet)': 'șoapta;foșnetul frunzelor;ticăitul ceasului;torsul pisicii;picurul de apă;pașii pe covor',
  }, { din: (v) => `Ce fel de sunet face ${v}?`, care: (g) => `Ce produce un ${g}?` }));
  x('3-stiinte-organe-3', da('Rinichii curăță sângele. +;Traheea duce mâncarea în stomac. -;Avem doi plămâni. +;Inima are mărimea aproximativă a pumnului nostru. +;Dinții ajută la digestie. +;Esofagul este un tub care duce hrana în stomac. +;Creierul lucrează doar când suntem treji. -;Mișcarea face bine inimii. +'));
  x('3-stiinte-pamantul-3', da('Venus este cea mai strălucitoare planetă de pe cer. +;Pământul are un singur satelit natural, Luna. +;Pe Marte trăiesc oameni. -;Soarele este mult mai mare decât Pământul. +;Luna face o rotație în jurul Pământului în aproximativ o lună. +;Pământul se învârte în jurul axei sale într-o săptămână. -;Neptun este cea mai îndepărtată planetă de Soare. +;Lumina Soarelui ajunge la noi în aproximativ 8 minute. +;Un an bisect are 366 de zile. +;Stelele sunt foarte aproape de Pământ. -;Eclipsa de Soare apare când Luna acoperă Soarele. +;Astronauții plutesc în stația spațială. +'));
  x('4-stiinte-transformari', da('Sarea dizolvată în apă nu se mai vede, dar apa devine sărată. +;Filtrarea separă nisipul de apă. +;Coacerea prăjiturii este o transformare reversibilă. -;Lumânarea topită se poate întări din nou. +;Fierul ruginit poate redeveni fier strălucitor doar cu apă. -;Apa care fierbe se transformă în vapori. +;Laptele lăsat mult la cald se acrește. +;Zahărul se dizolvă mai repede în apă caldă. +;Cernerea separă bucăți de mărimi diferite. +;Lutul ars în cuptor devine din nou lut moale în apă. -'));
  x('4-istorie-dacii', [
    ['Cine a fost regele dac din vremea primului război cu romanii?', 'Decebal', 'Burebista|Traian|Deceneu', '⚔️'], ['Unde se aflau cele mai importante cetăți dacice?', 'în Munții Orăștiei', 'în Delta Dunării|la Marea Neagră|în Câmpia Română', '🏔️'],
    ['Ce făceau dacii cu aurul și argintul?', 'făceau podoabe și monede', 'nu le foloseau|le aruncau|construiau case', '💍'], ['Cum se numea sanctuarul dacic de la Sarmizegetusa?', 'Sanctuarul Mare (Rotund)', 'Columna|Colosseumul|Turnul Chindiei', '🪨'],
    ['Cum se numesc vasele de lut făcute de daci?', 'ceramică dacică', 'porțelan chinezesc|sticlă|plastic', '🏺'], ['Ce înseamnă că dacii erau politeiști sau credeau în Zamolxis?', 'aveau credințe religioase proprii', 'nu credeau în nimic|erau romani|erau greci', '🙏'],
    ['Cine a scris despre geți că sunt „cei mai viteji și mai drepți dintre traci”?', 'Herodot', 'Traian|Burebista|Ovidiu', '📜'], ['Ce s-a întâmplat cu Decebal la sfârșitul războiului din 106?', 'a preferat să moară decât să fie prins', 'a devenit împărat|s-a mutat la Roma|a câștigat războiul', '🛡️'],
  ]);
  x('4-istorie-dacii', da('Dacii făceau parte din neamul tracilor. +;Burebista a trăit în secolul I î.Hr. +;Sarmizegetusa se afla în Câmpia Română. -;Dacii foloseau sabia curbată numită sica. +;Steagul dacilor era un vultur cu două capete. -;Decebal a fost un mare strateg. +'));
  x('4-istorie-romanii', da('Traian a construit un pod peste Dunăre. +;Romanii au adus în Dacia limba latină. +'));
  x('4-geografie-orientare', da('Nord-estul se află între nord și est. +;Dacă stai cu fața spre nord, estul e în dreapta. +;Dacă stai cu fața spre nord, vestul e în dreapta. -;Busola funcționează cu un ac magnetic. +;Dimineața, umbra noastră arată spre vest. +;Furnicarele sunt adesea pe partea de sud a copacilor. +'));
  x('4-geografie-harta', da('Pe o hartă, munții înalți sunt colorați cu maro închis. +;Linia albastră subțire reprezintă un drum. -;Pe scara 1:100, un centimetru pe hartă înseamnă 100 de centimetri în realitate. +;Un atlas este o carte cu hărți. +;Harta politică arată țările și granițele lor. +;Pe harta fizică se văd bine granițele județelor. -;Trandafirul vânturilor arată punctele cardinale. +;Planul unei camere se desenează văzut de sus. +'));
})();
