/*
 * Banca de istorie, geografie și educație civică (clasele III–IV): evenimente cu ani, domnitori,
 * secole, județe și reședințe, munți, râuri, vecini, capitale europene, fapte și trăsături.
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  const { pick, sample, range, ex, gen } = B.u;

  const roman = (n) => {
    let s = '';
    for (const [v, c] of [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) (s += c), (n -= v);
    return s;
  };
  const secol = (an) => Math.floor((an - 1) / 100) + 1;

  // =================================================================== ISTORIE
  const I = 'istorie';
  // [an, eveniment, cine (opțional)]
  const EVENIMENTE = [
    [106, 'Dacia devine provincie romană', 'Traian'],
    [271, 'retragerea administrației romane din Dacia (retragerea aureliană)', 'Aurelian'],
    [1330, 'bătălia de la Posada', 'Basarab I'],
    [1395, 'bătălia de la Rovine', 'Mircea cel Bătrân'],
    [1456, 'apărarea Belgradului împotriva turcilor', 'Iancu de Hunedoara'],
    [1457, 'Ștefan cel Mare devine domn al Moldovei', 'Ștefan cel Mare'],
    [1462, 'atacul de noapte de la Târgoviște', 'Vlad Țepeș'],
    [1475, 'bătălia de la Vaslui', 'Ștefan cel Mare'],
    [1600, 'prima unire a Țării Românești, Transilvaniei și Moldovei', 'Mihai Viteazul'],
    [1859, 'Unirea Principatelor (Mica Unire)', 'Alexandru Ioan Cuza'],
    [1877, 'cucerirea Independenței României', 'Carol I'],
    [1918, 'Marea Unire', 'Regele Ferdinand'],
    [1989, 'Revoluția din decembrie', null],
    [2004, 'intrarea României în NATO', null],
    [2007, 'intrarea României în Uniunea Europeană', null],
  ];
  const ANI = EVENIMENTE.map((x) => x[0]);
  gen('is-an-eveniment', I, 'Evenimente și ani', [4], (rng) => {
    const [an, ev] = pick(rng, EVENIMENTE);
    return ex(I, 'Evenimente și ani', `În ce an a avut loc: ${ev}?`, an, sample(rng, ANI.filter((x) => x !== an), 3), rng, { visual: '📜', explicatie: `${ev}: anul ${an} (secolul ${roman(secol(an))}).` });
  }, ['4-istorie-voievozi', '4-istorie-uniri', '4-istorie-romanii']);
  gen('is-eveniment-an', I, 'Evenimente și ani', [4], (rng) => {
    const [an, ev] = pick(rng, EVENIMENTE);
    return ex(I, 'Evenimente și ani', `Ce s-a întâmplat în anul ${an}?`, ev, sample(rng, EVENIMENTE.filter((x) => x[0] !== an), 3).map((x) => x[1]), rng, { visual: '📜' });
  }, ['4-istorie-voievozi', '4-istorie-uniri']);
  gen('is-primul', I, 'Axa timpului', [4], (rng) => {
    const doua = sample(rng, EVENIMENTE, 2).sort((a, b) => a[0] - b[0]);
    const [x, y] = doua;
    return ex(I, 'Axa timpului', `Ce s-a întâmplat mai întâi?`, x[1], [y[1]], rng, { visual: '⏳', explicatie: `${x[1]} (${x[0]}) a fost înainte de ${y[1]} (${y[0]}).` });
  }, ['4-istorie-izvoare-timp']);
  gen('is-cine-eveniment', I, 'Personalități', [4], (rng) => {
    const cu = EVENIMENTE.filter((x) => x[2]);
    const [an, ev, cine] = pick(rng, cu);
    return ex(I, 'Personalități', `Cine este legat de acest eveniment: ${ev} (${an})?`, cine, sample(rng, [...new Set(cu.map((x) => x[2]))].filter((x) => x !== cine), 3), rng, { visual: '👑' });
  }, ['4-istorie-voievozi', '4-istorie-uniri', '4-istorie-dacii']);
  gen('is-secol', I, 'Secolul', [3, 4], (rng) => {
    const an = rng() < 0.4 ? pick(rng, ANI) : range(101, 2100, rng);
    const s = secol(an);
    return ex(I, 'Secolul', `În ce secol este anul ${an}?`, `secolul ${roman(s)}`, [s - 1, s + 1, s + 2, Math.floor(an / 100)].filter((x) => x > 0 && x !== s).map((x) => `secolul ${roman(x)}`), rng, {
      explicatie: `Secolul ${roman(s)} cuprinde anii ${(s - 1) * 100 + 1}–${s * 100}. Truc: tăiem ultimele două cifre și adunăm 1 (dacă nu se termină în 00).`,
    });
  }, ['4-istorie-izvoare-timp']);

  const PERSONAJE = [
    ['Burebista', 'primul mare rege care a unit triburile geto-dacilor'], ['Decebal', 'regele dac care a luptat împotriva lui Traian'],
    ['Traian', 'împăratul roman care a cucerit Dacia'], ['Basarab I', 'a câștigat lupta de la Posada'], ['Mircea cel Bătrân', 'domnitor al Țării Românești, a luptat la Rovine'],
    ['Iancu de Hunedoara', 'a apărat Belgradul de turci'], ['Ștefan cel Mare', 'domnitorul Moldovei care a construit multe mănăstiri, printre care Putna'],
    ['Vlad Țepeș', 'domnitor cunoscut pentru dreptatea aspră și atacul de noapte de la Târgoviște'], ['Mihai Viteazul', 'a realizat prima unire a celor trei țări române'],
    ['Alexandru Ioan Cuza', 'primul domnitor al Principatelor Unite'], ['Carol I', 'primul rege al României, în timpul căruia s-a câștigat Independența'],
    ['Regele Ferdinand și Regina Maria', 'conducătorii țării în anul Marii Uniri'], ['Constantin Brâncoveanu', 'domnitor al Țării Românești, a construit palate și biserici în stil „brâncovenesc”'],
  ];
  gen('is-personaje', I, 'Personalități', [4], (rng) => {
    const [n, f] = pick(rng, PERSONAJE);
    return rng() < 0.5
      ? ex(I, 'Personalități', `Cine a fost: ${f}?`, n, sample(rng, PERSONAJE.filter((x) => x[0] !== n).map((x) => x[0]), 3), rng, { visual: '👑' })
      : ex(I, 'Personalități', `Prin ce este cunoscut ${n}?`, f, sample(rng, PERSONAJE.filter((x) => x[0] !== n).map((x) => x[1]), 3), rng, { visual: '👑' });
  }, ['4-istorie-dacii', '4-istorie-voievozi', '4-istorie-uniri']);

  const IZVOARE = {
    'izvoare scrise': ['o cronică', 'o scrisoare veche', 'un document domnesc', 'o inscripție pe o piatră de mormânt', 'un jurnal vechi', 'un ziar vechi'],
    'izvoare nescrise (materiale)': ['o monedă veche', 'un vas de lut', 'o sabie', 'ruinele unei cetăți', 'o unealtă de piatră', 'o podoabă din aur'],
    'izvoare orale': ['o legendă povestită de bunici', 'un cântec popular vechi', 'o baladă', 'o amintire povestită'],
  };
  gen('is-izvoare', I, 'Izvoarele istorice', [4], (rng) => {
    const t = pick(rng, Object.keys(IZVOARE));
    return ex(I, 'Izvoarele istorice', `Ce fel de izvor istoric este ${pick(rng, IZVOARE[t])}?`, t, Object.keys(IZVOARE), rng, { visual: '🏺' });
  }, ['4-istorie-izvoare-timp']);

  const SARBATORI = [
    ['1 Decembrie', 'Ziua Națională a României'], ['24 Ianuarie', 'Ziua Unirii Principatelor'], ['1 Martie', 'Mărțișorul'], ['1 Iunie', 'Ziua Copilului'],
    ['9 Mai', 'Ziua Europei'], ['8 Martie', 'Ziua Femeii'], ['29 Iulie', 'Ziua Imnului Național'], ['26 Iunie', 'Ziua Drapelului Național'], ['25 Decembrie', 'Crăciunul'], ['5 Octombrie', 'Ziua Educației'],
  ];
  gen('is-sarbatori', I, 'Sărbători', [3, 4], (rng) => {
    const [d, n] = pick(rng, SARBATORI);
    return rng() < 0.5
      ? ex(I, 'Sărbători', `Ce sărbătorim pe ${d}?`, n, sample(rng, SARBATORI.filter((x) => x[0] !== d).map((x) => x[1]), 3), rng, { visual: '🎉' })
      : ex(I, 'Sărbători', `Când sărbătorim ${n}?`, d, sample(rng, SARBATORI.filter((x) => x[0] !== d).map((x) => x[0]), 3), rng, { visual: '📅' });
  }, ['4-istorie-familia-comunitatea', '4-istorie-uniri', '4-istorie-romania-azi']);

  // =================================================================== GEOGRAFIE
  const G = 'geografie';
  const JUDETE = `Alba:Alba Iulia|Argeș:Pitești|Bihor:Oradea|Bistrița-Năsăud:Bistrița|Caraș-Severin:Reșița|Cluj:Cluj-Napoca|Covasna:Sfântu Gheorghe|Dâmbovița:Târgoviște|Dolj:Craiova|Gorj:Târgu Jiu|Harghita:Miercurea Ciuc|Hunedoara:Deva|Ialomița:Slobozia|Ilfov:Buftea|Maramureș:Baia Mare|Mehedinți:Drobeta-Turnu Severin|Mureș:Târgu Mureș|Neamț:Piatra Neamț|Olt:Slatina|Prahova:Ploiești|Sălaj:Zalău|Teleorman:Alexandria|Timiș:Timișoara|Vâlcea:Râmnicu Vâlcea|Vrancea:Focșani`
    .split('|')
    .map((x) => x.split(':'));
  gen('ge-judet-resedinta', G, 'Județe și reședințe', [3, 4], (rng) => {
    const [j, r] = pick(rng, JUDETE);
    return rng() < 0.5
      ? ex(G, 'Județe și reședințe', `Care este reședința județului ${j}?`, r, sample(rng, JUDETE.filter((x) => x[0] !== j).map((x) => x[1]), 3), rng, { visual: '🏙️' })
      : ex(G, 'Județe și reședințe', `Orașul ${r} este reședința județului…`, j, sample(rng, JUDETE.filter((x) => x[0] !== j).map((x) => x[0]), 3), rng, { visual: '🗺️' });
  }, ['4-geografie-orase-romania']);

  const VARFURI = [['Moldoveanu', 2544, 'Munții Făgăraș'], ['Negoiu', 2535, 'Munții Făgăraș'], ['Parângul Mare', 2519, 'Munții Parâng'], ['Peleaga', 2509, 'Munții Retezat'], ['Omu', 2505, 'Munții Bucegi'], ['Pietrosul Rodnei', 2303, 'Munții Rodnei'], ['Toaca', 1904, 'Masivul Ceahlău'], ['Cucurbăta Mare', 1849, 'Munții Bihor (Apuseni)']];
  gen('ge-varfuri', G, 'Relieful României', [3, 4], (rng) => {
    const t = range(0, 2, rng);
    if (t === 0) {
      const [a, b] = sample(rng, VARFURI, 2);
      const mare = a[1] > b[1] ? a : b;
      return ex(G, 'Relieful României', `Care vârf este mai înalt: ${a[0]} sau ${b[0]}?`, mare[0], [a[0], b[0]], rng, { visual: '🏔️', explicatie: `${a[0]}: ${a[1]} m; ${b[0]}: ${b[1]} m.` });
    }
    const [v, , m] = pick(rng, VARFURI);
    if (t === 1) return ex(G, 'Relieful României', `În ce munți se află vârful ${v}?`, m, [...new Set(VARFURI.map((x) => x[2]))], rng, { visual: '⛰️' });
    return ex(G, 'Relieful României', `Care vârf se află în ${m}?`, v, VARFURI.filter((x) => x[2] !== m).map((x) => x[0]), rng, { visual: '⛰️' });
  }, ['4-geografie-relief-romania']);
  const CARPATI = {
    'Carpații Orientali': ['Munții Rodnei', 'Munții Călimani', 'Masivul Ceahlău', 'Munții Maramureșului', 'Munții Harghita'],
    'Carpații Meridionali': ['Munții Făgăraș', 'Munții Bucegi', 'Munții Retezat', 'Munții Parâng'],
    'Carpații Occidentali': ['Munții Apuseni', 'Munții Banatului', 'Munții Poiana Ruscă'],
  };
  gen('ge-carpati', G, 'Relieful României', [3, 4], (rng) => {
    const g = pick(rng, Object.keys(CARPATI));
    const m = pick(rng, CARPATI[g]);
    return ex(G, 'Relieful României', `Din ce grupă a Carpaților ${m.startsWith('Masivul') ? 'face' : 'fac'} parte ${m}?`, g, Object.keys(CARPATI), rng, { visual: '🏔️' });
  }, ['4-geografie-relief-romania']);
  const FORME = {
    munți: ['Carpații Meridionali', 'Munții Apuseni', 'Munții Rodnei', 'Munții Bucegi'],
    'dealuri și podișuri': ['Podișul Moldovei', 'Podișul Getic', 'Podișul Dobrogei', 'Subcarpații', 'Dealurile de Vest', 'Podișul Transilvaniei'],
    câmpii: ['Câmpia Română', 'Câmpia de Vest', 'Câmpia Bărăganului'],
    deltă: ['Delta Dunării'],
  };
  gen('ge-forme', G, 'Relieful României', [3, 4], (rng) => {
    const f = pick(rng, Object.keys(FORME));
    return ex(G, 'Relieful României', `Ce formă de relief este ${pick(rng, FORME[f])}?`, f, Object.keys(FORME), rng, {
      explicatie: { munți: 'Munții sunt cele mai înalte forme de relief (pe hartă: maro).', 'dealuri și podișuri': 'Dealurile și podișurile au înălțimi mijlocii (pe hartă: galben–portocaliu).', câmpii: 'Câmpiile sunt joase și netede (pe hartă: verde).', deltă: 'Delta s-a format din aluviunile aduse de Dunăre.' }[f],
    });
  }, ['4-geografie-relief-romania', '4-geografie-harta']);

  const RAURI = [
    ['Oltul', 'Dunăre'], ['Jiul', 'Dunăre'], ['Argeșul', 'Dunăre'], ['Ialomița', 'Dunăre'], ['Siretul', 'Dunăre'], ['Prutul', 'Dunăre'],
    ['Mureșul', 'Tisa'], ['Someșul', 'Tisa'], ['Dunărea', 'Marea Neagră'],
  ];
  gen('ge-rauri', G, 'Apele României', [3, 4], (rng) => {
    const [r, unde] = pick(rng, RAURI);
    return ex(G, 'Apele României', `Unde se varsă ${r}?`, unde === 'Dunăre' ? 'în Dunăre' : unde === 'Tisa' ? 'în Tisa' : 'în Marea Neagră', ['în Dunăre', 'în Tisa', 'în Marea Neagră', 'în Olt'], rng, { visual: '🏞️' });
  }, ['4-geografie-ape-romania']);
  const ORAS_RAU = [['Cluj-Napoca', 'Someșul Mic'], ['Iași', 'Bahlui'], ['Timișoara', 'Bega'], ['Sibiu', 'Cibin'], ['București', 'Dâmbovița'], ['Arad', 'Mureș'], ['Pitești', 'Argeș'], ['Oradea', 'Crișul Repede'], ['Galați', 'Dunărea'], ['Alba Iulia', 'Mureș'], ['Bacău', 'Bistrița']];
  gen('ge-oras-rau', G, 'Apele României', [3, 4], (rng) => {
    const [o, r] = pick(rng, ORAS_RAU);
    return ex(G, 'Apele României', `Ce râu trece prin orașul ${o}?`, r, sample(rng, [...new Set(ORAS_RAU.map((x) => x[1]))].filter((x) => x !== r), 3), rng, { visual: '🌉' });
  }, ['4-geografie-ape-romania', '4-geografie-orase-romania']);

  const VECINI = [['nord', 'Ucraina'], ['est, de-a lungul Prutului', 'Republica Moldova'], ['sud', 'Bulgaria'], ['sud-vest', 'Serbia'], ['vest', 'Ungaria']];
  gen('ge-vecini', G, 'Vecinii României', [3, 4], (rng) => {
    const [d, t] = pick(rng, VECINI);
    return ex(G, 'Vecinii României', `Ce țară se învecinează cu România la ${d}?`, t, VECINI.map((x) => x[1]), rng, { visual: '🧭', explicatie: 'Vecinii României: Ucraina (nord și est), Republica Moldova (est), Bulgaria (sud), Serbia (sud-vest), Ungaria (vest). La sud-est: Marea Neagră.' });
  }, ['4-geografie-europa']);
  const CAPITALE = `Franța:Paris|Germania:Berlin|Italia:Roma|Spania:Madrid|Portugalia:Lisabona|Regatul Unit:Londra|Grecia:Atena|Bulgaria:Sofia|Ungaria:Budapesta|Serbia:Belgrad|Ucraina:Kiev|Republica Moldova:Chișinău|Polonia:Varșovia|Austria:Viena|Cehia:Praga|Țările de Jos:Amsterdam|Belgia:Bruxelles|Suedia:Stockholm|Norvegia:Oslo|Danemarca:Copenhaga|Finlanda:Helsinki|Elveția:Berna|Irlanda:Dublin|Croația:Zagreb|Slovacia:Bratislava|România:București|Lituania:Vilnius|Letonia:Riga|Estonia:Tallinn|Slovenia:Ljubljana|Albania:Tirana|Macedonia de Nord:Skopje|Bosnia și Herțegovina:Sarajevo|Muntenegru:Podgorica|Belarus:Minsk|Islanda:Reykjavik|Malta:Valletta|Rusia:Moscova`
    .split('|')
    .map((x) => x.split(':'));
  gen('ge-capitale', G, 'Țări și capitale din Europa', [3, 4], (rng) => {
    const [t, c] = pick(rng, CAPITALE);
    return rng() < 0.5
      ? ex(G, 'Țări și capitale din Europa', `Care este capitala țării ${t}?`, c, sample(rng, CAPITALE.filter((x) => x[0] !== t).map((x) => x[1]), 3), rng, { visual: '🇪🇺' })
      : ex(G, 'Țări și capitale din Europa', `${c} este capitala țării…`, t, sample(rng, CAPITALE.filter((x) => x[0] !== t).map((x) => x[0]), 3), rng, { visual: '🗺️' });
  }, ['4-geografie-europa']);
  const DIRECTII = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-vest', 'vest', 'nord-vest'];
  gen('ge-directii', G, 'Orientarea', [3, 4], (rng) => {
    const i = range(0, 7, rng);
    if (rng() < 0.5) {
      const opus = DIRECTII[(i + 4) % 8];
      return ex(G, 'Orientarea', `Ce direcție este opusă direcției ${DIRECTII[i]}?`, opus, sample(rng, DIRECTII.filter((x) => x !== opus && x !== DIRECTII[i]), 3), rng, { visual: '🧭' });
    }
    const j = i % 2 === 0 ? i : i - 1;
    const intre = DIRECTII[(j + 1) % 8];
    return ex(G, 'Orientarea', `Ce direcție se află între ${DIRECTII[j]} și ${DIRECTII[(j + 2) % 8]}?`, intre, sample(rng, DIRECTII.filter((x) => x !== intre && x.includes('-')), 3), rng, { visual: '🧭' });
  }, ['4-geografie-orientare']);

  // =================================================================== EDUCAȚIE CIVICĂ
  const C = 'civica';
  const FAPTE = [
    ['Mihai îi spune doamnei că el a spart vaza, deși nu l-a văzut nimeni.', 'cinste'], ['Ana găsește un portofel și îl duce la secretariat.', 'cinste'],
    ['Radu își împarte sandvișul cu un coleg care și-a uitat gustarea.', 'generozitate'], ['Ioana donează jucăriile ei unor copii care nu au.', 'generozitate'],
    ['Elena își face temele în fiecare zi fără să i se spună.', 'responsabilitate'], ['Matei are grijă de câinele familiei: îl hrănește și îl plimbă.', 'responsabilitate'],
    ['Sofia îl salută pe vecin și îi ține ușa deschisă.', 'politețe'], ['Luca spune „mulțumesc” și „te rog”.', 'politețe'],
    ['Vlad îl apără pe un coleg mai mic de care râdeau alții.', 'curaj'], ['Daria intră prima în apă la lecția de înot, deși îi e frică.', 'curaj'],
    ['Andrei se joacă și cu un coleg nou, care vorbește altă limbă.', 'toleranță'], ['Irina ascultă și părerea colegilor, chiar dacă e diferită de a ei.', 'toleranță'],
    ['Tudor o ajută pe bunica să care sacoșele.', 'întrajutorare'], ['Bianca îi explică unui coleg exercițiul pe care nu l-a înțeles.', 'întrajutorare'],
    ['Maria vine la timp la fiecare oră.', 'punctualitate'], ['Ionuț lucrează cu sârg la proiect până îl termină.', 'hărnicie'],
    ['Petra udă florile din clasă în fiecare dimineață.', 'responsabilitate'], ['Cosmin îi dă înapoi vânzătoarei restul primit în plus.', 'cinste'],
    ['Alina își dă jumătate din banii de buzunar pentru un coleg bolnav.', 'generozitate'], ['Robert spune „bună dimineața” când intră în clasă.', 'politețe'],
    ['Paul intră primul în apă ca să salveze un cățel, cu ajutorul tatălui.', 'curaj'], ['Ilinca se împrietenește cu o colegă care are alte obiceiuri.', 'toleranță'],
    ['Echipa lui Dan îl ajută pe un coleg să-și termine macheta.', 'întrajutorare'], ['Ema se trezește singură ca să nu întârzie la școală.', 'punctualitate'],
    ['Bunicul lucrează toată ziua în grădină și nu se plânge.', 'hărnicie'], ['Carla spune „îmi cer scuze” când lovește pe cineva din greșeală.', 'politețe'],
    ['Sebi recunoaște că el a câștigat doar pentru că celălalt a alunecat.', 'cinste'], ['Ana Maria îl învață pe fratele mai mic să lege șireturile.', 'întrajutorare'],
  ];
  const TRASATURI = [...new Set(FAPTE.map((x) => x[1]))];
  // trăsături pe care aceeași faptă le-ar putea arăta la fel de bine: nu le punem ca variante greșite
  const APROPIATE = { cinste: ['curaj'], curaj: ['cinste'], responsabilitate: ['hărnicie', 'punctualitate'], hărnicie: ['responsabilitate'], punctualitate: ['responsabilitate'], generozitate: ['întrajutorare'], întrajutorare: ['generozitate'], toleranță: ['politețe'], politețe: ['toleranță'] };
  gen('ci-trasaturi', C, 'Trăsături morale', [3, 4], (rng) => {
    const [f, t] = pick(rng, FAPTE);
    return ex(C, 'Trăsături morale', `Ce trăsătură arată această faptă? ${f}`, t, sample(rng, TRASATURI.filter((x) => x !== t && !(APROPIATE[t] || []).includes(x)), 3), rng, { visual: '🤝' });
  }, ['3-civica-persoana', '3-civica-relatii']);
  const BUNE = ['ajuți un coleg la teme', 'îți ceri scuze când greșești', 'spui adevărul', 'păstrezi curată clasa', 'asculți când vorbește altcineva', 'saluți oamenii pe care îi cunoști', 'returnezi un lucru găsit', 'aștepți la rând', 'împarți jucăriile', 'ai grijă de animale', 'respecți regulile jocului', 'îi ajuți pe cei mai mici', 'închizi robinetul când nu folosești apa', 'stingi lumina când ieși din cameră', 'îi feliciți pe câștigători', 'îl asculți pe un prieten trist', 'pui cărțile la loc în bibliotecă', 'cedezi locul în autobuz unui bătrân'];
  const RELE = ['râzi de un coleg', 'iei lucrurile altuia fără să ceri voie', 'minți ca să scapi de pedeapsă', 'arunci gunoaie pe jos', 'întrerupi mereu pe ceilalți', 'strici lucrurile școlii', 'împingi la rând', 'copiezi la test', 'îl lași pe un coleg singur la greu', 'chinui animalele', 'trișezi la joc', 'vorbești urât', 'lași apa să curgă degeaba', 'scrii pe bănci', 'rupi florile din parc', 'te lauzi tot timpul', 'pârăști pe nedrept un coleg', 'lovești pe cineva când te enervezi'];
  gen('ci-fapte', C, 'Fapte bune și fapte rele', [3, 4], (rng) => {
    const bun = rng() < 0.6;
    return bun
      ? ex(C, 'Fapte bune și fapte rele', 'Care este o faptă bună?', pick(rng, BUNE), sample(rng, RELE, 3), rng, { visual: '👍' })
      : ex(C, 'Fapte bune și fapte rele', 'Care faptă NU este potrivită?', pick(rng, RELE), sample(rng, BUNE, 3), rng, { visual: '🙅' });
  }, ['3-civica-persoana', '3-civica-relatii']);
  const DREPTURI = ['să mergi la școală (educație)', 'să fii îngrijit când ești bolnav', 'să ai un nume și o cetățenie', 'să te joci și să te odihnești', 'să fii ascultat', 'să fii protejat de violență', 'să trăiești într-o familie', 'să ai o locuință', 'să ai hrană și haine', 'să-ți spui părerea', 'să fii tratat la fel ca ceilalți copii'];
  const INDATORIRI = ['să înveți', 'să respecți regulile școlii', 'să-i respecți pe ceilalți', 'să ai grijă de lucrurile tale și ale școlii', 'să-ți ajuți familia', 'să respecți drepturile celorlalți', 'să păstrezi curat mediul', 'să vii la timp la școală', 'să-ți faci temele', 'să-i asculți pe părinți și pe profesori', 'să respecți legile'];
  gen('ci-drepturi', C, 'Drepturi și îndatoriri', [3, 4], (rng) => {
    const d = rng() < 0.5;
    const x = pick(rng, d ? DREPTURI : INDATORIRI);
    return ex(C, 'Drepturi și îndatoriri', `Ce este pentru un copil: „${x}”?`, d ? 'un drept' : 'o îndatorire', ['un drept', 'o îndatorire'], rng, { visual: d ? '🛡️' : '📋', explicatie: 'Drepturile ne protejează; îndatoririle sunt lucrurile pe care trebuie să le facem noi.' });
  }, ['4-civica-drepturi']);
  const GRUPURI = [['părinții, frații și bunicii', 'familia'], ['elevii și învățătorul unei clase', 'colectivul clasei'], ['jucătorii care joacă împreună fotbal', 'echipa'], ['oamenii care locuiesc în același sat sau oraș', 'comunitatea locală'], ['copiii care se întâlnesc des și se joacă împreună', 'grupul de prieteni'], ['toți cetățenii României', 'poporul român'], ['copiii care cântă împreună la serbări', 'corul'], ['elevii care merg împreună în excursie cu clasa', 'grupul de excursie'], ['muzicienii care cântă împreună la instrumente', 'orchestra'], ['copiii dintr-o școală', 'comunitatea școlii']];
  gen('ci-grupuri', C, 'Grupurile', [3, 4], (rng) => {
    const [cine, g] = pick(rng, GRUPURI);
    return ex(C, 'Grupurile', `Ce grup formează ${cine}?`, g, sample(rng, GRUPURI.filter((x) => x[1] !== g).map((x) => x[1]), 3), rng, { visual: '👥' });
  }, ['4-civica-grupuri']);

  // ---------- Geografie: regiuni, Europa, România ----------
  const REGIUNI = [['Cluj-Napoca', 'Transilvania'], ['Brașov', 'Transilvania'], ['Sibiu', 'Transilvania'], ['Alba Iulia', 'Transilvania'], ['Sighișoara', 'Transilvania'],
    ['Iași', 'Moldova'], ['Bacău', 'Moldova'], ['Galați', 'Moldova'], ['Vaslui', 'Moldova'], ['Botoșani', 'Moldova'], ['Craiova', 'Oltenia'], ['Târgu Jiu', 'Oltenia'], ['Drobeta-Turnu Severin', 'Oltenia'],
    ['Timișoara', 'Banat'], ['Reșița', 'Banat'], ['Lugoj', 'Banat'], ['Constanța', 'Dobrogea'], ['Tulcea', 'Dobrogea'], ['Mangalia', 'Dobrogea'], ['Ploiești', 'Muntenia'], ['Pitești', 'Muntenia'], ['Buzău', 'Muntenia'], ['Brăila', 'Muntenia'],
    ['Oradea', 'Crișana'], ['Baia Mare', 'Maramureș'], ['Sighetu Marmației', 'Maramureș'], ['Suceava', 'Bucovina'], ['Rădăuți', 'Bucovina']];
  const NUME_REGIUNI = [...new Set(REGIUNI.map((x) => x[1]))];
  gen('ge-regiuni', G, 'Regiunile istorice', [3, 4], (rng) => {
    const [o, r] = pick(rng, REGIUNI);
    return rng() < 0.6
      ? ex(G, 'Regiunile istorice', `În ce regiune istorică se află orașul ${o}?`, r, NUME_REGIUNI, rng, { visual: '🗺️' })
      : ex(G, 'Regiunile istorice', `Care dintre aceste orașe se află în ${r}?`, o, sample(rng, REGIUNI.filter((x) => x[1] !== r).map((x) => x[0]), 3), rng, { visual: '🏙️' });
  }, ['4-geografie-orase-romania']);
  const FAPTE_GEO = [
    [[4], 'Care este cel mai lung fluviu din Europa?', 'Volga', ['Dunărea', 'Rinul', 'Nistrul']],
    [[4], 'Care este al doilea fluviu ca lungime din Europa?', 'Dunărea', ['Volga', 'Sena', 'Tamisa']],
    [[4], 'Care este cel mai înalt vârf din Munții Alpi?', 'Mont Blanc', ['Moldoveanu', 'Olimp', 'Omu']],
    [[3, 4], 'În ce mare se varsă Dunărea?', 'Marea Neagră', ['Marea Mediterană', 'Marea Baltică', 'Marea Nordului']],
    [[4], 'Ce munți se află între Franța și Spania?', 'Munții Pirinei', ['Munții Alpi', 'Munții Carpați', 'Munții Ural']],
    [[4], 'Ce munți despart Europa de Asia?', 'Munții Ural', ['Munții Alpi', 'Munții Carpați', 'Munții Pirinei']],
    [[4], 'Care este cea mai mică țară din Europa?', 'Vaticanul', ['Monaco', 'Malta', 'Islanda']],
    [[4], 'Ce fluviu trece prin Paris?', 'Sena', ['Tamisa', 'Rinul', 'Dunărea']],
    [[4], 'Ce fluviu trece prin Londra?', 'Tamisa', ['Sena', 'Rinul', 'Volga']],
    [[3, 4], 'Pe ce continent se află România?', 'Europa', ['Asia', 'Africa', 'America de Nord']],
    [[4], 'Ce ocean se află la vest de Europa?', 'Oceanul Atlantic', ['Oceanul Pacific', 'Oceanul Indian', 'Oceanul Arctic']],
    [[4], 'Ce mare se află la sudul Europei, între Europa și Africa?', 'Marea Mediterană', ['Marea Neagră', 'Marea Baltică', 'Marea Nordului']],
    [[3, 4], 'Care este capitala României?', 'București', ['Cluj-Napoca', 'Iași', 'Brașov']],
    [[4], 'Câte județe are România (fără municipiul București)?', '41', ['40', '42', '35']],
    [[3, 4], 'Care este cel mai înalt vârf din România?', 'Moldoveanu', ['Omu', 'Negoiu', 'Toaca']],
    [[3, 4], 'Ce munți trec prin România ca un arc?', 'Munții Carpați', ['Munții Alpi', 'Munții Ural', 'Munții Pirinei']],
    [[3, 4], 'Ce s-a format acolo unde Dunărea se varsă în mare?', 'Delta Dunării', ['Câmpia Română', 'Podișul Dobrogei', 'Lacul Bucura']],
    [[4], 'În ce județ se află Delta Dunării?', 'Tulcea', ['Constanța', 'Galați', 'Brăila']],
    [[3, 4], 'Care este cel mai mare port al României, la Marea Neagră?', 'Constanța', ['Galați', 'Brăila', 'Tulcea']],
    [[3, 4], 'Ce fluviu formează o mare parte din granița de sud a României?', 'Dunărea', ['Oltul', 'Mureșul', 'Prutul']],
    [[4], 'Ce râu formează granița dintre România și Republica Moldova?', 'Prutul', ['Siretul', 'Oltul', 'Jiul']],
    [[4], 'Care este cel mai mare lac glaciar din România?', 'Lacul Bucura', ['Lacul Roșu', 'Lacul Razim', 'Lacul Snagov']],
    [[3, 4], 'Ce culoare au câmpiile pe harta fizică?', 'verde', ['maro', 'albastru', 'roșu']],
    [[3, 4], 'Ce culoare au munții pe harta fizică?', 'maro', ['verde', 'albastru', 'galben']],
    [[3, 4], 'Cu ce culoare sunt desenate apele pe hartă?', 'albastru', ['verde', 'maro', 'galben']],
    [[3, 4], 'Ce instrument ne arată punctele cardinale?', 'busola', ['termometrul', 'ceasul', 'rigla']],
    [[3, 4], 'În ce parte răsare Soarele?', 'la est (răsărit)', ['la vest (apus)', 'la nord', 'la sud']],
    [[3, 4], 'În ce parte apune Soarele?', 'la vest (apus)', ['la est (răsărit)', 'la nord', 'la sud']],
  ];
  gen('ge-fapte', G, 'Să cunoaștem România și Europa', [3, 4], (rng, grade) => {
    const [, q, c, w] = pick(rng, FAPTE_GEO.filter((x) => x[0].includes(grade)));
    return ex(G, 'Să cunoaștem România și Europa', q, c, w, rng, { visual: '🌍' });
  }, ['4-geografie-relief-romania', '4-geografie-ape-romania', '4-geografie-europa', '4-geografie-orientare', '4-geografie-harta']);

  // ---------- Civică: meserii, instituții, simboluri, situații ----------
  const MESERII = [
    ['pompierul', 'stinge incendiile', '🧑‍🚒'], ['medicul', 'îngrijește oamenii bolnavi', '🧑‍⚕️'], ['învățătorul', 'îi învață pe copii să scrie și să citească', '🧑‍🏫'], ['polițistul', 'are grijă să se respecte legea', '👮'],
    ['brutarul', 'face pâine', '🥖'], ['bucătarul', 'gătește mâncare', '🧑‍🍳'], ['fermierul', 'cultivă pământul și crește animale', '🧑‍🌾'], ['poștașul', 'aduce scrisorile și coletele', '📬'],
    ['dentistul', 'îngrijește dinții', '🦷'], ['veterinarul', 'îngrijește animalele bolnave', '🐾'], ['pilotul', 'conduce avionul', '🧑‍✈️'], ['mecanicul auto', 'repară mașinile', '🔧'],
    ['croitorul', 'coase haine', '🧵'], ['tâmplarul', 'face mobilă din lemn', '🪚'], ['zidarul', 'construiește ziduri și case', '🧱'], ['frizerul', 'tunde părul', '💇'],
    ['bibliotecarul', 'are grijă de cărțile din bibliotecă', '📚'], ['farmacistul', 'dă medicamentele la farmacie', '💊'], ['grădinarul', 'are grijă de flori și de grădini', '🌷'], ['pădurarul', 'păzește și îngrijește pădurea', '🌲'],
    ['vânzătorul', 'vinde produse în magazin', '🛒'], ['șoferul de autobuz', 'conduce autobuzul', '🚌'], ['electricianul', 'repară instalațiile electrice', '💡'], ['instalatorul', 'repară țevile și robinetele', '🚰'],
    ['pescarul', 'prinde pești', '🎣'], ['apicultorul', 'crește albine și strânge miere', '🐝'], ['astronautul', 'zboară în spațiu', '🧑‍🚀'], ['arhitectul', 'proiectează clădiri', '📐'],
    ['jurnalistul', 'scrie știri', '📰'], ['salvamontistul', 'salvează oamenii rătăciți pe munte', '⛑️'],
  ];
  // [loc, ce facem acolo, întrebarea „unde”, emoji]
  const LOCURI = [
    ['la spital', 'ne tratăm când suntem bolnavi', 'Unde mergem când suntem foarte bolnavi?', '🏥'], ['la farmacie', 'cumpărăm medicamente', 'Unde cumpărăm medicamente?', '💊'],
    ['la bibliotecă', 'împrumutăm cărți', 'Unde putem împrumuta cărți?', '📚'], ['la școală', 'învățăm alături de colegi', 'Unde mergem în fiecare zi să învățăm?', '🏫'],
    ['la poștă', 'trimitem scrisori și colete', 'Unde trimitem o scrisoare sau un colet?', '🏤'], ['la primărie', 'rezolvăm acte și probleme ale localității', 'Unde lucrează primarul?', '🏛️'],
    ['la muzeu', 'vedem obiecte vechi și opere de artă', 'Unde vedem obiecte vechi și opere de artă?', '🖼️'], ['la teatru', 'vedem piese jucate de actori', 'Unde vedem actori jucând pe scenă?', '🎭'],
    ['la gară', 'luăm trenul', 'Unde mergem ca să luăm trenul?', '🚉'], ['la aeroport', 'luăm avionul', 'Unde mergem ca să luăm avionul?', '✈️'],
    ['la piață', 'cumpărăm fructe și legume proaspete', 'Unde cumpărăm fructe și legume de la țărani?', '🥕'], ['la bancă', 'ne păstrăm banii în siguranță', 'Unde își păstrează oamenii banii în siguranță?', '🏦'],
    ['la grădina zoologică', 'vedem animale din toată lumea', 'Unde vedem lei, girafe și elefanți?', '🦁'], ['în parc', 'ne plimbăm și ne jucăm în aer liber', 'Unde ne plimbăm printre copaci, în oraș?', '🌳'],
    ['pe stadion', 'vedem meciuri', 'Unde vedem un meci de fotbal?', '🏟️'], ['la cinematograf', 'vedem filme pe un ecran mare', 'Unde vedem filme pe un ecran mare?', '🎬'],
  ];
  B.date.MESERII = MESERII;
  B.date.LOCURI = LOCURI;
  const meserii = (subject, rng) => {
    const [m, f, em] = pick(rng, MESERII);
    const alte = sample(rng, MESERII.filter((x) => x[0] !== m), 3);
    return rng() < 0.5
      ? ex(subject, 'Meseriile', `Cine ${f}?`, m, alte.map((x) => x[0]), rng, { visual: em })
      : ex(subject, 'Meseriile', `Ce face ${m}?`, f, alte.map((x) => x[1]), rng, { visual: em });
  };
  const locuri = (subject, rng) => {
    const [l, f, q, em] = pick(rng, LOCURI);
    const alte = sample(rng, LOCURI.filter((x) => x[0] !== l), 3);
    return rng() < 0.5
      ? ex(subject, 'Locurile din comunitate', q, l, alte.map((x) => x[0]), rng, { visual: em })
      : ex(subject, 'Locurile din comunitate', `Ce facem ${l}?`, f, alte.map((x) => x[1]), rng, { visual: em });
  };
  B.date.meserii = meserii;
  B.date.locuri = locuri;
  gen('ci-meserii', C, 'Meseriile', [3, 4], (rng) => meserii(C, rng), ['4-civica-grupuri', '3-civica-relatii']);
  gen('ci-locuri', C, 'Locurile din comunitate', [3, 4], (rng) => locuri(C, rng), ['4-civica-grupuri']);
  const SIMBOLURI = [
    ['Ce culori are drapelul României?', 'roșu, galben și albastru', ['roșu, alb și verde', 'alb, albastru și roșu', 'negru, roșu și galben'], '🇷🇴'],
    ['Care este imnul național al României?', '„Deșteaptă-te, române!”', ['„Hora Unirii”', '„Mulți ani trăiască!”', '„Pe-al nostru steag e scris Unire”'], '🎶'],
    ['Când este Ziua Națională a României?', '1 Decembrie', ['24 Ianuarie', '1 Iunie', '26 Iunie'], '🇷🇴'],
    ['Când sărbătorim Ziua Drapelului?', '26 Iunie', ['1 Decembrie', '29 Iulie', '24 Ianuarie'], '🇷🇴'],
    ['Când sărbătorim Ziua Imnului Național?', '29 Iulie', ['26 Iunie', '1 Decembrie', '1 Martie'], '🎶'],
    ['Ce pasăre apare pe stema României?', 'acvila (vulturul)', ['porumbelul', 'barza', 'cocoșul'], '🦅'],
    ['Ce sărbătorim pe 24 Ianuarie?', 'Unirea Principatelor Române (Mica Unire)', ['Marea Unire', 'Ziua Copilului', 'Ziua Drapelului'], '🤝'],
    ['Ce sărbătorim pe 1 Iunie?', 'Ziua Copilului', ['Ziua Națională', 'Ziua Mamei', 'Ziua Drapelului'], '🧒'],
    ['Care este limba oficială a României?', 'limba română', ['limba latină', 'limba engleză', 'limba franceză'], '🗣️'],
    ['Care este moneda României?', 'leul', ['euro', 'dolarul', 'forintul'], '💰'],
    ['Unde s-a făcut Marea Unire, la 1 Decembrie 1918?', 'la Alba Iulia', ['la București', 'la Iași', 'la Cluj'], '🏛️'],
    ['Din ce mare organizație a țărilor europene face parte România?', 'Uniunea Europeană', ['Liga Campionilor', 'Crucea Roșie', 'Organizația Cercetașilor'], '🇪🇺'],
    ['Ce sărbătorim pe 1 Martie?', 'Mărțișorul, venirea primăverii', ['Ziua Națională', 'Ziua Copilului', 'Ziua Imnului'], '🌸'],
    ['Ce sărbătorim pe 9 Mai?', 'Ziua Europei', ['Ziua Drapelului', 'Ziua Mamei', 'Mica Unire'], '🇪🇺'],
  ];
  gen('ci-simboluri', C, 'Simbolurile României', [3, 4], (rng) => {
    const [q, c, w, em] = pick(rng, SIMBOLURI);
    return ex(C, 'Simbolurile României', q, c, w, rng, { visual: em });
  }, ['4-civica-grupuri']);
  const OPUSE = [['cinstea', 'minciuna'], ['curajul', 'lașitatea'], ['hărnicia', 'lenea'], ['generozitatea', 'egoismul'], ['politețea', 'obrăznicia'], ['responsabilitatea', 'nepăsarea'], ['toleranța', 'intoleranța'], ['punctualitatea', 'întârzierea'], ['modestia', 'lăudăroșenia'], ['răbdarea', 'nerăbdarea'], ['bunătatea', 'răutatea'], ['ordinea', 'dezordinea'], ['prietenia', 'dușmănia']];
  gen('ci-opuse', C, 'Trăsături morale', [3, 4], (rng) => {
    const [a, b] = pick(rng, OPUSE);
    const invers = rng() < 0.5;
    const [x, y] = invers ? [b, a] : [a, b];
    return ex(C, 'Trăsături morale', `Care este opusul pentru „${x}”?`, y, sample(rng, OPUSE.filter((p) => p[0] !== a).map((p) => p[invers ? 0 : 1]), 3), rng, { visual: '⚖️' });
  }, ['3-civica-persoana']);
  const CE_FACI = [
    ['Un coleg nou stă singur în pauză.', 'îl inviți să se joace cu voi', ['îl lași singur', 'râzi de el', 'te prefaci că nu-l vezi']],
    ['Ai spart din greșeală geamul vecinului cu mingea.', 'recunoști și îți ceri scuze', ['fugi și te ascunzi', 'spui că a fost altcineva', 'nu spui nimic']],
    ['Vezi un copil care este batjocorit de alții.', 'îl aperi și anunți un adult', ['râzi și tu', 'pleci', 'filmezi cu telefonul']],
    ['Găsești o sumă de bani pe holul școlii.', 'o duci la învățător sau la secretariat', ['o păstrezi', 'o împarți cu prietenii', 'o arunci']],
    ['Prietenul tău îți cere să copiezi tema lui.', 'îl rogi să-ți explice și o faci singur', ['copiezi tot', 'îi iei caietul fără să-ți dea voie', 'nu mai faci tema niciodată']],
    ['Colegul tău a uitat creioanele acasă.', 'îi împrumuți un creion', ['îl pârăști', 'râzi de el', 'îi ascunzi și caietul']],
    ['Doi colegi se ceartă pe o minge.', 'propui să se joace pe rând', ['iei tu mingea și pleci', 'îi încurajezi să se bată', 'strigi la ei']],
    ['Bunica ta duce o sacoșă grea.', 'o ajuți să o ducă', ['mergi înainte fără ea', 'te uiți la telefon', 'îi spui să se grăbească']],
    ['Ai promis că vii la ora 5 la un prieten.', 'ajungi la timp sau îl anunți dacă întârzii', ['nu te mai duci și nu spui nimic', 'vii a doua zi', 'îl minți că ai fost bolnav']],
    ['Echipa ta a pierdut meciul.', 'îi feliciți pe câștigători', ['îi jignești pe câștigători', 'strici mingea', 'spui că au trișat']],
    ['Vezi gunoaie aruncate în parc.', 'le arunci la coș', ['arunci și tu', 'le lovești cu piciorul', 'treci mai departe râzând']],
    ['Un coleg vorbește altă limbă și nu înțelege jocul.', 'îi explici cu răbdare, cu gesturi', ['nu-l lași să se joace', 'râzi de el', 'îl ignori']],
    ['Ai luat o notă mică.', 'înveți mai mult data viitoare', ['ascunzi carnetul', 'dai vina pe doamna', 'renunți la școală']],
    ['Ai greșit față de un prieten.', 'îți ceri iertare', ['te faci că nu s-a întâmplat nimic', 'îl învinovățești pe el', 'nu mai vorbești cu el']],
    ['Un coleg a căzut și s-a lovit la genunchi.', 'îl ajuți să se ridice și chemi un adult', ['râzi de el', 'treci mai departe', 'îi spui că e neîndemânatic']],
    ['Ai primit un cadou care nu-ți place.', 'mulțumești frumos pentru gând', ['spui că e urât', 'îl arunci', 'te superi pe cel care ți l-a dat']],
    ['Vrei jucăria cu care se joacă un alt copil.', 'îl întrebi dacă puteți să vă jucați pe rând', ['i-o smulgi din mână', 'plângi până ți-o dă', 'îl împingi']],
    ['Mama e obosită după serviciu.', 'o ajuți să pună masa', ['îi ceri să se joace imediat cu tine', 'faci gălăgie', 'îți lași jucăriile peste tot']],
    ['Un prieten îți spune un secret.', 'îl păstrezi și nu-l spui altora', ['îl spui întregii clase', 'râzi de el', 'îl scrii pe tablă']],
    ['Ai uitat să-ți faci tema.', 'spui adevărul și o faci cât mai repede', ['spui că ți-a mâncat-o câinele', 'copiezi în pauză', 'te prefaci bolnav']],
    ['Vezi un cățel abandonat, flămând, pe stradă.', 'anunți un adult care poate ajuta', ['arunci cu pietre în el', 'îl sperii', 'îl tragi de coadă']],
    ['Un coleg are un accent diferit când vorbește.', 'îl tratezi la fel ca pe ceilalți', ['îl imiți ca să râdă toți', 'nu stai lângă el', 'îi pui porecle']],
  ];
  gen('ci-ce-faci', C, 'Relațiile cu ceilalți', [3, 4], (rng) => {
    const [s, c, w] = pick(rng, CE_FACI);
    return ex(C, 'Relațiile cu ceilalți', `Ce e bine să faci? ${s}`, c, w, rng, { visual: '🤔' });
  }, ['3-civica-relatii', '3-civica-persoana']);


  B.date.BUNE = BUNE;
  B.date.RELE = RELE;
  B.date.CE_FACI = CE_FACI;
  const REGULI_LOC = [
    ['Vorbim în șoaptă și punem cărțile la loc pe raft.', 'la bibliotecă'], ['Ridicăm mâna când vrem să vorbim.', 'în clasă'], ['Nu atingem exponatele.', 'la muzeu'],
    ['Ne închidem telefonul în timpul spectacolului.', 'la teatru'], ['Cedăm locul bătrânilor și ne ținem de bară.', 'în autobuz'], ['Nu hrănim animalele și nu batem în geam.', 'la grădina zoologică'],
    ['Nu călcăm pe iarbă și aruncăm gunoaiele la coș.', 'în parc'], ['Așteptăm în sala de așteptare până ne strigă asistenta.', 'la cabinetul medicului'], ['Nu lăsăm focul nesupravegheat și nu rupem crengi.', 'în pădure'],
    ['Ne spălăm pe mâini înainte să mâncăm.', 'la cantină'], ['Ne încălzim înainte de joc și respectăm arbitrul.', 'la sala de sport'],
    ['Stăm în spatele liniei de siguranță de pe peron.', 'în gară'], ['Traversăm doar pe trecerea de pietoni.', 'pe stradă'], ['Ne punem centura de siguranță.', 'în mașină'], ['Nu înotăm fără supravegherea salvamarului.', 'la plajă'],
  ];
  gen('ci-reguli', C, 'Reguli', [3, 4], (rng) => {
    const [r, l] = pick(rng, REGULI_LOC);
    return ex(C, 'Reguli', `Unde se respectă mai ales această regulă? ${r}`, l, REGULI_LOC.filter((x) => x[1] !== l).map((x) => x[1]), rng, { visual: '📜' });
  }, ['3-civica-relatii', '4-civica-grupuri']);
  const CONDUCE = [['Cine conduce o școală?', 'directorul'], ['Cine conduce o localitate (oraș sau comună)?', 'primarul'], ['Cine conduce un județ, împreună cu consiliul județean?', 'președintele consiliului județean'], ['Cine este șeful statului român?', 'președintele României'], ['Cine face legile țării?', 'Parlamentul'], ['Cine conduce Guvernul?', 'prim-ministrul'], ['Cine conduce un meci de fotbal?', 'arbitrul'], ['Cine conduce o orchestră?', 'dirijorul'], ['Cine conduce echipa unui club sportiv la antrenamente?', 'antrenorul']];
  gen('ci-cine-conduce', C, 'Grupurile', [3, 4], (rng) => {
    const [q, r] = pick(rng, CONDUCE);
    return ex(C, 'Grupurile', q, r, CONDUCE.filter((x) => x[1] !== r).map((x) => x[1]), rng, { visual: '🧭' });
  }, ['4-civica-grupuri']);
  const SITUATII_DREPT = [['Un copil bolnav merge la doctor.', 'dreptul la sănătate'], ['Un copil merge în fiecare zi la școală.', 'dreptul la educație'], ['Un copil se joacă în parc după teme.', 'dreptul la joacă și odihnă'], ['Un copil primește un certificat de naștere cu numele lui.', 'dreptul la nume și cetățenie'], ['Un copil își spune părerea la ora de dirigenție.', 'dreptul la opinie'], ['Un copil locuiește cu părinții lui.', 'dreptul de a trăi în familie'], ['Un copil este apărat când cineva vrea să-l lovească.', 'dreptul la protecție']];
  gen('ci-ce-drept', C, 'Drepturi și îndatoriri', [3, 4], (rng) => {
    const [s, d] = pick(rng, SITUATII_DREPT);
    return ex(C, 'Drepturi și îndatoriri', `Ce drept al copilului vezi aici? ${s}`, d, SITUATII_DREPT.filter((x) => x[1] !== d).map((x) => x[1]), rng, { visual: '🛡️' });
  }, ['4-civica-drepturi']);


  // ---------- Unește coloana A cu coloana B ----------
  B.u.potrivire('pt-is-ani', I, 'Evenimente și ani', [4], EVENIMENTE.map(([an, ev]) => [String(an), ev]), ['4-istorie-voievozi', '4-istorie-uniri', '4-istorie-romania-azi'], {
    enunt: 'Unește fiecare an cu evenimentul petrecut atunci.',
    coloane: ['Anul', 'Evenimentul'],
    intrebare: (a) => `Ce s-a întâmplat în anul ${a}?`,
  });
  B.u.potrivire('pt-is-personaje', I, 'Personalități', [4], PERSONAJE, ['4-istorie-dacii', '4-istorie-voievozi', '4-istorie-uniri'], {
    enunt: 'Unește fiecare personalitate cu fapta ei.',
    coloane: ['Cine', 'Ce a făcut'],
    intrebare: (a) => `Prin ce este cunoscut ${a}?`,
  });
  B.u.potrivire('pt-ge-judete', G, 'Județe și reședințe', [3, 4], JUDETE, ['4-geografie-orase-romania'], {
    enunt: 'Unește fiecare județ cu reședința lui.',
    coloane: ['Județul', 'Reședința'],
    intrebare: (a) => `Care este reședința județului ${a}?`,
  });
  B.u.potrivire('pt-ge-capitale', G, 'Țări și capitale din Europa', [3, 4], CAPITALE, ['4-geografie-europa'], {
    enunt: 'Unește fiecare țară cu capitala ei.',
    coloane: ['Țara', 'Capitala'],
    intrebare: (a) => `Care este capitala țării ${a}?`,
  });
  B.u.potrivire('pt-ge-orase-rauri', G, 'Apele României', [4], ORAS_RAU, ['4-geografie-ape-romania'], {
    enunt: 'Unește fiecare oraș cu râul care trece prin el.',
    coloane: ['Orașul', 'Râul'],
    intrebare: (a) => `Ce râu trece prin ${a}?`,
  });
  B.u.potrivire('pt-ci-meserii', C, 'Meseriile', [3, 4], MESERII.map(([m, f]) => [m, f]), ['4-civica-grupuri'], {
    enunt: 'Unește fiecare meserie cu ce face omul care o are.',
    coloane: ['Meseria', 'Ce face'],
    intrebare: (a) => `Ce face ${a}?`,
  });
  B.u.potrivire('pt-ci-opuse', C, 'Trăsături morale', [3, 4], OPUSE, ['3-civica-persoana'], {
    enunt: 'Unește fiecare trăsătură cu opusul ei.',
    coloane: ['Trăsătura', 'Opusul'],
    intrebare: (a) => `Care este opusul pentru „${a}”?`,
  });
  B.u.potrivire('pt-ci-drepturi', C, 'Drepturi și îndatoriri', [3, 4], SITUATII_DREPT, ['4-civica-drepturi'], {
    enunt: 'Unește fiecare situație cu dreptul copilului pe care îl arată.',
    coloane: ['Situația', 'Dreptul'],
    intrebare: (a) => `Ce drept arată: ${a}`,
    n: 3,
  });

})();
