/*
 * Mai multe exerciții la limba română: liste de cuvinte (ortografie), propoziții și mici texte
 * compuse la fiecare joc (personaje, loc, timp), ca întrebările să nu se repete. Exerciții originale.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const S = L.sablon;
  const { pick, range, shuffle, exercitiu } = L.util;
  const R = 'romana';
  const ex = (prompt, corect, gresite, rng, extra) => exercitiu(R, null, prompt, corect, gresite, rng, extra);
  const cuv = (t) => t.split(';').map((x) => x.trim()).filter(Boolean);
  const mare = (s) => s[0].toUpperCase() + s.slice(1);

  // ---------- Propoziții compuse: cine, ce face, unde, când
  const CINE = [['Ana', 'f'], ['Mihai', 'm'], ['Ioana', 'f'], ['Radu', 'm'], ['Maria', 'f'], ['Andrei', 'm'], ['Elena', 'f'], ['Matei', 'm'], ['Sofia', 'f'], ['Luca', 'm'], ['bunica', 'f'], ['bunicul', 'm'], ['Daria', 'f'], ['Tudor', 'm'], ['Bianca', 'f'], ['Vlad', 'm']];
  const FAPTE = ['a găsit un arici', 'a plantat un pom', 'a construit un om de zăpadă', 'a citit o carte despre dinozauri', 'a hrănit porumbeii', 'a pictat un curcubeu', 'a găsit un cățel rătăcit', 'a făcut o prăjitură cu mere', 'a reparat o bicicletă', 'a cules flori de câmp', 'a prins un fluture', 'a ajutat un bătrân să traverseze', 'a pierdut o minge', 'a învățat să înoate', 'a văzut o veveriță', 'a câștigat un concurs de desen'];
  const UNDE = ['în grădina bunicii', 'în parcul din cartier', 'la marginea pădurii', 'pe malul râului', 'în curtea școlii', 'la munte', 'la mare', 'în sat, la bunici', 'pe terenul de joacă', 'în livadă'];
  const CAND = ['Într-o dimineață de toamnă', 'Într-o zi de iarnă', 'Duminică după-amiază', 'Într-o seară de vară', 'Ieri', 'În vacanța de primăvară', 'Sâmbătă dimineață', 'Într-o zi ploioasă', 'La începutul lui mai', 'În ziua de Crăciun'];
  function intamplare(rng) {
    const [c, g] = pick(rng, CINE);
    const f = pick(rng, FAPTE);
    const u = pick(rng, UNDE);
    const t = pick(rng, CAND);
    return { c, g, f, u, t, text: `${t}, ${c} ${f} ${u}.` };
  }
  const altele = (rng, lista, bun, k = 3) => shuffle(rng, lista.filter((x) => x !== bun)).slice(0, k);

  // ---------- Clasa I: cuvântul
  const PROPOZITII = cuv('Ana are mere;Pisica doarme;Mama gătește supă;Copiii se joacă în parc;Câinele latră;Soarele strălucește pe cer;Bunicul citește ziarul;Eu merg la școală;Ploaia udă florile;Fluturele zboară;Tata repară mașina;Iepurașul mănâncă morcovi;Ionel desenează un cal;Vântul bate tare;Maria cântă frumos;Noi avem o minge roșie;Albina face miere;Fratele meu are șapte ani;Ursul doarme iarna;Elevii scriu în caiet;Bunica face clătite;Rața înoată pe lac;Luna luminează noaptea;Am primit o carte nouă');
  L.extinde('1-romana-cuvantul', (rng) => {
    const p = pick(rng, PROPOZITII);
    const w = p.split(' ');
    const f = Math.floor(rng() * 4);
    if (f === 0) return ex(`Câte cuvinte are propoziția „${p}.”?`, String(w.length), [w.length - 1, w.length + 1, w.length + 2].filter((x) => x > 0).map(String), rng, { explicatie: w.join(' · ') });
    if (f === 1) return ex(`Care este ultimul cuvânt din propoziția „${p}.”?`, w[w.length - 1], w.slice(0, -1).concat('punct'), rng);
    if (f === 2) return ex(`Care este primul cuvânt din propoziția „${p}.”?`, w[0], w.slice(1).concat('Eu'), rng);
    const i = range(1, w.length - 1, rng);
    return ex(`Ce cuvânt lipsește? „${w.map((x, j) => (j === i ? '…' : x)).join(' ')}.”`, w[i], altele(rng, PROPOZITII.flatMap((x) => x.split(' ').slice(1)), w[i]), rng);
  }, 90);
  L.extinde('1-romana-cuvantul', ...S.grupe({
    'un animal': 'iepure;vulpe;urs;pisică;cal;vacă;lup;veveriță;arici;cerb',
    'un fruct': 'măr;pară;prună;cireașă;caisă;banană;portocală;piersică;gutuie',
    'o legumă': 'morcov;cartof;ceapă;roșie;varză;ardei;castravete;dovleac',
    'un obiect din clasă': 'creion;caiet;tablă;bancă;riglă;penar;ghiozdan;manual',
  }, { din: (x) => `Ce denumește cuvântul „${x}”?`, care: (g) => `Care cuvânt denumește ${g}?` }));

  // ---------- Litera mare
  const PROPRII = cuv('Ioana;Mihai;București;Brașov;Dunărea;Carpați;România;Grivei;Azorel;Cluj;Iași;Timișoara;Olt;Mureș;Bucegi;Elena;Constanța;Marea Neagră;Suceava;Pufi;Bistrița;Andrei;Craiova;Siret;Prut');
  const COMUNE = cuv('munte;oraș;râu;câine;pisică;fată;băiat;școală;mare;țară;floare;carte;stradă;pădure;minge;copac;lac;sat');
  L.extinde('1-romana-litera-mare', (rng) => {
    const f = Math.floor(rng() * 3);
    const n = pick(rng, PROPRII);
    if (f === 0) return ex('Care cuvânt se scrie cu literă mare?', n, shuffle(rng, COMUNE).slice(0, 3), rng, { explicatie: 'Numele de persoane, de animale, de orașe, râuri, munți și țări se scriu cu literă mare.' });
    if (f === 1) {
      const c = pick(rng, COMUNE);
      return ex('Care cuvânt NU se scrie cu literă mare (în mijlocul propoziției)?', c, shuffle(rng, PROPRII).slice(0, 3), rng);
    }
    const [p] = pick(rng, CINE.filter((x) => /^[A-Z]/.test(x[0])));
    const oras = pick(rng, cuv('Brașov;Cluj;Iași;Sibiu;Oradea;Galați;Arad;Suceava;Craiova'));
    const v = pick(rng, ['merge la', 'locuiește în', 'pleacă spre', 'ajunge la']);
    const bun = `${p} ${v} ${oras}.`;
    return ex('Care propoziție este scrisă corect?', bun, [`${p.toLowerCase()} ${v} ${oras}.`, `${p} ${v} ${oras.toLowerCase()}.`, `${p.toLowerCase()} ${v} ${oras.toLowerCase()}.`], rng);
  }, 120);
  L.extinde('1-romana-litera-mare', [
    ['Cu ce literă începe orice propoziție?', 'literă mare', 'literă mică|cifră|semn de punctuație', '🔠'],
    ['De ce scriem „Grivei” cu literă mare?', 'este numele unui câine', 'este un animal|este primul cuvânt|este un cuvânt lung', '🐶'],
    ['De ce scriem „Dunărea” cu literă mare?', 'este numele unui râu (fluviu)', 'este un cuvânt lung|este o apă|e la începutul cărții', '🌊'],
    ['Cum scriem corect?', 'Am fost la bunici, în satul Rucăr.', 'am fost la bunici, în satul rucăr.|Am fost la Bunici, în satul rucăr.|am fost la bunici, în Satul Rucăr.', '🏡'],
  ]);

  // ---------- Grupuri de litere
  function grupuri(id, grupuri, cuvinte) {
    // cuvinte: „cuvânt=grup=indiciu”
    const lista = cuvinte.split(';').map((r) => r.split('=')).filter((r) => r[0]);
    for (const [w, g] of lista) if (!w.includes(g)) throw new Error(`${id}: „${w}” nu conține „${g}”`);
    L.extinde(id, (rng) => {
      const [w, g, ind] = pick(rng, lista);
      const i = w.indexOf(g);
      const f = Math.floor(rng() * 3);
      if (f === 0) return ex(`Ce grup de litere lipsește? „${w.slice(0, i)}_${w.slice(i + g.length)}”${ind ? ` (${ind})` : ''}`, g, grupuri.filter((x) => x !== g), rng, { explicatie: `Se scrie „${w}”.` });
      if (f === 1) return ex(`În ce cuvânt găsești grupul „${g}”?`, w, shuffle(rng, lista.filter((r) => !r[0].includes(g))).slice(0, 3).map((r) => r[0]), rng);
      const gresit = w.replace(g, g.length === 2 ? g[0] + 'h' + g[1] : g[0] + g.slice(2));
      const gresit2 = w.replace(g, g[0] === 'c' ? g.replace('c', 'g') : g.replace('g', 'c'));
      return ex(`Care cuvânt este scris corect?${ind ? ` (${ind})` : ''}`, w, [gresit, gresit2].filter((x) => x !== w), rng);
    }, lista.length * 3);
  }
  grupuri('1-romana-ce-ci-ge-gi', ['ce', 'ci', 'ge', 'gi'], 'cerc=ce=formă rotundă;cer=ce=deasupra noastră;ceas=ce=arată ora;ceapă=ce=legumă;cerneală=ce=cu ea scrie stiloul;cerb=ce=animal cu coarne;ceață=ce=nu se vede departe;cireașă=ci=fruct roșu;cinci=ci=un număr;cizme=ci=le purtăm iarna;ciorap=ci=îl punem în picior;ciocan=ci=unealtă;ciupercă=ci=crește în pădure;ciocolată=ci=dulce;cinci=ci=după patru;vecin=ci=locuiește lângă noi;dulce=ce=ca mierea;gem=ge=dulceață;ger=ge=frig mare;geantă=ge=în ea punem lucruri;genunchi=ge=la picior;geam=ge=fereastră;girafă=gi=gât lung;ginere=gi=soțul fiicei;gimnastică=gi=sport;fugi=gi=aleargă repede;mergi=gi=cuvânt de la „a merge”;magie=gi=ca la circ;legendă=ge=poveste din vechime;înger=ge=ființă cu aripi din povești;cină=ci=masa de seară;arici=ci=are ace');
  grupuri('1-romana-che-chi-ghe-ghi', ['che', 'chi', 'ghe', 'ghi'], 'cheie=che=deschide ușa;ureche=che=cu ea auzim;ochelari=che=ne ajută să vedem;cheltuială=che=bani dați;rechin=chi=pește mare;chitară=chi=instrument;chiflă=chi=pâine mică;chibrit=chi=aprinde focul;ochi=chi=vedem cu el;chioșc=chi=magazin mic;chirurg=chi=doctor care operează;urechi=chi=două la cap;ghete=ghe=încălțăminte;ghem=ghe=de lână;gheață=ghe=apă înghețată;ghepard=ghe=animal foarte rapid;ghețar=ghe=râu de gheață;unghie=ghi=crește pe deget;veghe=ghe=stăm treji;ghiozdan=ghi=pentru școală;ghindă=ghi=fructul stejarului;ghid=ghi=ne arată drumul;ghimpe=ghi=înțeapă;ghirlandă=ghi=decor pentru brad;ghicitoare=ghi=o întrebare isteață;perechi=chi=câte două;unghi=ghi=colț;mănunchi=chi=buchet mic;ghiveci=ghi=vas pentru flori;chec=che=prăjitură pufoasă;chenar=che=margine desenată;ghiocel=ghi=floare de primăvară;ghidon=ghi=îl ținem la bicicletă;chiuvetă=chi=în ea spălăm vasele;chibzuit=chi=care gândește bine');

  // ---------- Punctuația
  const ENUNT = cuv('Vrabia ciugulește firimituri;Școala are o curte mare;Ionuț merge cu bicicleta;Ceasul arată ora trei;Luna strălucește pe cer;Am un acvariu cu peștișori;Toamna cad frunzele;Bunicul are o livadă;Sora mea cântă la pian;Copiii fac un om de zăpadă;Mâine mergem la bunici;Afară plouă;Eu am un cățel;Pisica doarme pe canapea;Am terminat tema;Bunica face plăcinte;Ana citește o poveste;Trenul pleacă la ora opt;Florile au înflorit;Azi avem ora de sport;Fratele meu are o bicicletă;Iarna ninge mult');
  const INTREB = cuv('Unde e pisica;Cine vine cu noi;Ce ai mâncat azi;De ce e cerul albastru;Ai văzut mingea mea;Când începe vacanța;Cum se numește cățelul tău;Câte mere ai;Mergi la bunici;Îți place înghețata;Cum te numești;Unde ai pus ghiozdanul;Câți ani ai;Ce faci mâine;Când vine trenul;De ce plânge copilul;Cine a sunat la ușă;Vrei o înghețată;Ai terminat tema;Cât e ceasul;Unde locuiești;Ce culoare îți place');
  const EXCLAM = cuv('Ce floare frumoasă;Vai, am uitat cheile;Ce bine că ai venit;Hai, grăbește-te;Ce frig e afară;Bravo, echipă;Ce mult te-ai schimbat;Ura, am luat premiul;Uau, ce castel;Ce poveste minunată;Ce frumos e afară;Bravo, ai câștigat;Ura, a venit vacanța;Vai, ce surpriză;Ce mare e elefantul;Atenție, vine mașina;Ce bună e prăjitura;Hai la joacă;Ce tare mă bucur;Uite un curcubeu;Felicitări, ai reușit;Ce zăpadă mare');
  const SEMNE = [[ENUNT, '.', 'enunțiativă', 'Propoziția ne spune ceva: punem punct.'], [INTREB, '?', 'interogativă', 'Propoziția întreabă: punem semnul întrebării.'], [EXCLAM, '!', 'exclamativă', 'Propoziția arată bucurie, mirare sau un îndemn: punem semnul exclamării.']];
  L.extinde('1-romana-punctuatie-1', (rng) => {
    const [lista, semn, , e] = pick(rng, SEMNE);
    const p = pick(rng, lista);
    return ex(`Ce semn pui la sfârșit? „${p}_”`, semn, ['.', '?', '!'], rng, { explicatie: e });
  }, 72);
  L.extinde('1-romana-punctuatie-1', (rng) => {
    const [lista, semn, , e] = pick(rng, SEMNE);
    const p = pick(rng, lista);
    return ex('Care propoziție are semnul potrivit la sfârșit?', p + semn, ['.', '?', '!'].filter((x) => x !== semn).map((x) => p + x), rng, { explicatie: e });
  }, 66);
  L.extinde('1-romana-punctuatie-1', ...S.perechi('punctul (.)=la sfârșitul unei propoziții care spune ceva;semnul întrebării (?)=la sfârșitul unei întrebări;semnul exclamării (!)=la sfârșitul unei propoziții spuse cu bucurie, mirare sau îndemn', (a) => `Unde punem ${a}?`, (b) => `Ce semn punem ${b}?`, R));
  L.extinde('4-romana-tipuri-propozitii', (rng) => {
    const [lista, semn, tip] = pick(rng, SEMNE);
    const p = pick(rng, lista) + semn;
    return rng() < 0.6
      ? ex(`Ce fel de propoziție este „${p}” (după scopul comunicării sau intonație)?`, tip, ['enunțiativă', 'interogativă', 'exclamativă'], rng)
      : ex(`Care propoziție este ${tip}?`, p, SEMNE.filter((s) => s[2] !== tip).map((s) => pick(rng, s[0]) + s[1]), rng);
  }, 72);

  const OBIECTE = cuv('mere;pere;prune;creioane;caiete;cărți;mingi;flori;nuci;bomboane;cireșe;ouă;roșii;castraveți;baloane;timbre');
  L.extinde('2-romana-punctuatie-2', (rng) => {
    const f = Math.floor(rng() * 4);
    if (f === 0) {
      const [a, b, c] = shuffle(rng, OBIECTE);
      const [p] = pick(rng, CINE);
      return ex(`Ce semn punem între cuvintele din enumerare? „${mare(p)} a cumpărat ${a}_ ${b} și ${c}.”`, 'virgula (,)', ['punctul (.)', 'două puncte (:)', 'semnul întrebării (?)'], rng, { explicatie: 'Cuvintele dintr-o enumerare se despart prin virgulă.' });
    }
    if (f === 1) {
      const [n] = pick(rng, CINE.filter((x) => /^[A-Z]/.test(x[0])));
      const v = pick(rng, ['vino la masă', 'adu-mi cartea', 'închide fereastra', 'ai grijă', 'hai la joacă', 'spală-te pe mâini']);
      return ex('Unde punem virgula?', `${n}, ${v}!`, [`${n} ${v}!`, `${n} ${v.replace(' ', ', ')}!`, `, ${n} ${v}!`], rng, { explicatie: 'Numele celui strigat se desparte prin virgulă de restul propoziției.' });
    }
    if (f === 2) {
      const [n] = pick(rng, CINE);
      const v = pick(rng, ['a spus', 'a întrebat', 'a strigat', 'a răspuns']);
      return ex(`Ce semn punem după „${mare(n)} ${v}_” (înainte de vorbele personajului)?`, 'două puncte (:)', ['virgula (,)', 'punctul (.)', 'semnul exclamării (!)'], rng, { explicatie: 'Înaintea vorbelor cuiva punem două puncte, apoi linia de dialog pe rândul următor.' });
    }
    const [n] = pick(rng, CINE);
    return ex(`Ce semn punem la începutul replicii când vorbește ${n}?`, 'linia de dialog (–)', ['virgula (,)', 'cratima (-)', 'punctul (.)'], rng);
  }, 110);

  // ---------- Cuvinte: obiecte, însușiri, acțiuni
  L.extinde('2-romana-parti-vorbire-2', ...S.grupe({
    'un obiect sau o ființă': 'creion;masă;copil;floare;pisică;munte;carte;fereastră;pădure;soare;bunic;ghiozdan;pod;mașină',
    'o însușire': 'frumos;verde;înalt;rotund;harnic;dulce;rece;vesel;mic;albastru;rapid;moale;curajos;limpede',
    'o acțiune': 'aleargă;citește;scrie;cântă;doarme;zboară;înoată;desenează;mănâncă;râde;sare;construiește;plantează;ascultă',
  }, { din: (x) => `Ce arată cuvântul „${x}”?`, care: (g) => `Care cuvânt denumește ${g}?` }));

  // ---------- m înainte de p și b
  const MPB = cuv('ambulanță;tâmplar;umbrelă;câmpie;timbru;împreună;lampă;pompier;tampon;compunere;combină;imbold;bomboană;trambulină;împărăție;împodobit;îmbrăcăminte;îmbrățișare;tumbă;cimbru;plumb;ambalaj;tamburină;bambus;amprentă;rampă;pompă;trompetă;cumpără;cumpărături;sâmbătă;nimb;schimb;dumbravă;împărat;împăratul;campion;tobă;simbol;templu;umbră;lumbago;împachetat;împinge;împrumut;compas;comportare;câmpul;lumbric');
  const MPB_BUN = MPB.filter((w) => /m[pb]/.test(w));
  L.extinde('2-romana-m-inainte-de-p-b', (rng) => {
    const w = pick(rng, MPB_BUN);
    const i = w.search(/m[pb]/);
    return rng() < 0.5
      ? ex('Cum se scrie corect?', w, [w.slice(0, i) + 'n' + w.slice(i + 1)], rng, { explicatie: 'Înainte de „p” și „b” scriem „m”.' })
      : ex(`Ce literă lipsește? „${w.slice(0, i)}_${w.slice(i + 1)}”`, 'm', ['n'], rng, { explicatie: `Urmează „${w[i + 1]}”, deci scriem „m”: ${w}.` });
  }, 64);
  L.extinde('2-romana-m-inainte-de-p-b', cuv('înainte;înghețată;întâi;încet;înger;încălțăminte;întrebare;învățătoare').map((w) => [`Ce literă lipsește? „${w.replace('n', '_')}”`, 'n', 'm', '', 'Doar înainte de „p” și „b” scriem „m”; aici urmează altă literă, deci „n”.']));

  // ---------- â și î
  const AI = cuv('pâine;mână;câine;râu;mâine;cântec;fân;gând;lână;mâncare;vânt;câmp;frână;stâncă;tânăr;bătrân;român;pământ;sâmbătă;câine;ploaie de vânt;văr;înger;înalt;înot;îmbrăcat;întâi;încet;coborî;urî;hotărî;a târî;neîntrerupt;reîntâlnire;înțelept;înflorit;încălțat;îngheț;cuvânt;mormânt;cântar;câștig;mâner;pârâu;râmă;sârmă;tâmplă;vânător;zâmbet;mâță;strâmb;blând;flămând;îngust;însorit;încălzire;înapoi;înăuntru;doborî;reînnoit;neîncredere');
  const AI_OK = [...new Set(AI.filter((w) => /[âî]/.test(w) && !w.includes(' ')))];
  L.extinde('2-romana-a-i-din', (rng) => {
    const w = pick(rng, AI_OK);
    const i = w.search(/[âî]/);
    const lit = w[i];
    if (rng() < 0.5) return ex(`Ce literă lipsește? „${w.slice(0, i)}_${w.slice(i + 1)}”`, lit, ['â', 'î', 'a', 'i'].filter((x) => x !== lit), rng, { explicatie: lit === 'â' ? 'În interiorul cuvântului scriem „â”.' : i === 0 || w[i - 1] === 'e' ? 'La începutul cuvântului (sau după un prefix) scriem „î”.' : 'La sfârșitul cuvântului scriem „î”.' });
    const alt = w.slice(0, i) + (lit === 'â' ? 'î' : 'â') + w.slice(i + 1);
    return ex('Cum se scrie corect?', w, [alt, w.slice(0, i) + (lit === 'â' ? 'a' : 'i') + w.slice(i + 1)], rng);
  }, 70);
  L.extinde('2-romana-a-i-din', [
    ['Unde scriem „î”?', 'la începutul și la sfârșitul cuvântului', 'doar în mijlocul cuvântului|niciodată|după fiecare consoană', '🔤'],
    ['Unde scriem „â”?', 'în interiorul cuvântului', 'la începutul cuvântului|la sfârșitul cuvântului|doar în nume', '🔤'],
    ['De ce scriem „neîntrerupt” cu „î” în mijloc?', 'pentru că „întrerupt” începe cu „î”', 'pentru că e un cuvânt lung|din greșeală|pentru că e la plural', '🔤'],
  ]);

  // ---------- Texte și autori
  const OPERE = 'Capra cu trei iezi=Ion Creangă;Punguța cu doi bani=Ion Creangă;Ursul păcălit de vulpe=Ion Creangă;Amintiri din copilărie=Ion Creangă;Povestea porcului=Ion Creangă;Fata babei și fata moșneagului=Ion Creangă;Somnoroase păsărele=Mihai Eminescu;Revedere=Mihai Eminescu;Ce te legeni…=Mihai Eminescu;Zâna Zorilor=Ioan Slavici;Doi feți cu stea în frunte=Ioan Slavici;Prâslea cel voinic și merele de aur=Petre Ispirescu;Tinerețe fără bătrânețe și viață fără de moarte=Petre Ispirescu;Greuceanu=Petre Ispirescu;Căprioara=Emil Gârleanu;Puiul=I. Al. Brătescu-Voinești;Iarna pe uliță=George Coșbuc;Vestitorii primăverii=George Coșbuc;Zdreanță=Tudor Arghezi;Cățelușul șchiop=Elena Farago;Rățușca cea urâtă=Hans Christian Andersen;Crăiasa Zăpezii=Hans Christian Andersen;Fetița cu chibriturile=Hans Christian Andersen;Albă ca Zăpada=Frații Grimm;Hansel și Gretel=Frații Grimm;Motanul încălțat=Charles Perrault';
  const autori = S.perechi(OPERE, (a) => `Cine a scris „${a}”?`, null, R);
  const TIPURI = S.grupe({
    'text literar': 'o snoavă;un pastel (poezie despre natură);o doină;o poezie;un basm;o poveste;o fabulă;o ghicitoare;o legendă;o povestire',
    'text informativ (nonliterar)': 'meniul unui restaurant;un bilet de tren;regulamentul clasei;un dicționar;o rețetă;un afiș;o invitație;un articol din enciclopedie;un orar;instrucțiunile unui joc;eticheta unui produs;prognoza meteo;mersul trenurilor;un anunț',
  }, { din: (x) => `Ce fel de text este ${x}?`, care: (g) => `Care este un ${g}?`, intrus: false });
  L.extinde('2-romana-textul-2', ...autori);
  L.extinde('2-romana-textul-2', ...TIPURI);
  L.extinde('2-romana-textul-2', [
    ['Cum se numește persoana care spune povestea?', 'povestitorul (naratorul)', 'cititorul|ilustratorul|editorul', '📖'],
    ['Cine face desenele dintr-o carte?', 'ilustratorul', 'autorul|cititorul|tipograful', '🎨'],
    ['Cuvintele de la sfârșitul versurilor care sună la fel formează…', 'rima', 'titlul|strofa|dialogul', '🎵'],
    ['Ce are un basm, dar nu are o rețetă?', 'personaje și întâmplări imaginare', 'ingrediente|cantități|pași de lucru', '🧚'],
    ['Cu ce se termină de obicei un basm?', '„…și au trăit fericiți până la adânci bătrâneți.”', '„Ingrediente: făină, ouă.”|„Vremea va fi însorită.”|„Program: 9–17.”', '🏰'],
    ['În ce fel de text găsim „Ingrediente” și „Mod de preparare”?', 'în rețetă', 'în basm|în poezie|în ghicitoare', '🥞'],
    ['Ce este titlul unui text?', 'numele textului, scris deasupra lui', 'ultimul rând|numele cititorului|prima literă', '🏷️'],
    ['Unde găsim numele autorului într-o carte?', 'pe copertă, de obicei deasupra titlului', 'la mijlocul cărții|doar pe ultima pagină|nicăieri', '📕'],
    ['Ce este cuprinsul unei cărți?', 'lista textelor (capitolelor) cu paginile lor', 'desenul de pe copertă|prima poveste|numele editurii', '📑'],
    ['Câte versuri are o strofă de patru versuri?', '4', '2|3|8', '📜'],
    ['Ce text ne spune cum va fi vremea mâine?', 'prognoza meteo', 'basmul|poezia|ghicitoarea', '🌦️'],
    ['Ce text ne arată la ce oră pleacă trenul?', 'mersul trenurilor', 'fabula|legenda|poezia', '🚆'],
    ['Ce text are la sfârșit o învățătură (morală)?', 'fabula', 'rețeta|afișul|orarul', '🦊'],
    ['Ce text ne cere să ghicim ceva?', 'ghicitoarea', 'rețeta|invitația|orarul', '❓'],
    ['Ce text ne arată ce ore avem în fiecare zi?', 'orarul', 'poezia|basmul|felicitarea', '🗓️'],
    ['Ce text ne explică cum se joacă un joc?', 'instrucțiunile (regulile) jocului', 'basmul|poezia|felicitarea', '🎲'],
    ['Ce personaje întâlnim des în basme?', 'feți-frumoși, zmei și zâne', 'doar oameni obișnuiți|ingrediente|numere', '🐉'],
    ['Cum se numesc personajele care fac fapte bune?', 'personaje pozitive', 'personaje negative|cititori|autori', '😇'],
    ['Cum se numesc personajele care fac fapte rele?', 'personaje negative', 'personaje pozitive|eroi|ilustratori', '😈'],
    ['În ce text animalele vorbesc și ne învață ceva?', 'în fabulă', 'în rețetă|în orar|în afiș', '🐜'],
    ['Ce citim cu voce tare, cu intonație, la serbare?', 'o poezie', 'o etichetă|un orar|un bilet de tren', '🎤'],
  ]);
  L.extinde('3-romana-textul-narativ-3', ...autori);
  L.extinde('3-romana-textul-narativ-3', (rng) => {
    const t = intamplare(rng);
    const f = Math.floor(rng() * 4);
    if (f === 0) return ex(`„${t.text}” Cine este personajul?`, t.c, altele(rng, CINE.map((x) => x[0]), t.c), rng, { explicatie: 'Personajul răspunde la întrebarea „Cine?”.' });
    if (f === 1) return ex(`„${t.text}” Unde se petrece întâmplarea?`, t.u, altele(rng, UNDE, t.u), rng, { explicatie: 'Locul răspunde la întrebarea „Unde?”.' });
    if (f === 2) return ex(`„${t.text}” Când se petrece întâmplarea?`, t.t, altele(rng, CAND, t.t), rng, { explicatie: 'Timpul răspunde la întrebarea „Când?”.' });
    return ex(`„${t.text}” Ce a făcut personajul?`, t.f, altele(rng, FAPTE, t.f), rng, { explicatie: 'Acțiunea răspunde la întrebarea „Ce a făcut?”.' });
  }, 400);
  L.extinde('4-romana-planul-de-idei', (rng) => {
    const t = intamplare(rng);
    const idee = `${mare(t.c)} ${t.f} ${t.u}.`;
    const alte = [0, 1, 2].map(() => { const o = intamplare(rng); return `${mare(o.c === t.c ? t.c : o.c)} ${o.f === t.f ? pick(rng, FAPTE.filter((x) => x !== t.f)) : o.f} ${o.u}.`; });
    return ex(`Care este ideea principală a fragmentului: „${t.text} Toată ziua a fost ${t.g === 'f' ? 'bucuroasă' : 'bucuros'} și le-a povestit tuturor.”?`, idee, alte, rng, { explicatie: 'Ideea principală spune pe scurt cel mai important lucru: cine, ce a făcut și unde.' });
  }, 300);
  L.extinde('4-romana-planul-de-idei', [
    ['Ce este un fragment?', 'o parte din text care cuprinde o idee', 'un singur cuvânt|titlul textului|numele autorului', '📄'],
    ['În ce ordine scriem ideile principale în plan?', 'în ordinea întâmplărilor din text', 'în ordine alfabetică|de la cea mai scurtă la cea mai lungă|la întâmplare', '🔢'],
    ['Ce este planul dezvoltat de idei?', 'ideile principale, fiecare cu câteva idei secundare', 'doar titlul|lista personajelor|un desen', '📝'],
    ['Ce sunt ideile secundare?', 'amănunte care completează ideea principală', 'ideile cele mai importante|titlurile capitolelor|cuvintele noi', '🔍'],
    ['Ce facem după ce citim textul de două ori?', 'îl împărțim în fragmente', 'scriem rezumatul direct|desenăm|învățăm pe de rost', '✂️'],
    ['Rezumatul se scrie…', 'la persoana a III-a, pe scurt', 'cu dialog|în versuri|cu toate detaliile', '✍️'],
    ['Ce titlu potrivit poate avea o idee principală?', 'o propoziție scurtă care spune ce se întâmplă', 'un singur semn de punctuație|o listă de cuvinte noi|o întrebare fără răspuns', '🏷️'],
  ]);

  // ---------- Subiect și predicat
  const SP = [['Câinele', 'latră'], ['Pisica', 'toarce'], ['Elevii', 'citesc'], ['Bunica', 'tricotează'], ['Păsările', 'cântă'], ['Vântul', 'bate'], ['Copiii', 'aleargă'], ['Albinele', 'zumzăie'], ['Soarele', 'strălucește'], ['Ploaia', 'cade'], ['Fluturii', 'zboară'], ['Mama', 'gătește'], ['Tata', 'repară'], ['Trenul', 'pleacă'], ['Florile', 'înfloresc'], ['Ursul', 'doarme'], ['Ana', 'scrie'], ['Mihai', 'desenează'], ['Râul', 'curge'], ['Frunzele', 'cad']];
  const COMPL = ['în parc', 'dimineața', 'frumos', 'repede', 'în curte', 'liniștit', 'pe deal', 'toată ziua', 'cu bucurie', 'acum'];
  const mic = (x) => (/^(Ana|Mihai)$/.test(x) ? x : x.toLowerCase());
  L.extinde('4-romana-subiect-predicat', (rng) => {
    const [s, p] = pick(rng, SP);
    const c = rng() < 0.6 ? pick(rng, COMPL) : '';
    const invers = rng() < 0.25;
    const prop = invers ? `${mare(p)} ${mic(s)}${c ? ' ' + c : ''}.` : `${s} ${p}${c ? ' ' + c : ''}.`;
    const f = Math.floor(rng() * 3);
    if (f === 0) return ex(`Care este subiectul în „${prop}”?`, mic(s), [p, c || pick(rng, COMPL), mic(pick(rng, SP.filter((x) => x[0] !== s))[0])], rng, { explicatie: `Cine ${p}? — ${mic(s)}. Acesta este subiectul.` });
    if (f === 1) return ex(`Care este predicatul în „${prop}”?`, p, [mic(s), c || pick(rng, COMPL), pick(rng, SP.filter((x) => x[1] !== p))[1]], rng, { explicatie: `Ce face ${mic(s)}? — ${p}. Acesta este predicatul.` });
    return ex(`Ce fel de propoziție este „${prop}”?`, c ? 'dezvoltată' : 'simplă', [c ? 'simplă' : 'dezvoltată'], rng, { explicatie: c ? `„${c}” este o parte secundară, deci propoziția este dezvoltată.` : 'Are doar subiect și predicat, deci este simplă.' });
  }, 300);

  // ---------- Texte funcționale
  L.extinde('4-romana-texte-functionale', ...S.grupe({
    'felicitare': '„La mulți ani, bunico! Îți doresc multă sănătate!”;„Crăciun fericit și un an nou plin de bucurii!”;„Felicitări pentru premiul obținut la concurs!”;„Paște fericit, dragă familie!”;„Sărbători fericite, doamna învățătoare!”;„Mulți ani trăiască, dragă mamă!”;„Te felicit de ziua ta, prietene!”',
    'invitație': '„Te invit la ziua mea, sâmbătă, 12 mai, la ora 17, în parcul central.”;„Elevii clasei a IV-a vă invită la serbarea de sfârșit de an, vineri, la ora 10.”;„Vino la petrecerea de Halloween, joi, la ora 16, în sala de sport!”;„Vă invităm la expoziția de desene, luni, la ora 12, în holul școlii.”;„Ești invitat la nunta verișoarei mele, pe 3 iulie, la ora 18.”;„Vă așteptăm la piesa de teatru a clasei, marți, la ora 11, în sala mare.”',
    'bilet': '„Mamă, am plecat la antrenament. Mă întorc la 6. Radu”;„Ioana, cheia e sub preș. Tata”;„Am luat bicicleta. Vin la cină. Matei”;„Bunico, ți-am lăsat medicamentele pe masă. Ana”;„Tata, a sunat domnul Ionescu. Te caută mâine. Sofia”;„Frățioare, ți-am luat o pară din coș. Elena”',
    'scrisoare': '„Dragă Ioana, îți scriu din tabără. Aici e minunat…”;„Dragă bunicule, mi-e dor de tine și de livada ta…”;„Dragă prietene, am primit vestea că te-ai mutat…”;„Iubită mătușă, îți mulțumesc pentru cartea primită…”;„Dragă Moș Crăciun, anul acesta am fost cuminte…”;„Dragă verișoare, îți povestesc cum a fost la mare…”',
    'anunț': '„S-a pierdut un cățel alb în parcul central. Cine îl găsește să sune la 0700 000 000.”;„Biblioteca școlii este închisă luni.”;„Se caută elevi pentru corul școlii. Înscrieri la doamna profesoară de muzică.”;„Vând bicicletă pentru copii, aproape nouă.”;„Mâine, apa caldă va fi oprită între orele 8 și 12.”;„Concursul de șah are loc joi în sala 5.”',
  }, { din: (x) => `Ce fel de text este: ${x}?`, care: (g) => `Care text este ${{ bilet: 'un bilet', anunț: 'un anunț' }[g] || 'o ' + g}?`, intrebareIntrus: 'Care text nu este de același fel cu celelalte?' }));
  L.extinde('4-romana-texte-functionale', [
    ['Ce scriem pe plic, în dreapta jos?', 'numele și adresa destinatarului', 'numele nostru|data|o poezie', '✉️'],
    ['Cine este expeditorul unei scrisori?', 'cel care trimite scrisoarea', 'cel care o primește|poștașul|autorul unei cărți', '📮'],
    ['Cine este destinatarul?', 'cel care primește scrisoarea', 'cel care o scrie|poștașul|vecinul', '📬'],
    ['Ce formulă de încheiere se potrivește într-o scrisoare către bunici?', '„Vă îmbrățișez cu drag, nepoata voastră, Ana”', '„Cu stimă, directorul”|„Vând bicicletă”|„Ingrediente: ouă”', '💌'],
    ['Ce trebuie să aibă un anunț?', 'informația importantă, scurt și clar, și cum ne contactezi', 'o poveste lungă|versuri cu rimă|personaje imaginare', '📢'],
    ['Ce are în plus un e-mail față de o scrisoare pe hârtie?', 'adresa de e-mail și subiectul', 'timbru|plic|ștampilă', '📧'],
    ['De ce semnăm biletul?', 'ca să se știe cine l-a scris', 'ca să fie mai lung|ca să fie frumos|nu se semnează', '✍️'],
    ['Ce scriem pe o felicitare de ziua cuiva?', 'urări de bine', 'o rețetă|o listă de cumpărături|un anunț', '🎂'],
  ]);
})();
