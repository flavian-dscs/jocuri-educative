/*
 * Mai multe exerciții la muzică, arte vizuale și dezvoltare personală.
 * Grupe, perechi și exerciții generate (note, durate, măsuri, modele), ca să nu se repete. Exerciții originale.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const S = L.sablon;
  const { pick, range, shuffle } = L.util;
  const x = (id, ...a) => L.extinde(id, ...a);
  const da = (lista) => S.adevarat(lista.split(';').map((r) => [r.replace(/\s*[+-]$/, '').trim(), r.trim().endsWith('+')]).filter((r) => r[0]));
  const mare = (s) => s[0].toUpperCase() + s.slice(1);

  // ============================================================ DEZVOLTARE PERSONALĂ
  const CALITATI = S.grupe({
    'calitate': 'sunt harnic;sunt prietenos;sunt răbdător;sunt curajos;sunt cinstit;sunt săritor;sunt politicos;sunt vesel;sunt atent;sunt ordonat;sunt generos;sunt curios să învăț;sunt punctual;sunt perseverent',
    'lucru de îmbunătățit': 'mă cert des;nu-mi strâng lucrurile;întârzii;renunț repede;vorbesc neîntrebat;mă supăr din nimic;uit să spun mulțumesc;nu-mi aștept rândul;nu ascult până la capăt;lucrez în grabă',
  }, { din: (v) => `„${mare(v)}” este o…`, care: (g) => (g === 'calitate' ? 'Care este o calitate?' : 'Care este un lucru pe care îl putem îmbunătăți?') });
  x('1-dezvoltare-eu', ...CALITATI);
  x('1-dezvoltare-eu', ...S.grupe({
    'sport și mișcare': 'înotul;fotbalul;dansul;mersul pe bicicletă;gimnastica',
    'artă și muzică': 'desenul;cântatul;pictura;cântatul la pian;modelajul',
    'natură și animale': 'grădinăritul;plimbările în pădure;îngrijirea unui cățel;observarea păsărilor',
    'cărți și știință': 'cititul poveștilor;experimentele;construcțiile din cuburi;privitul stelelor;rezolvarea ghicitorilor',
  }, { din: (v) => `Cui îi place ${v}, îi place…`, care: (g) => `Ce activitate ține de ${g}?` }));
  x('1-dezvoltare-eu', da('Fiecare copil este unic. +;Toți copiii trebuie să aibă aceleași pasiuni. -;Este în regulă să nu știi încă să faci ceva. +;Greșelile ne ajută să învățăm. +;Să-ți spui numele este primul pas când te prezinți. +;Un copil care are altă culoare preferată decât noi greșește. -;Putem avea mai multe calități. +;Când exersăm, devenim mai buni. +'));

  const EMOTII = S.grupe({
    'bucurie': 'primești un cadou drag;vine vacanța;te joci cu prietenii;bunicii vin în vizită;ai reușit un desen frumos;câștigi un joc',
    'tristețe': 'pleacă un prieten departe;ți s-a pierdut jucăria preferată;e bolnav cățelul;nu ai fost invitat la joacă;se termină vacanța',
    'frică': 'auzi tunete puternice;te-ai pierdut în magazin;vezi un câine mare care latră;e întuneric în cameră;urmează o vizită la dentist',
    'furie': 'cineva îți strică intenționat jocul;un coleg te împinge;cineva râde de tine;fratele îți ia jucăria fără să ceară;cineva trișează la joc',
  }, { din: (v) => `Ce emoție simți, probabil, când ${v}?`, care: (g) => `Când simți, probabil, ${g}?`, intrebareIntrus: 'Care situație aduce o altă emoție decât celelalte?' });
  x('1-dezvoltare-emotii-de-baza', ...EMOTII);
  x('1-dezvoltare-emotii-de-baza', ...S.perechi('😀=bucurie=😀;😢=tristețe=😢;😨=frică=😨;😠=furie=😠;😲=surpriză=😲', () => 'Ce emoție arată fața?', null));
  x('1-dezvoltare-emotii-de-baza', da('Toate emoțiile sunt firești. +;Când suntem furioși, e bine să lovim. -;Respirația adâncă ne ajută să ne liniștim. +;E bine să spunem ce simțim. +;Băieții nu au voie să plângă. -;Un prieten trist are nevoie de o vorbă bună. +'));
  x('1-dezvoltare-familia-prietenii', ...S.grupe({
    'așa face un prieten bun': 'te ajută când ai nevoie;împarte jucăriile;te ascultă;își cere scuze când greșește;te încurajează;se bucură pentru tine;păstrează un secret frumos;te invită la joacă',
    'așa nu face un prieten bun': 'râde de tine;te lovește;îți ia lucrurile fără să ceară;te lasă singur la joacă;spune minciuni despre tine;trișează mereu',
  }, { din: (v) => `Un copil care ${v}…`, care: (g) => `Ce comportament se potrivește: ${g}?` }));
  x('1-dezvoltare-familia-prietenii', ...S.grupe({
    'pot face eu acasă': 'îmi strâng jucăriile;îmi fac patul;ud florile;pun masa;hrănesc pisica;îmi pun hainele în dulap;duc gunoiul la coș',
    'fac doar adulții': 'aprind aragazul;repară priza;conduc mașina;urcă pe scara înaltă să schimbe becul;taie cu cuțitul mare;dau medicamente',
  }, { din: (v) => `Cine poate să facă asta acasă: „${v}”?`, care: (g) => `Ce treabă ${g}?` }));
  x('1-dezvoltare-familia-prietenii', ...S.perechi('mama mamei=bunica;fratele mamei=unchiul;sora tatălui=mătușa;copilul unchiului=vărul sau verișoara;părinții tatălui=bunicii', (a) => `Cine este ${a}?`, null));
  x('1-dezvoltare-reguli-clasa', ...S.grupe({
    'respectăm regulile': 'ridicăm mâna când vrem să vorbim;ascultăm când vorbește altcineva;ne așteptăm rândul;păstrăm curățenia în clasă;cerem voie înainte să luăm ceva;vorbim pe un ton potrivit;ne ajutăm colegii;venim la timp',
    'nu respectăm regulile': 'strigăm peste ceilalți;alergăm prin clasă;aruncăm hârtii pe jos;luăm lucrurile altora fără să cerem;ne batem joc de un coleg;mâncăm în timpul orei;întrerupem mereu',
  }, { din: (v) => `Când ${v}…`, care: (g) => `Ce facem când ${g}?` }));
  x('1-dezvoltare-reguli-clasa', ...S.perechi('cerem ceva=„Te rog!”;primim ceva=„Mulțumesc!”;greșim față de cineva=„Îmi pare rău!”;intrăm în clasă dimineața=„Bună dimineața!”;plecăm acasă=„La revedere!”;vrem să trecem printre colegi=„Mă scuzați!”;cineva strănută=„Sănătate!”', (a) => `Ce spunem când ${a}?`, (b) => `Când spunem ${b}?`));

  const MESERII = S.perechi('învățătoarea=ne învață să citim și să scriem;medicul=are grijă de sănătatea noastră;brutarul=face pâinea;pompierul=stinge incendiile;poștașul=aduce scrisorile și coletele;polițistul=are grijă să se respecte legea;fermierul=cultivă plante și crește animale;bucătarul=gătește mâncarea;croitorul=coase haine;tâmplarul=face mobilă din lemn;zidarul=construiește case din cărămidă;medicul veterinar=îngrijește animalele bolnave;pilotul=conduce avionul;frizerul=tunde părul;mecanicul=repară mașinile;bibliotecara=împrumută cărți cititorilor;grădinarul=îngrijește florile și pomii;electricianul=repară instalația electrică;dentistul=îngrijește dinții;cofetarul=face prăjituri', (a) => `Ce face ${a}?`, (b) => `Cine ${b}?`);
  const UNELTE = S.perechi('foarfeca și pieptenele=frizerul;sapa și grebla=grădinarul;ferăstrăul și rindeaua=tâmplarul;stetoscopul=medicul;furtunul și scara=pompierul;mistria=zidarul;acul și mașina de cusut=croitorul;cheia franceză=mecanicul;făcăleţul și cuptorul=brutarul;tractorul=fermierul;șurubelnița de electrician=electricianul;cretă și tablă=învățătoarea', (a) => `Cine folosește ${a}?`, null);
  const LOCURI = S.grupe({
    'la spital': 'medicul;asistenta medicală;chirurgul',
    'la școală': 'învățătoarea;directorul;profesorul de sport',
    'la fermă': 'fermierul;ciobanul;tractoristul',
    'în atelier': 'tâmplarul;mecanicul;croitorul',
    'la brutărie sau cofetărie': 'brutarul;cofetarul;vânzătoarea de pâine',
  }, { din: (v) => `Unde lucrează ${v}?`, care: (g) => `Cine lucrează ${g}?` });
  x('1-dezvoltare-meserii-1', ...MESERII); x('1-dezvoltare-meserii-1', ...UNELTE); x('1-dezvoltare-meserii-1', ...LOCURI);
  x('2-dezvoltare-meserii-2', ...MESERII); x('2-dezvoltare-meserii-2', ...UNELTE); x('2-dezvoltare-meserii-2', ...LOCURI);
  x('2-dezvoltare-calitati', ...CALITATI);
  x('2-dezvoltare-calitati', ...S.perechi('harnic=muncește cu plăcere;curajos=nu se lasă ușor speriat;răbdător=așteaptă liniștit;cinstit=spune adevărul;generos=împarte cu ceilalți;perseverent=nu renunță ușor;politicos=vorbește frumos cu toată lumea;ordonat=își ține lucrurile la locul lor;săritor=ajută fără să fie rugat;punctual=vine la timp;creativ=are idei noi;empatic=înțelege ce simt alții', (a) => `Ce face un copil ${a}?`, (b) => `Cum este un copil care ${b}?`));
  x('2-dezvoltare-emotii-2', ...EMOTII);
  x('2-dezvoltare-emotii-2', ...S.grupe({
    'surpriză': 'primești o vizită neașteptată;găsești un bilețel frumos în ghiozdan;vezi primul fulg de zăpadă',
    'mândrie': 'ai luat premiul la concurs;ai învățat singur să mergi pe bicicletă;ai terminat un puzzle greu',
    'rușine': 'ai uitat poezia la serbare;ai vărsat suc pe colegul tău;ai spus ceva greșit în fața clasei',
  }, { din: (v) => `Ce emoție simți, probabil, când ${v}?`, care: (g) => `Când simți, probabil, ${g}?` }));
  x('2-dezvoltare-emotii-2', ...S.perechi('furie=respir adânc și număr până la 10;tristețe=vorbesc cu cineva drag;frică=cer ajutorul unui adult de încredere;neliniște înainte de un test=mă pregătesc și respir liniștit;plictiseală=caut o activitate nouă', (a) => `Ce mă ajută când simt ${a}?`, (b) => `Când e bine să „${b}”?`));
  x('2-dezvoltare-organizare', ...S.grupe({
    'mă ajută să învăț': 'un birou ordonat;o pauză scurtă între teme;un program al zilei;somnul suficient;un pahar cu apă;lumina bună;telefonul pus deoparte;o listă cu ce am de făcut',
    'mă încurcă la învățat': 'televizorul pornit;jocurile pe telefon în timpul temei;un birou plin de jucării;oboseala;lucrul în grabă;amânarea temelor până seara târziu',
  }, { din: (v) => `${mare(v)}…`, care: (g) => `Ce ${g}?` }));
  x('2-dezvoltare-organizare', ...S.perechi('caietele=în ghiozdan, după orar;creioanele=în penar;hainele murdare=în coșul de rufe;jucăriile=în cutia de jucării;cărțile citite=pe raft;pantofii=în pantofar', (a) => `Unde punem ${a}?`, null));
  x('2-dezvoltare-organizare', (rng, recap, u) => {
    const h = range(14, 18, rng);
    const m = pick(rng, [0, 15, 30]);
    const d = pick(rng, [15, 20, 30, 45]);
    const t = h * 60 + m + d;
    const ora = (z) => `${Math.floor(z / 60)}:${String(z % 60).padStart(2, '0')}`;
    return u.exercitiu('', '', `Încep tema la ora ${ora(h * 60 + m)} și lucrez ${d} de minute. La ce oră termin?`, ora(t), [ora(t + 15), ora(t - 10), ora(t + 30)], rng, { visual: '⏰' });
  }, 60);

  // ============================================================ MUZICĂ
  x('1-muzica-sunete', ...S.grupe({
    'tare': 'tunetul;sirena pompierilor;toba mare;claxonul;artificiile;strigătul;lătratul unui câine mare',
    'încet': 'șoapta;foșnetul frunzelor;ticăitul ceasului;torsul pisicii;picurul de apă;pașii pe covor;respirația',
  }, { din: (v) => `Cum este sunetul: ${v}?`, care: (g) => `Ce sunet este ${g}?` }));
  x('1-muzica-sunete', ...S.grupe({
    'înalt (subțire)': 'ciripitul păsărelei;clopoțelul;fluierul;vocea unui copil mic;scârțâitul ușii',
    'jos (gros)': 'mugetul vacii;tobele mari;mormăitul ursului;vocea bunicului;motorul camionului',
  }, { din: (v) => `Cum este sunetul: ${v}?`, care: (g) => `Ce sunet este ${g}?` }));
  x('1-muzica-cantarea', ...S.grupe({
    'așa cântăm frumos': 'stăm drepți;respirăm liniștit pe nas;deschidem bine gura;ne ascultăm colegii;pornim toți odată;cântăm cu bucurie;articulăm clar cuvintele;privim spre dirijor',
    'așa nu e bine să cântăm': 'strigăm cât putem de tare;stăm cocoșați;mestecăm gumă;cântăm mai repede decât ceilalți;vorbim în timpul cântecului;ținem mâinile în buzunare și ne uităm pe geam',
  }, { din: (v) => `Când ${v}…`, care: (g) => `Ce facem ca să fie „${g}”?` }));
  x('1-muzica-cantarea', ...S.perechi('refrenul=partea care se repetă;strofa=un grup de versuri;solistul=cântă singur;corul=un grup care cântă împreună;dirijorul=conduce corul;melodia=șirul de sunete al cântecului;versurile=cuvintele cântecului;interpretul=cel care cântă', (a) => `Ce este ${a}?`, (b) => `Cum se numește ${b}?`));
  x('1-muzica-cantarea', da('Cântăm drepți, cu spatele drept. +;Strigatul face vocea mai frumoasă. -;Înainte de cântat ne încălzim vocea. +;În cor ne ascultăm unii pe alții. +;Apa ajută vocea. +;Când cântăm în cor, fiecare cântă cum vrea. -;Un cântec are melodie și versuri. +;Refrenul se cântă o singură dată. -'));
  // ritm: ta (o bătaie) și ti-ti (două sunete într-o bătaie)
  const RITM = (rng, u, n) => {
    const sir = Array.from({ length: n }, () => (rng() < 0.5 ? 'ta' : 'ti-ti'));
    const sunete = sir.reduce((a, s) => a + (s === 'ta' ? 1 : 2), 0);
    const tip = rng() < 0.5;
    return tip
      ? u.exercitiu('', '', `Câte bătăi din palme facem pentru „${sir.join(' ')}”?`, String(sunete), [sunete - 1, sunete + 1, n, sunete + 2].filter((y) => y > 0 && y !== sunete).map(String), rng, { visual: '👏', explicatie: '„ta” = o bătaie; „ti-ti” = două bătăi repezi.' })
      : u.exercitiu('', '', `Câte pătrimi (bătăi ale ritmului) durează „${sir.join(' ')}”?`, String(n), [n + 1, sunete === n ? n + 2 : sunete, n - 1].filter((y) => y > 0 && y !== n).map(String), rng, { visual: '🎵', explicatie: '„ta” și „ti-ti” durează fiecare o pătrime.' });
  };
  x('1-muzica-ritm-miscare', (rng, r, u) => RITM(rng, u, range(2, 4, rng)), 60);
  x('1-muzica-ritm-miscare', ...S.grupe({
    'repede, vioi': 'pe o horă veselă;pe o sârbă;pe o polcă;pe un cântec de joacă',
    'lin, încet': 'pe un cântec de leagăn;pe o muzică de relaxare;pe un vals lent',
    'cu pași egali, hotărâți': 'pe un marș;la defilare;pe muzica fanfarei',
  }, { din: (v) => `Cum ne mișcăm ${v}?`, care: (g) => `Când ne mișcăm ${g}?` }));
  x('2-muzica-durate', (rng, r, u) => RITM(rng, u, range(2, 4, rng)), 60);
  x('2-muzica-durate', (rng, r, u) => {
    const [n, c] = pick(rng, [[2, 'o doime'], [1, 'o pătrime'], [0.5, 'o optime']]);
    const cate = pick(rng, [2, 3, 4]);
    const tot = n * cate;
    const fmt = (z) => (z === 0.5 ? 'o jumătate' : String(z));
    return u.exercitiu('', '', `Câte pătrimi durează ${cate} note de câte ${c}?`, fmt(tot), [tot + 1, tot * 2, Math.max(0.5, tot - 1), cate].filter((y) => y !== tot).map(fmt), rng, { visual: '🎼', explicatie: `${c} durează ${fmt(n)} ${n === 1 ? 'pătrime' : 'pătrimi'}.` });
  }, 18);
  x('2-muzica-durate', ...S.perechi('pătrimea=ta;două optimi=ti-ti;doimea=ta-a;pauza de pătrime=sst (tăcem)', (a) => `Cum citim ritmic ${a}?`, (b) => `Ce durată citim „${b}”?`));
  x('2-muzica-durate', da('Pătrimea are capul plin și codiță. +;Doimea are capul gol și codiță. +;Optimea are un steguleț. +;Două optimi se unesc cu o bară. +;Pauza de pătrime înseamnă că batem din palme tare. -;Doimea ține cât două bătăi. +;Pătrimea ține cât o bătaie. +;Două optimi țin cât o doime. -;Ritmul este alcătuit din sunete lungi și scurte. +;Toate notele dintr-un cântec durează la fel. -'));
  x('2-muzica-durate', da('Pătrimea se citește „ta”. +;Două optimi se citesc „ti-ti”. +;Doimea durează cât o pătrime. -;O pauză înseamnă că tăcem. +;O pătrime durează cât două optimi. +;Optimea este mai lungă decât doimea. -'));
  x('2-muzica-tempo-nuante', ...S.grupe({
    'repede': 'un dans vesel;o polcă;o sârbă;un cântec de concurs;muzica de la o alergare',
    'rar': 'un cântec de leagăn;o doină;o muzică pentru somn;un cântec trist',
  }, { din: (v) => `Ce tempo are, de obicei, ${v}?`, care: (g) => `Ce se cântă, de obicei, ${g}?` }));
  x('2-muzica-tempo-nuante', ...S.grupe({
    'tare': 'un marș de paradă;imnul cântat pe stadion;o fanfară;un cântec de bucurie la final de serbare',
    'încet': 'un cântec de leagăn;o colindă cântată în șoaptă;o melodie la culcare;un cântec despre ploaia măruntă',
  }, { din: (v) => `Cum cântăm ${v}?`, care: (g) => `Ce cântăm ${g}?` }));
  x('2-muzica-tempo-nuante', ...S.perechi('tempo=cât de repede sau rar se cântă;nuanță=cât de tare sau încet se cântă;dirijor=conduce corul sau orchestra;cor=un grup care cântă împreună', (a) => `Ce înseamnă „${a}”?`, (b) => `Cum se numește ${b}?`));
  x('2-muzica-tempo-nuante', da('Cântecul de leagăn se cântă rar și încet. +;Marșul are pași egali. +;Tempoul arată cât de tare cântăm. -;Dirijorul arată cu mâinile cum să cântăm. +;Un dans vesel are tempo rar. -;Putem cânta același cântec mai repede sau mai rar. +'));
  x('2-muzica-colinde', ...S.grupe({
    'Crăciun': 'mersul cu colindul;mersul cu Steaua;bradul împodobit;venirea lui Moș Crăciun;Ajunul cu colaci',
    'Anul Nou': 'Plugușorul;Sorcova;Capra;Ursul;Semănatul',
    'Paște': 'ouăle roșii;cozonacul și pasca;ciocnitul ouălor;slujba de Înviere',
    '1 Martie': 'mărțișorul;Baba Dochia;primele flori de primăvară',
  }, { din: (v) => `De ce sărbătoare ține: ${v}?`, care: (g) => `Ce obicei ține de ${g}?`, intrebareIntrus: 'Care obicei ține de altă sărbătoare decât celelalte?' }));
  x('2-muzica-colinde', ...S.grupe({
    'colind de Crăciun': '„O, ce veste minunată!”;„Steaua sus răsare”;„Florile dalbe”;„Trei păstori”;„Moș Crăciun cu plete dalbe”',
    'urare de Anul Nou': '„Aho, aho, copii și frați”;„Sorcova, vesela”;„Anul nou cu bine”',
  }, { din: (v) => `Ce este ${v}?`, care: (g) => `Care este un ${g}?` }));
  x('2-muzica-colinde', da('Colindele se cântă de Crăciun. +;Plugușorul se face de Paște. -;Colindătorii primesc colaci și nuci. +;Sorcova este o urare de Anul Nou. +;Capra este un obicei de Anul Nou, cu dans și muzică. +;Mărțișorul se dăruiește iarna, în decembrie. -;Steaua este purtată de copii de Crăciun. +;Colindele sunt cântece triste de vară. -'));

  // instrumente
  const INSTR = S.grupe({
    'cu coarde': 'vioara;chitara;violoncelul;contrabasul;harpa;cobza;țambalul',
    'de suflat': 'flautul;trompeta;saxofonul;clarinetul;trombonul;naiul;fluierul;buciumul;tuba',
    'de percuție': 'toba;tamburina;xilofonul;triunghiul;talgerele;castanetele;maracasul',
    'cu clape': 'pianul;orga;sintetizatorul;acordeonul',
  }, { din: (v) => `Din ce familie face parte ${v}?`, care: (g) => `Care instrument este ${g}?`, intrebareIntrus: 'Care instrument nu face parte din aceeași familie?' });
  const CANTAT = S.perechi('vioara=cu arcușul, pe coarde;chitara=ciupind corzile;toba=lovind cu bețe sau cu palma;flautul=suflând;pianul=apăsând clapele;naiul=suflând peste tuburi;țambalul=lovind corzile cu ciocănele;acordeonul=apăsând clapele și mișcând burduful;trompeta=suflând în muștiuc;tamburina=scuturând-o sau lovind-o', (a) => `Cum se cântă la ${a}?`, null);
  const POZE = S.perechi('🎻=vioara=🎻;🎸=chitara=🎸;🥁=toba=🥁;🎹=pianul=🎹;🎺=trompeta=🎺;🪈=flautul=🪈;🎷=saxofonul=🎷;🪗=acordeonul=🪗;🪇=maracasul=🪇;🔔=clopoțelul=🔔', () => 'Ce instrument este acesta?', null);
  for (const id of ['1-muzica-instrumente-1', '2-muzica-instrumente-2']) { x(id, ...INSTR); x(id, ...CANTAT); x(id, ...POZE); }
  x('4-muzica-instrumente-populare', ...S.grupe({
    'instrument popular românesc': 'naiul;fluierul;buciumul;cobza;țambalul;cimpoiul;cavalul;drâmba;taragotul',
    'instrument de orchestră simfonică': 'violoncelul;harpa;oboiul;fagotul;trombonul;timpanul',
  }, { din: (v) => `${mare(v)} este…`, care: (g) => `Care este un ${g}?` }));
  x('4-muzica-instrumente-populare', ...S.perechi('naiul=tuburi de lungimi diferite, lipite;fluierul=un tub de lemn cu găuri;buciumul=un tub lung de lemn folosit de ciobani;cobza=un instrument cu coarde, cu burta rotunjită;țambalul=corzi lovite cu ciocănele;cimpoiul=un burduf de piele cu tuburi;drâmba=o lamă de metal ținută între dinți;cavalul=un fluier lung, cu sunet grav', (a) => `Cum arată ${a}?`, (b) => `Ce instrument are: ${b}?`));
  x('4-muzica-instrumente-populare', ...CANTAT);
  x('4-muzica-instrumente-populare', da('Gheorghe Zamfir a făcut naiul cunoscut în toată lumea. +;Buciumul este un instrument de percuție. -;Taraful este un grup de lăutari. +;Cimpoiul are un burduf. +;Țambalul se cântă cu arcușul. -;Fluierul se face adesea din lemn. +'));

  // note muzicale
  const NOTE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];
  const NOTE2 = ['do1', 're1', 'mi1', 'fa1', 'sol1', 'la1', 'si1', 'do2', 're2', 'mi2', 'fa2'];
  const LOC = ['pe o linie suplimentară, sub portativ', 'sub prima linie', 'pe linia 1', 'în spațiul 1', 'pe linia 2', 'în spațiul 2', 'pe linia 3', 'în spațiul 3', 'pe linia 4', 'în spațiul 4', 'pe linia 5'];
  x('3-muzica-notele', (rng, r, u) => {
    const i = range(0, 6, rng);
    const f = Math.floor(rng() * 5);
    const alt = (c) => NOTE.filter((n) => n !== c);
    if (f === 0) { const c = NOTE[(i + 1) % 7]; return u.exercitiu('', '', `Ce notă urmează după ${NOTE[i]} (urcând)?`, c, alt(c), rng, { visual: '🎵' }); }
    if (f === 1) { const c = NOTE[(i + 6) % 7]; return u.exercitiu('', '', `Ce notă este înainte de ${NOTE[i]}?`, c, alt(c), rng, { visual: '🎵' }); }
    if (f === 2 && i < 5) { const c = NOTE[i + 1]; return u.exercitiu('', '', `Ce notă se află între ${NOTE[i]} și ${NOTE[i + 2]}?`, c, alt(c), rng, { visual: '🎶' }); }
    if (f === 3) { const k = range(2, 4, rng); const c = NOTE[(i + k) % 7]; return u.exercitiu('', '', `Pornim de la ${NOTE[i]} și urcăm ${k} note. La ce notă ajungem?`, c, alt(c), rng, { visual: '🪜' }); }
    const j = (i + range(1, 6, rng)) % 7;
    const c = NOTE[Math.max(i, j)];
    return u.exercitiu('', '', `În gama do, care sunet este mai înalt: ${NOTE[i]} sau ${NOTE[j]}?`, c, [NOTE[Math.min(i, j)]], rng, { visual: '🎼' });
  }, 120);
  x('3-muzica-notele', da('Sunt șapte note muzicale. +;După nota si urmează din nou do, mai sus. +;Nota la este între sol și si. +;Nota fa vine după sol. -;Gama do pornește de la do și urcă până la do. +;Nota re este mai înaltă decât nota mi. -;Notele se citesc de la stânga la dreapta. +;Toate notele sună la fel de înalt. -'));
  x('3-muzica-notele', ...S.perechi('do=prima notă din gama do;re=a doua notă;mi=a treia notă;fa=a patra notă;sol=a cincea notă;la=a șasea notă;si=a șaptea notă', (a) => `Ce loc are nota ${a} în gamă?`, (b) => `Care este ${b} din gama do?`));
  x('3-muzica-portativul', (rng, r, u) => {
    const i = range(0, 10, rng);
    const f = Math.floor(rng() * 3);
    if (f === 0) return u.exercitiu('', '', `Unde se scrie nota ${NOTE2[i]} pe portativ (cheia sol)?`, LOC[i], LOC.filter((_, k) => k !== i), rng, { visual: '🎼' });
    if (f === 1) return u.exercitiu('', '', `Ce notă se scrie ${LOC[i]} (cheia sol)?`, NOTE2[i], NOTE2.filter((_, k) => k !== i), rng, { visual: '🎼' });
    const j = (i + range(1, 10, rng)) % 11;
    return u.exercitiu('', '', `Care notă se scrie mai sus pe portativ: ${NOTE2[i]} sau ${NOTE2[j]}?`, NOTE2[Math.max(i, j)], [NOTE2[Math.min(i, j)]], rng, { visual: '🎼' });
  }, 130);
  x('3-muzica-portativul', da('Portativul are 5 linii. +;Liniile portativului se numără de sus în jos. -;Cheia sol se scrie pornind de pe linia a 2-a. +;Notele se pot scrie pe linii și în spații. +;Portativul are 5 spații. -;Do1 se scrie pe o linie suplimentară. +'));
  // durate și măsuri
  const DUR = [['doime', 2], ['pătrime', 1], ['optime', 0.5], ['notă întreagă', 4]];
  const plural = { doime: 'doimi', pătrime: 'pătrimi', optime: 'optimi', 'notă întreagă': 'note întregi' };
  const fmt = (z) => (z === 0.5 ? 'o jumătate de pătrime' : z === 1 ? 'o pătrime' : `${String(z).replace('.', ',')} pătrimi`);
  const durate = (maxIdx) => (rng, r, u) => {
    const a = pick(rng, DUR.slice(0, maxIdx));
    const b = pick(rng, DUR.slice(0, maxIdx));
    const na = range(1, 3, rng);
    const nb = range(1, 2, rng);
    const tot = a[1] * na + b[1] * nb;
    const den = (n, d) => (n === 1 ? (d[0] === 'notă întreagă' ? 'o notă întreagă' : `o ${d[0]}`) : `${n} ${plural[d[0]]}`);
    return u.exercitiu('', '', `Cât durează împreună ${den(na, a)} și ${den(nb, b)}?`, fmt(tot), [tot + 1, tot + 0.5, Math.max(0.5, tot - 1), tot * 2].filter((y) => y !== tot).map(fmt), rng, { visual: '🎼', explicatie: 'Doimea = 2 pătrimi, pătrimea = 1, optimea = o jumătate de pătrime, nota întreagă = 4 pătrimi.' });
  };
  x('3-muzica-durate-3', durate(3), 60);
  x('3-muzica-durate-3', ...S.perechi('doimea=2 pătrimi;pătrimea=1 pătrime;două optimi=1 pătrime;patru optimi=o doime;două doimi=4 pătrimi', (a) => `Cât durează ${a}?`, null));
  x('3-muzica-durate-3', (rng, r, u) => RITM(rng, u, range(3, 4, rng)), 40);
  const masura = (timpi) => (rng, r, u) => {
    const f = Math.floor(rng() * 3);
    if (f === 0) { const m = range(2, 6, rng); return u.exercitiu('', '', `Câte pătrimi au ${m} măsuri de ${timpi}/4?`, String(m * timpi), [m * timpi + 1, m * (timpi === 2 ? 3 : 2), m + timpi, m * 4].filter((y) => y !== m * timpi).map(String), rng, { visual: '🎼' }); }
    if (f === 1) { const m = range(2, 6, rng); return u.exercitiu('', '', `Câte măsuri de ${timpi}/4 se fac din ${m * timpi} pătrimi?`, String(m), [m + 1, m - 1, m * timpi, m + 2].filter((y) => y > 0 && y !== m).map(String), rng, { visual: '🎼' }); }
    const are = pick(rng, timpi === 2 ? [['o pătrime', 1], ['două optimi', 1], ['o optime', 0.5]] : [['o pătrime', 1], ['o doime', 2], ['două pătrimi', 2], ['două optimi', 1]]);
    const rest = timpi - are[1];
    const nume = { 0.5: 'o optime', 1: 'o pătrime', 1.5: 'o pătrime și o optime', 2: 'o doime' }[rest];
    return u.exercitiu('', '', `O măsură de ${timpi}/4 are deja ${are[0]}. Ce mai încape ca să fie completă?`, nume, ['o pătrime', 'o doime', 'o optime', 'o notă întreagă', 'o pătrime și o optime'].filter((y) => y !== nume), rng, { visual: '🎼' });
  };
  x('3-muzica-masura', masura(2), 30);
  x('3-muzica-masura', ...S.perechi('2/4=două pătrimi;3/4=trei pătrimi;4/4=patru pătrimi', (a) => `Câte pătrimi încap într-o măsură de ${a}?`, (b) => `Ce măsură are ${b}?`));
  x('3-muzica-masura', ...S.grupe({ 'în doi timpi (2/4)': 'marșul;polka;sârba;hora de mână;cântecele de joc vioi', 'în trei timpi (3/4)': 'valsul;cântecele de leagăn legănate;menuetul' }, { din: (v) => `Cum numărăm la ${v}?`, care: (g) => `Ce se cântă ${g}?` }));
  x('3-muzica-masura', da('Măsura arată câți timpi se repetă la rând. +;Fracția 2/4 se scrie la începutul portativului. +;Bara simplă de măsură se trage de-a curmezișul portativului. +;Într-o măsură de 2/4 încap patru pătrimi. -;Două optimi și o pătrime umplu o măsură de 2/4. +;Marșul se numără „unu-doi, unu-doi”. +;Timpul accentuat este ultimul din măsură. -;O pauză de pătrime ocupă un timp. +;Fiecare măsură dintr-un cântec în 2/4 are aceeași durată. +;Bara dublă se pune la începutul cântecului. -'));
  x('3-muzica-masura', durate(3), 40);
  x('3-muzica-masura', da('Măsura de 2/4 are două pătrimi. +;Prima bătaie din măsură este mai accentuată. +;Bara de măsură desparte măsurile. +;Hora se cântă de obicei în 3/4. -;Bara dublă arată sfârșitul cântecului. +;O doime umple exact o măsură de 2/4. +'));
  x('4-muzica-masura-3-4', masura(3), 30);
  x('4-muzica-masura-3-4', durate(4), 50);
  x('4-muzica-masura-3-4', da('Valsul se dansează în măsura de 3/4. +;Măsura de 3/4 are patru pătrimi. -;Nota întreagă durează patru pătrimi. +;Doimea cu punct durează trei pătrimi. +;În 3/4 numărăm „unu-doi-trei”. +;Nota întreagă încape într-o măsură de 3/4. -'));
  x('4-muzica-nuante', ...S.perechi('piano=încet;forte=tare;pianissimo=foarte încet;fortissimo=foarte tare;mezzoforte=potrivit de tare;crescendo=din ce în ce mai tare;decrescendo=din ce în ce mai încet;allegro=repede, vesel;andante=liniștit, ca la pas;adagio=rar, lent;presto=foarte repede;legato=legat;staccato=scurt, desprins;ritardando=încetinind', (a) => `Ce înseamnă „${a}”?`, (b) => `Ce termen înseamnă „${b}”?`));
  x('4-muzica-nuante', ...S.grupe({
    'nuanță (cât de tare)': 'piano;forte;pianissimo;fortissimo;mezzoforte;crescendo;decrescendo',
    'tempo (cât de repede)': 'allegro;andante;adagio;presto;moderato;ritardando',
    'mod de a cânta sunetele': 'legato;staccato',
  }, { din: (v) => `Ce arată termenul „${v}”?`, care: (g) => `Care termen arată ${g}?` }));
  x('4-muzica-muzica-romaneasca', ...S.perechi('„Rapsodia română”=George Enescu;„Poema română”=George Enescu;opera „Oedip”=George Enescu;„Balada” pentru vioară și pian=Ciprian Porumbescu;„Pe-al nostru steag e scris Unire”=Ciprian Porumbescu;opereta „Crai nou”=Ciprian Porumbescu;versurile imnului „Deșteaptă-te, române!”=Andrei Mureșanu;melodia imnului „Deșteaptă-te, române!”=Anton Pann;versurile „Horei Unirii”=Vasile Alecsandri;muzica „Horei Unirii”=Alexandru Flechtenmacher;„Hora staccato”=Grigoraș Dinicu', (a) => `Cine a creat ${a}?`, null));
  x('4-muzica-muzica-romaneasca', ...S.perechi('doina=cântec popular trist, liber;hora=dans în cerc, cu brațele prinse;sârba=dans popular foarte vioi;colindul=cântec de Crăciun;cântecul de leagăn=cântec liniștit pentru adormit copiii;bocetul=cântec trist de despărțire', (a) => `Ce este ${a}?`, (b) => `Cum se numește: ${b}?`));
  x('4-muzica-muzica-romaneasca', ...S.perechi('George Enescu=compozitor și violonist;Dinu Lipatti=pianist celebru;Maria Tănase=interpretă de muzică populară;Gheorghe Zamfir=naist cunoscut în toată lumea;Ciprian Porumbescu=compozitor, autorul „Baladei”', (a) => `Cine a fost ${a}?`, (b) => `Cine a fost ${b}?`));
  x('4-muzica-muzica-romaneasca', da('Festivalul „George Enescu” are loc la București. +;Ciprian Porumbescu a compus „Rapsodia română”. -;„Hora Unirii” se cântă de 24 ianuarie. +;Doina este un cântec popular românesc. +;Maria Tănase a fost o mare interpretă de muzică populară. +;George Enescu a fost și un mare violonist. +;Imnul României este „Hora Unirii”. -;Ziua Imnului Național este pe 29 iulie. +'));

  // ============================================================ ARTE VIZUALE
  x('1-arte-punct-linie', ...S.grupe({
    'dreaptă': 'marginea riglei;o rază de soare desenată;șina de tren;bețișorul;marginea mesei',
    'ondulată (valuri)': 'valurile mării;un șarpe care se târăște;dealurile în depărtare;o panglică în vânt',
    'frântă (zigzag)': 'fulgerul;dinții fierăstrăului;vârfurile munților desenați;coroana regelui',
    'curbă în spirală': 'cochilia melcului;acadeaua răsucită;un vârtej de apă;ghemul de lână',
    'punctată': 'urmele pașilor în zăpadă;linia de decupat;mărgelele înșirate;picăturile de ploaie una după alta',
  }, { din: (v) => `Ce fel de linie seamănă cu ${v}?`, care: (g) => `Ce seamănă cu o linie ${g}?` }));
  x('1-arte-punct-linie', ...S.perechi('verticală=ca un copac drept;orizontală=ca linia orizontului;oblică=ca un tobogan', (a) => `Cum este o linie ${a}?`, (b) => `Cum se numește linia care stă ${b}?`));
  x('1-arte-punct-linie', da('Punctul este cel mai mic semn grafic. +;Din multe puncte apropiate se face o linie. +;Linia ondulată seamănă cu valurile. +;Linia verticală stă culcată. -;Cu linii putem desena contururi. +;Fulgerul se desenează cu o linie dreaptă. -;Liniile pot fi groase sau subțiri. +;Linia orizontală este ca orizontul. +'));
  const CULOAREA = S.perechi('🍓=roșu=🍓;🍌=galben=🍌;🌊=albastru=🌊;🌿=verde=🌿;🍊=portocaliu=🍊;🍇=mov=🍇;🐷=roz=🐷;🐻=maro=🐻;🐘=gri=🐘;❄️=alb=❄️;🦓=alb și negru=🦓;🍅=roșu=🍅;🐤=galben=🐤;🐸=verde=🐸;🫐=albastru închis=🫐;🥕=portocaliu=🥕;🍆=mov=🍆;🌻=galben=🌻', () => 'Ce culoare are ce vezi?', null);
  x('1-arte-culori-primare', ...CULOAREA);
  x('1-arte-culori-primare', ...S.grupe({
    'culoare primară': 'roșu;galben;albastru',
    'nu este culoare primară': 'verde;mov;portocaliu;roz;maro;gri',
  }, { din: (v) => `Culoarea ${v} este…`, care: (g) => `Care este o ${g}?` }));
  x('1-arte-culori-primare', ...S.perechi('roșu=căpșuna, focul, macul;galben=soarele, banana, puiul;albastru=cerul senin, marea', (a) => `Ce lucruri au, de obicei, culoarea ${a}?`, (b) => `Ce culoare primară au ${b}?`));
  x('1-arte-culori-primare', da('Roșu, galben și albastru sunt culori primare. +;Verdele este culoare primară. -;Culorile primare nu se obțin din amestecuri. +;Spălăm pensula înainte de a lua altă culoare. +;Din culori primare obținem alte culori. +;Albul este culoare primară. -'));
  x('1-arte-hartie', ...S.perechi('decuparea=tăiem cu foarfeca pe contur;ruperea=rupem hârtia cu degetele;plierea=îndoim hârtia pe o linie;lipirea=unim bucăți cu lipici;origami=îndoim hârtia ca să facem figuri;colajul=lipim bucăți pe o foaie;quillingul=rulăm fâșii subțiri de hârtie', (a) => `Ce facem la ${a}?`, (b) => `Cum se numește când ${b}?`));
  x('1-arte-hartie', ...S.perechi('tăiem hârtia=foarfeca;lipim=lipiciul;măsurăm=rigla;desenăm conturul=creionul;ștergem o linie greșită=guma;facem găuri=perforatorul;prindem foile=capsatorul', (a) => `Ce folosim când ${a}?`, (b) => `La ce folosim ${b}?`));
  x('1-arte-hartie', ...S.grupe({
    'în siguranță': 'dăm foarfeca cu vârful spre noi;tăiem stând la masă;închidem lipiciul după folosire;strângem resturile la final;ne spălăm pe mâini după lipici',
    'periculos': 'alergăm cu foarfeca în mână;ne jucăm cu vârful foarfecii;tăiem lângă degetele colegului;punem lipici în gură;tăiem părul colegilor',
  }, { din: (v) => `Când ${v}, lucrăm…`, care: (g) => `Ce facem ${g === 'în siguranță' ? 'ca să lucrăm în siguranță' : 'și este periculos'}?` }));
  x('1-arte-hartie', da('Hârtia se poate recicla. +;Foarfeca se dă cu vârful spre colegul nostru. -;Origami se face fără foarfecă și fără lipici. +;Colajul se face din bucăți lipite. +;Lipiciul se pune cât mai mult, ca să curgă. -;Desenăm forma înainte s-o decupăm. +'));
  x('1-arte-modelaj', ...S.grupe({
    'se poate modela': 'plastilina;lutul;aluatul;pasta de modelaj;nisipul ud;ceara caldă',
    'nu se poate modela cu mâna': 'piatra;sticla;metalul;lemnul;creta;plasticul tare',
  }, { din: (v) => `${mare(v)}…`, care: (g) => `Ce material ${g}?` }));
  x('1-arte-modelaj', ...S.perechi('o bilă=rulăm plastilina în cerc, între palme;un sul=rulăm plastilina înainte și înapoi pe masă;o turtă=apăsăm bila cu palma;un con=rulăm bila mai mult la un capăt;un cub=apăsăm bila pe masă, din toate părțile', (a) => `Cum facem ${a}?`, (b) => `Ce formă obținem când ${b}?`));
  x('1-arte-modelaj', ...S.perechi('omul de zăpadă=două bile puse una peste alta;melcul=un sul rulat în spirală;șarpele=un sul lung;mărul=o bilă cu o codiță;ciuperca=un sul și o turtă deasupra;omida=mai multe bile mici lipite în șir;cuibul=o turtă cu marginile ridicate', (a) => `Cum modelăm ${a}?`, (b) => `Ce obținem din ${b}?`));
  x('1-arte-modelaj', da('Plastilina se înmoaie dacă o frământăm. +;Lutul se întărește dacă îl lăsăm să se usuce. +;Plastilina se mănâncă. -;După modelaj ne spălăm pe mâini. +;Piatra se modelează ușor cu degetele. -;Din aluat putem modela și apoi coace. +'));
  // amestec de culori
  const AMESTEC = [['roșu', 'galben', 'portocaliu'], ['galben', 'albastru', 'verde'], ['roșu', 'albastru', 'mov (violet)'], ['roșu', 'alb', 'roz'], ['negru', 'alb', 'gri'], ['albastru', 'alb', 'bleu (albastru deschis)'], ['roșu', 'verde', 'maro'], ['verde', 'alb', 'verde deschis'], ['roșu', 'negru', 'roșu închis (vișiniu)'], ['galben', 'alb', 'galben pai (deschis)']];
  x('2-arte-culori-secundare', (rng, r, u) => {
    const [a, b, c] = pick(rng, AMESTEC);
    const toate = AMESTEC.map((y) => y[2]);
    return rng() < 0.6
      ? u.exercitiu('', '', `Ce culoare obținem din ${rng() < 0.5 ? `${a} și ${b}` : `${b} și ${a}`}?`, c, toate.filter((y) => y !== c), rng, { visual: '🎨' })
      : u.exercitiu('', '', `Din ce culori obținem ${c}?`, `${a} + ${b}`, AMESTEC.filter((y) => y[2] !== c).map((y) => `${y[0]} + ${y[1]}`), rng, { visual: '🎨' });
  }, 30);
  x('2-arte-culori-secundare', ...CULOAREA);
  x('2-arte-culori-secundare', ...S.grupe({
    'culoare primară': 'roșu;galben;albastru',
    'culoare secundară': 'verde;portocaliu;mov',
    'nonculoare': 'alb;negru;gri',
  }, { din: (v) => `Ce este culoarea ${v}?`, care: (g) => `Care este o ${g}?` }));
  x('2-arte-culori-secundare', da('Verdele se obține din galben și albastru. +;Portocaliul se obține din roșu și albastru. -;Culorile secundare se obțin amestecând două primare. +;Albul face o culoare mai deschisă. +;Negrul face o culoare mai deschisă. -;Movul este o culoare secundară. +'));
  x('2-arte-forme', ...S.grupe({
    'plană (desenată, fără grosime)': 'desenul de pe foaie;o fotografie;un abțibild;o frunză desenată;umbra pe perete;un pătrat decupat din hârtie',
    'cu volum (o putem ține și învârti)': 'mingea;zarul;o figurină din plastilină;o cutie;un măr;o doză de suc;o vază',
  }, { din: (v) => `Ce formă are ${v}?`, care: (g) => `Ce are o formă ${g}?` }));
  x('2-arte-forme', ...S.grupe({
    'sferă': 'mingea;portocala;globul de Crăciun;bila',
    'cub': 'zarul;cubul de joacă;cubul de zahăr',
    'con': 'pălăria de clovn;cornetul de înghețată;conul de trafic',
    'cilindru': 'doza de suc;lumânarea;tubul de carton',
  }, { din: (v) => `Cu ce corp seamănă ${v}?`, care: (g) => `Ce obiect seamănă cu ${{ sferă: 'o sferă', cub: 'un cub', con: 'un con', cilindru: 'un cilindru' }[g]}?` }));
  x('2-arte-tehnici-2', ...S.perechi('dactilopictura=pictăm cu degetele;amprentarea=apăsăm pe hârtie un obiect înmuiat în culoare;colajul=lipim bucăți de hârtie sau material;mozaicul=lipim bucățele mici, una lângă alta;ștampilarea cu cartof=tăiem o formă în cartof și o apăsăm cu culoare;monotipia=îndoim foaia peste o pată de culoare udă;suflarea cu paiul=suflăm o pată de culoare cu un pai;stropirea=scuturăm o periuță cu vopsea deasupra foii;frotajul=frecăm creionul peste o foaie pusă pe o frunză', (a) => `Ce facem la ${a}?`, (b) => `Cum se numește tehnica în care ${b}?`));
  x('2-arte-tehnici-2', ...S.grupe({
    'amprentare': 'frunze înmuiate în culoare;un burete tăiat;o jumătate de măr;capace de sticle',
    'colaj': 'bucăți de hârtie colorată;fire de lână;bucăți de material textil;pagini din reviste vechi',
    'mozaic': 'coji de ouă colorate;semințe și boabe;pătrățele mici de hârtie;pietricele colorate',
  }, { din: (v) => `La ce tehnică folosim ${v}?`, care: (g) => `Ce folosim la ${g}?` }));
  x('2-arte-tehnici-2', da('La dactilopictură pictăm cu degetele. +;Monotipia dă o formă simetrică. +;Mozaicul se face cu o singură bucată mare. -;Purtăm șorț când pictăm. +;Frotajul copiază pe hârtie modelul unei frunze. +;La amprentare nu folosim culori. -'));
  x('2-arte-materiale-naturale', ...S.grupe({
    'material natural': 'frunzele;ghindele;castanele;conurile de brad;penele;scoicile;pietricelele;crenguțele;semințele;cojile de nucă',
    'material reciclabil': 'rolele de carton;dopurile de plastic;cutiile de ouă;sticlele de plastic;capacele;ziarele vechi;paharele de iaurt',
    'periculos, nu-l folosim': 'cioburile;cuiele ruginite;bateriile;acele;ciupercile necunoscute;sârma ascuțită',
  }, { din: (v) => `Ce sunt ${v} pentru lucrările noastre?`, care: (g) => `Ce este un ${g.startsWith('periculos') ? 'material periculos' : g}?`, intrebareIntrus: 'Care nu face parte din aceeași grupă?' }));
  x('2-arte-materiale-naturale', ...S.perechi('o rolă de carton=un binoclu;o cutie de ouă=o omidă;un con de brad=un arici;ghinde=niște omuleți;o sticlă de plastic tăiată=un ghiveci;dopuri de plastic=un mozaic;o cutie de pantofi=o căsuță pentru păpuși;castane și scobitori=animăluțe', (a) => `Ce putem face din ${a}?`, null));
  x('3-arte-calde-reci', ...S.grupe({
    'culoare caldă': 'roșu;portocaliu;galben;roz aprins;maro roșcat',
    'culoare rece': 'albastru;verde;violet;turcoaz;bleu',
    'nonculoare': 'alb;negru;gri',
  }, { din: (v) => `Ce fel de culoare este ${v}?`, care: (g) => `Care este o ${g}?` }));
  x('3-arte-calde-reci', ...S.grupe({
    'culori calde': 'un foc de tabără;un apus de soare;un deșert fierbinte;o pădure toamna;soarele de vară;o vatră cu jar',
    'culori reci': 'un peisaj de iarnă;marea adâncă;un ghețar;o noapte cu lună;o zi ploioasă;cerul de dimineață, iarna',
  }, { din: (v) => `Ce culori folosim ca să pictăm ${v}?`, care: (g) => `Ce pictăm mai ales cu ${g}?` }));
  x('3-arte-calde-reci', (rng, r, u) => {
    const c = pick(rng, ['roșu', 'albastru', 'verde', 'galben', 'mov', 'portocaliu', 'maro']);
    const alb = rng() < 0.5;
    return u.exercitiu('', '', `Ce se întâmplă cu ${c} dacă îi adăugăm puțin ${alb ? 'alb' : 'negru'}?`, `devine ${c} mai ${alb ? 'deschis' : 'închis'}`, [`devine ${c} mai ${alb ? 'închis' : 'deschis'}`, 'devine altă culoare primară', 'nu se schimbă deloc'], rng, { visual: '🎨' });
  }, 14);
  x('3-arte-calde-reci', da('Culorile calde ne duc cu gândul la foc și soare. +;Albastrul este o culoare caldă. -;Albul, negrul și griul sunt nonculori. +;Culorile reci ne amintesc de apă și gheață. +;Roșul este o culoare rece. -;Adăugând negru, culoarea devine mai închisă. +'));
  x('3-arte-compozitie', ...S.perechi('peisajul=o pictură cu natură;portretul=imaginea unei persoane;autoportretul=pictorul se pictează pe sine;natura statică=obiecte nemișcate, ca fructe și vase;marina=o pictură cu marea;compoziția abstractă=forme și culori, fără obiecte reale', (a) => `Ce este ${a}?`, (b) => `Cum se numește lucrarea care arată: ${b}?`));
  x('3-arte-compozitie', ...S.grupe({
    'în prim-plan (aproape, mai mare și mai jos)': 'casa de lângă noi;copacul mare din față;florile de lângă drum;copilul care se joacă în față;gardul din curte',
    'în fundal (departe, mai mic și mai sus)': 'munții de la orizont;cerul;soarele care apune;pădurea din depărtare;satul de pe deal',
  }, { din: (v) => `Unde desenăm ${v}?`, care: (g) => `Ce desenăm ${g.split(' (')[0]}?` }));
  x('3-arte-compozitie', ...S.grupe({
    'portret': 'chipul bunicii;fața unui prieten zâmbind;un copil cu pălărie',
    'peisaj': 'un munte cu brazi;o câmpie cu maci;un lac între dealuri',
    'natură statică': 'un vas cu flori pe masă;fructe într-un coș;o cană lângă o carte',
    'marină': 'marea cu valuri;o corabie pe mare;un far lângă țărm',
  }, { din: (v) => `Ce gen de lucrare este: ${v}?`, care: (g) => `Ce arată ${{ portret: 'un portret', peisaj: 'un peisaj', 'natură statică': 'o natură statică', marină: 'o marină' }[g]}?` }));
  x('3-arte-compozitie', da('Lucrurile apropiate se desenează mai mari. +;Fundalul este partea din fața tabloului. -;Un portret arată o persoană. +;Un peisaj arată natura. +;Natura statică arată animale în mișcare. -;Lucrurile îndepărtate par mai mici. +'));
  x('3-arte-tehnici-3', ...S.perechi('tempera=culori groase, care acoperă bine;acuarela=culori transparente, cu multă apă;pastelul=creioane moi care se estompează cu degetul;cărbunele=desen negru, care se întinde ușor;hașura=linii apropiate care umplu o suprafață;estomparea=întindem culoarea ca să devină mai moale;paleta=pe ea amestecăm culorile;șevaletul=suportul pe care stă tabloul', (a) => `Ce este ${a}?`, (b) => `Cum se numește: ${b}?`));
  x('3-arte-tehnici-3', ...S.grupe({
    'material uscat': 'creioanele colorate;pastelul;cărbunele;creionul grafit;creioanele cerate',
    'culori cu apă': 'acuarela;tempera;guașa;tușul colorat',
  }, { din: (v) => `${mare(v)} este un…`, care: (g) => `Care este un ${g === 'material uscat' ? 'material uscat' : 'material folosit cu apă'}?` }));
  x('3-arte-tehnici-3', ...S.perechi('pensula lată=suprafețe mari, ca cerul;pensula subțire=detalii mici, ca ochii;buretele=pete moi, ca norii;creionul=schița lucrării;radiera=ștergem liniile de ajutor', (a) => `La ce folosim ${a}?`, (b) => `Ce folosim pentru ${b}?`));
  x('3-arte-tehnici-3', da('Acuarela este transparentă. +;Tempera acoperă bine culoarea de dedesubt. +;Pastelul se poate estompa cu degetul. +;Hașura se face cu pete mari de culoare. -;Schița se face de obicei cu creionul. +;Acuarela se folosește fără apă. -'));
  x('3-arte-textile', ...S.grupe({
    'material textil': 'lâna;bumbacul;inul;mătasea;pâsla;catifeaua;denimul (blugii)',
    'nu este textil': 'hârtia;plasticul;lemnul;sticla;metalul;lutul',
  }, { din: (v) => `${mare(v)} este…`, care: (g) => `Care este ${g === 'material textil' ? 'un material textil' : 'un material care nu e textil'}?` }));
  x('3-arte-textile', ...S.perechi('acul=cusem;degetarul=ne protejăm degetul;foarfeca de croitorie=tăiem materialul;andrelele=tricotăm;croșeta=croșetăm;războiul de țesut=țesem;mașina de cusut=cusem repede;centimetrul de croitor=măsurăm', (a) => `La ce folosim ${a}?`, (b) => `Ce folosim când ${b}?`));
  x('3-arte-textile', ...S.grupe({
    'tricotat': 'un fular de lână;o căciulă;niște ciorapi de lână',
    'țesut': 'un covor;un ștergar;o pătură groasă',
    'cusut': 'un nasture pus la loc;o ie decorată;o batistă tivită',
  }, { din: (v) => `Cum se face ${v}?`, care: (g) => `Ce se face prin ${g}?` }));
  x('3-arte-textile', da('Lâna vine de la oi. +;Bumbacul este o plantă. +;Acul se lasă pe scaun după lucru. -;Degetarul ne apără degetul. +;Pâsla se face din lână presată. +;Mătasea naturală este făcută de viermi de mătase. +'));
  x('4-arte-artisti-romani', ...S.perechi('„Car cu boi”=Nicolae Grigorescu;„Atacul de la Smârdan”=Nicolae Grigorescu;„Coloana fără sfârșit”=Constantin Brâncuși;„Masa tăcerii”=Constantin Brâncuși;„Poarta sărutului”=Constantin Brâncuși;„Domnișoara Pogany”=Constantin Brâncuși;„Pasărea în văzduh”=Constantin Brâncuși;„Cumințenia pământului”=Constantin Brâncuși;„Hora Unirii la Craiova”=Theodor Aman;„Fetița pădurarului”=Nicolae Tonitza;„Anemone”=Ștefan Luchian;„Iarna la Barbizon”=Ion Andreescu;„Himera”=Dimitrie Paciurea', (a) => `Cine a creat ${a}?`, null));
  x('4-arte-artisti-romani', ...S.grupe({
    'pictor': 'Nicolae Grigorescu;Ștefan Luchian;Ion Andreescu;Nicolae Tonitza;Theodor Aman;Theodor Pallady;Corneliu Baba',
    'sculptor': 'Constantin Brâncuși;Dimitrie Paciurea;Ion Jalea;Ion Irimescu',
  }, { din: (v) => `Ce a fost ${v}?`, care: (g) => `Cine a fost ${g}?` }));
  x('4-arte-artisti-romani', ...S.perechi('pictorul=pictează tablouri;sculptorul=face statui;graficianul=desenează ilustrații;arhitectul=proiectează clădiri;ceramistul=lucrează lutul;fotograful=face fotografii artistice', (a) => `Ce face ${a}?`, (b) => `Cine ${b}?`));
  x('4-arte-artisti-romani', da('Brâncuși s-a născut la Hobița, în Gorj. +;„Coloana fără sfârșit” se află la Târgu Jiu. +;Grigorescu a pictat multe care cu boi și țărănci. +;Luchian a pictat mai ales flori. +;Brâncuși a fost un mare pictor de peisaje. -;Muzeul Național de Artă se află la București. +;Ansamblul de la Târgu Jiu are trei opere ale lui Brâncuși. +;Sculptura se face numai din hârtie. -'));
  x('4-arte-arta-populara', ...S.grupe({
    'olărit': 'oalele de lut;ulcioarele;străchinile pictate;cănile de lut',
    'țesut': 'covoarele;ștergarele;scoarțele;păturile de lână',
    'cusut': 'iile;cămășile bărbătești cu broderie;batistele brodate',
    'prelucrarea lemnului': 'porțile sculptate;lingurile de lemn;troițele;fusurile',
    'încondeiat': 'ouăle de Paști decorate cu ceară',
  }, { din: (v) => `Ce meșteșug face ${v}?`, care: (g) => `Ce lucruri se fac prin ${g}?`, intrebareIntrus: 'Care obiect se face prin alt meșteșug decât celelalte?' }));
  x('4-arte-arta-populara', ...S.perechi('Horezu=ceramică (olărit);Maramureș=porți de lemn sculptate;Bucovina=ouă încondeiate;Corund=ceramică;Bucovina (mănăstirile)=biserici pictate pe dinafară', (a) => `Pentru ce este cunoscut(ă) ${a}?`, null));
  x('4-arte-arta-populara', ...S.perechi('rombul=un motiv geometric cu patru laturi;spirala=o linie care se răsucește;brăduțul=un motiv ca un pom mic;pomul vieții=un copac cu ramuri simetrice;cârligul ciobanului=un motiv ca toiagul ciobanului;soarele=un cerc cu raze', (a) => `Cum arată motivul popular „${a}”?`, (b) => `Ce motiv popular arată ca ${b}?`));
  x('4-arte-arta-populara', da('Ceramica de Horezu este în patrimoniul UNESCO. +;Ia se poartă doar de bărbați. -;Ouăle se încondeiază cu ceară și chișiță. +;Porțile maramureșene sunt din piatră. -;Covoarele tradiționale se țes la război. +;Motivele populare se repetă ritmic. +;Ziua Universală a Iei este pe 24 iunie. +;Lutul nu se folosește în arta populară. -'));
  // modele care se repetă
  const SIMB = ['🔴', '🔵', '🟢', '🟡', '⭐', '🌸', '🍀', '🔺', '🟦', '❤️'];
  x('4-arte-simetrie-model', (rng, r, u) => {
    const [a, b, c] = shuffle(rng, SIMB);
    const tipar = pick(rng, [[a, b], [a, a, b], [a, b, c], [a, b, b], [a, b, c, b]]);
    const lung = tipar.length * 2 + range(0, tipar.length - 1, rng);
    const sir = Array.from({ length: lung }, (_, i) => tipar[i % tipar.length]);
    const urm = tipar[lung % tipar.length];
    return u.exercitiu('', '', 'Ce urmează în modelul decorativ?', urm, [a, b, c, pick(rng, SIMB)].filter((y) => y !== urm), rng, { visual: sir.join('') + '❓' });
  }, 200);
  x('4-arte-simetrie-model', ...S.grupe({
    'simetric': 'aripile fluturelui;fața omului;un avion văzut de sus;o stea cu cinci colțuri;o inimă;litera A;un fulg de nea;o frunză de tei',
    'nesimetric': 'litera F;cifra 7;o pată de cerneală la întâmplare;cochilia melcului;litera R;un nor oarecare',
  }, { din: (v) => `Este simetric(ă): ${v}?`, care: (g) => `Ce este ${g}?` }));
  x('4-arte-machete', (rng, r, u) => {
    const k = pick(rng, [10, 20, 50, 100]);
    const m = range(2, 20, rng);
    const cm = (m * 100) / k;
    const f = (z) => `${String(z).replace('.', ',')} cm`;
    return u.exercitiu('', '', `O machetă este de ${k} ori mai mică decât în realitate. O clădire are ${m} m. Cât de înaltă este clădirea din machetă?`, f(cm), [cm * 10, cm / 2, cm + 10, m].filter((y) => y !== cm).map(f), rng, { visual: '🏠', explicatie: `${m} m = ${m * 100} cm; ${m * 100} : ${k} = ${cm} cm.` });
  }, 70);
  x('4-arte-machete', ...S.grupe({
    'potrivit pentru machetă': 'cartonul;lipiciul;hârtia colorată;bețișoarele de lemn;dopurile;cutiile goale;plastilina',
    'nepotrivit sau periculos': 'cioburile de sticlă;cuiele ascuțite;bateriile;sârma ghimpată;chibriturile aprinse',
  }, { din: (v) => `${mare(v)} este…`, care: (g) => `Ce este ${g}?` }));
  x('4-arte-machete', ...S.perechi('1=facem schița (planul);2=alegem materialele;3=măsurăm și decupăm;4=asamblăm și lipim;5=decorăm și verificăm', (a) => `Ce facem la pasul ${a} când construim o machetă?`, (b) => `La al câtelea pas „${b}”?`));
})();
