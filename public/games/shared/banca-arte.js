/*
 * Banca de muzică, arte vizuale și dezvoltare personală (clasele I–IV).
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  const { pick, sample, range, ex, gen, intrus } = B.u;

  // =================================================================== MUZICĂ
  const M = 'muzica';
  const INSTRUMENTE = {
    'instrumente cu coarde': ['vioara:🎻', 'chitara:🎸', 'violoncelul', 'harpa', 'contrabasul', 'țambalul', 'mandolina', 'cobza', 'viola', 'banjoul'],
    'instrumente de suflat': ['flautul', 'trompeta:🎺', 'naiul', 'clarinetul', 'saxofonul:🎷', 'fluierul', 'tuba', 'oboiul', 'fagotul', 'trombonul', 'buciumul', 'cimpoiul', 'cavalul'],
    'instrumente de percuție': ['toba:🥁', 'xilofonul', 'tamburina', 'triunghiul', 'castanietele', 'cinelele', 'gongul', 'timpanul', 'maracasul'],
    'instrumente cu clape': ['pianul:🎹', 'orga', 'acordeonul:🪗', 'sintetizatorul', 'clavecinul'],
  };
  const INSTR = Object.entries(INSTRUMENTE).flatMap(([fam, l]) => l.map((x) => ({ nume: x.split(':')[0], emoji: x.split(':')[1], fam })));
  gen('mu-familie', M, 'Instrumentele muzicale', [1, 2, 3, 4], (rng) => {
    const i = pick(rng, INSTR);
    return ex(M, 'Instrumentele muzicale', `Din ce grupă face parte ${i.nume}?`, i.fam, Object.keys(INSTRUMENTE), rng, {
      visual: i.emoji,
      explicatie: { 'instrumente cu coarde': 'Sunetul vine din corzile care vibrează.', 'instrumente de suflat': 'Sunetul se produce suflând aer.', 'instrumente de percuție': 'Sunetul se produce lovind.', 'instrumente cu clape': 'Apăsăm clapele.' }[i.fam],
    });
  });
  gen('mu-ce-instrument', M, 'Instrumentele muzicale', [1, 2], (rng) => {
    const i = pick(rng, INSTR.filter((x) => x.emoji));
    return ex(M, 'Instrumentele muzicale', 'Ce instrument este acesta?', i.nume, sample(rng, INSTR.filter((x) => x.fam !== i.fam), 3).map((x) => x.nume), rng, { visual: i.emoji });
  });
  intrus('mu-intrus', M, 'Instrumentele muzicale', [2, 3, 4], Object.fromEntries(Object.entries(INSTRUMENTE).map(([k, l]) => [k, l.map((x) => x.split(':')[0])])));
  const NOTE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];
  gen('mu-note', M, 'Notele muzicale', [2, 3, 4], (rng) => {
    const i = range(0, 6, rng);
    const dupa = rng() < 0.5 || i === 0;
    const r = dupa ? NOTE[(i + 1) % 7] : NOTE[i - 1];
    return ex(M, 'Notele muzicale', dupa ? `Ce notă urmează după ${NOTE[i]}?` : `Ce notă este înainte de ${NOTE[i]}?`, r, sample(rng, NOTE.filter((x) => x !== r && x !== NOTE[i]), 3), rng, { visual: '🎼', explicatie: `Gama: ${NOTE.join(' – ')} – do.` });
  });
  const DURATE = [['nota întreagă', '4 timpi'], ['doimea', '2 timpi'], ['pătrimea', '1 timp'], ['optimea', 'o jumătate de timp']];
  gen('mu-durate', M, 'Durata notelor', [3, 4], (rng) => {
    const [n, d] = pick(rng, DURATE);
    return ex(M, 'Durata notelor', `Câți timpi durează ${n}?`, d, DURATE.map((x) => x[1]), rng, { visual: '🎵', explicatie: 'Întreaga = 2 doimi = 4 pătrimi = 8 optimi.' });
  });
  // [sunetul, întrebarea (o singură însușire), răspunsul corect, opusul]: un tunet e și tare, și grav, așa că întrebăm doar despre o însușire
  const CALITATI = [
    ['un tunet', 'Cât de tare este', 'tare (forte)', 'încet (piano)'], ['o șoaptă', 'Cât de tare este', 'încet (piano)', 'tare (forte)'],
    ['ciripitul unei păsărele', 'Cum este sunetul, înalt sau jos, la', 'înalt (acut)', 'jos (grav)'], ['mormăitul unui urs', 'Cum este sunetul, înalt sau jos, la', 'jos (grav)', 'înalt (acut)'],
    ['sunetul unei sirene care ține mult', 'Cât durează', 'mult (sunet lung)', 'puțin (sunet scurt)'], ['o bătaie din palme', 'Cât durează', 'puțin (sunet scurt)', 'mult (sunet lung)'],
  ];
  gen('mu-sunete', M, 'Sunetele', [1, 2], (rng) => {
    const [s, q, c, opus] = pick(rng, CALITATI);
    return ex(M, 'Sunetele', `${q} ${s}?`, c, [opus], rng, { visual: '🔊' });
  });

  // =================================================================== ARTE VIZUALE
  const A = 'arte';
  const AMESTEC = [['roșu', 'galben', 'portocaliu', '🟠'], ['galben', 'albastru', 'verde', '🟢'], ['roșu', 'albastru', 'violet (mov)', '🟣'], ['roșu', 'alb', 'roz', '🩷'], ['negru', 'alb', 'gri', ''], ['albastru', 'alb', 'bleu (albastru deschis)', '']];
  gen('ar-amestec', A, 'Culorile', [1, 2, 3, 4], (rng) => {
    const [a, b, c, em] = pick(rng, AMESTEC);
    return ex(A, 'Culorile', `Ce culoare obținem amestecând ${a} cu ${b}?`, c, sample(rng, AMESTEC.filter((x) => x[2] !== c).map((x) => x[2]), 3), rng, { visual: em || '🎨', explicatie: `${a} + ${b} = ${c}.` });
  });
  const CULORI = {
    'culori primare': ['roșu', 'galben', 'albastru'],
    'culori secundare': ['portocaliu', 'verde', 'violet'],
  };
  gen('ar-primare', A, 'Culorile', [2, 3, 4], (rng) => {
    const t = pick(rng, Object.keys(CULORI));
    return ex(A, 'Culorile', `Care este una dintre ${t.replace('culori', 'culorile')}?`, pick(rng, CULORI[t]), [...Object.values(CULORI).flat().filter((x) => !CULORI[t].includes(x)), 'maro', 'roz'], rng, {
      visual: '🎨',
      explicatie: 'Primare: roșu, galben, albastru (nu se obțin din amestec). Secundare: portocaliu, verde, violet (din amestecul a două primare).',
    });
  });
  const CALDE_RECI = { 'culori calde': ['roșu', 'portocaliu', 'galben', 'maro', 'roz'], 'culori reci': ['albastru', 'verde', 'violet', 'turcoaz', 'gri-albăstrui'] };
  gen('ar-calde-reci', A, 'Culorile', [2, 3, 4], (rng) => {
    const t = pick(rng, Object.keys(CALDE_RECI));
    const c = pick(rng, CALDE_RECI[t]);
    return ex(A, 'Culorile', `Culoarea ${c} este…`, t === 'culori calde' ? 'o culoare caldă' : 'o culoare rece', ['o culoare caldă', 'o culoare rece'], rng, { explicatie: 'Culorile calde amintesc de foc și soare; cele reci, de apă, cer și gheață.' });
  });
  intrus('ar-intrus-culori', A, 'Culorile', [3, 4], { 'culori calde': ['roșu', 'portocaliu', 'galben'], 'culori reci': ['albastru', 'verde', 'violet'] });
  const UNELTE = [['pensula', 'pictură'], ['paleta', 'pictură'], ['acuarelele', 'pictură'], ['creioanele colorate', 'desen'], ['cărbunele', 'desen'], ['plastilina', 'modelaj'], ['lutul', 'modelaj'], ['foarfeca și lipiciul', 'colaj'], ['dalta', 'sculptură'], ['aparatul foto', 'fotografie']];
  const TEHNICI = [...new Set(UNELTE.map((x) => x[1]))];
  gen('ar-unelte', A, 'Tehnici și materiale', [1, 2, 3, 4], (rng) => {
    const [u, t] = pick(rng, UNELTE);
    return ex(A, 'Tehnici și materiale', `Pentru ce tehnică folosim ${u}?`, t, TEHNICI, rng, { visual: '🖌️' });
  });
  const ARTISTI = [
    ['Nicolae Grigorescu', 'pictor român, a pictat care cu boi și țărănci'], ['Ștefan Luchian', 'pictor român, cunoscut pentru tablourile cu flori'], ['Constantin Brâncuși', 'sculptor român, autorul „Coloanei fără sfârșit”'],
    ['Ion Andreescu', 'pictor român de peisaje'], ['Leonardo da Vinci', 'a pictat „Mona Lisa”'], ['Vincent van Gogh', 'a pictat „Floarea-soarelui” și „Noapte înstelată”'], ['Michelangelo', 'a pictat bolta Capelei Sixtine'],
  ];
  gen('ar-artisti', A, 'Artiști', [3, 4], (rng) => {
    const [n, f] = pick(rng, ARTISTI);
    return ex(A, 'Artiști', `Cine a fost: ${f}?`, n, sample(rng, ARTISTI.filter((x) => x[0] !== n).map((x) => x[0]), 3), rng, { visual: '🖼️' });
  });
  const LINII = [['dreaptă', '➖'], ['frântă (zig-zag)', '⚡'], ['curbă', '〰️'], ['spirală', '🌀'], ['punctată', '⋯']];
  gen('ar-linii', A, 'Punctul și linia', [1, 2], (rng) => {
    const [l, em] = pick(rng, LINII);
    return ex(A, 'Punctul și linia', 'Ce fel de linie seamănă cu acest semn?', `linie ${l}`, LINII.filter((x) => x[0] !== l).map((x) => `linie ${x[0]}`), rng, { visual: em });
  });

  // =================================================================== DEZVOLTARE PERSONALĂ
  const D = 'dezvoltare';
  const EMOTII = [['😀', 'bucurie'], ['😢', 'tristețe'], ['😠', 'furie'], ['😨', 'frică'], ['😮', 'uimire'], ['🤢', 'dezgust'], ['😳', 'rușine']];
  gen('dp-emotii-fata', D, 'Emoțiile', [1, 2], (rng) => {
    const [em, n] = pick(rng, EMOTII);
    return ex(D, 'Emoțiile', 'Ce emoție arată fața?', n, EMOTII.filter((x) => x[1] !== n).map((x) => x[1]), rng, { visual: em });
  });
  const SITUATII = [
    ['Primești un cadou de ziua ta.', 'bucurie'], ['Ți s-a pierdut jucăria preferată.', 'tristețe'], ['Cineva îți strică desenul intenționat.', 'furie'],
    ['Auzi un tunet puternic noaptea.', 'frică'], ['Vezi un curcubeu dublu.', 'uimire'], ['Găsești un vierme în măr.', 'dezgust'], ['Prietenul tău se mută în alt oraș.', 'tristețe'],
    ['Câștigi un concurs.', 'bucurie'], ['Un câine mare latră la tine.', 'frică'], ['Afli că mergi în excursie.', 'bucurie'], ['Un coleg ia mingea fără să întrebe.', 'furie'], ['Un magician scoate un iepure din pălărie.', 'uimire'],
    ['Bunicii vin în vizită după mult timp.', 'bucurie'], ['Te-ai rătăcit de părinți în magazin.', 'frică'], ['Bunicii pleacă acasă după vacanță.', 'tristețe'],
    ['Fratele mai mic îți rupe caietul.', 'furie'], ['Afli că pisica ta a avut pui.', 'bucurie'], ['Vezi un păianjen mare pe perete, noaptea.', 'frică'],
    ['Mirosi laptele stricat.', 'dezgust'], ['Prietenul cel mai bun nu vine la ziua ta.', 'tristețe'], ['Primești diploma la serbare.', 'bucurie'],
    ['Cineva te împinge la rând.', 'furie'], ['Vezi zăpadă în luna mai.', 'uimire'], ['Câinele tău e bolnav.', 'tristețe'], ['Calci într-o băltoacă murdară și noroioasă.', 'dezgust'],
    ['Rămâi singur în casă și se aude un zgomot ciudat.', 'frică'], ['Afli că ai o surioară nouă.', 'bucurie'], ['Vezi o stea căzătoare.', 'uimire'],
  ];
  gen('dp-situatii', D, 'Emoțiile', [1, 2], (rng) => {
    const [s, n] = pick(rng, SITUATII);
    return ex(D, 'Emoțiile', `Ce ai simți? ${s}`, n, EMOTII.filter((x) => x[1] !== n).map((x) => x[1]), rng, { visual: EMOTII.find((x) => x[1] === n)[0] });
  });
  const OBICEIURI_BUNE = ['mă spăl pe dinți dimineața și seara', 'mănânc fructe și legume', 'beau apă', 'dorm suficient', 'fac mișcare în aer liber', 'mă spăl pe mâini înainte de masă', 'îmi pregătesc ghiozdanul de seara', 'stau drept la masă', 'mă îmbrac după vreme', 'îmi fac patul dimineața', 'citesc o carte înainte de culcare', 'mestec bine mâncarea'];
  const OBICEIURI_RELE = ['mănânc doar dulciuri', 'stau toată ziua la telefon', 'mă culc foarte târziu', 'beau numai suc acidulat', 'nu mă spăl pe mâini', 'sar peste micul dejun mereu', 'ies iarna fără căciulă', 'mă joc pe calculator până noaptea târziu', 'mănânc în fugă, în fața televizorului'];
  gen('dp-obiceiuri', D, 'Obiceiuri sănătoase', [1, 2], (rng) => {
    const bun = rng() < 0.6;
    return bun
      ? ex(D, 'Obiceiuri sănătoase', 'Care este un obicei sănătos?', pick(rng, OBICEIURI_BUNE), sample(rng, OBICEIURI_RELE, 3), rng, { visual: '💪' })
      : ex(D, 'Obiceiuri sănătoase', 'Care obicei NU este sănătos?', pick(rng, OBICEIURI_RELE), sample(rng, OBICEIURI_BUNE, 3), rng, { visual: '🚫' });
  });
  const SIGURANTA = [
    ['Ce înseamnă culoarea roșie a semaforului pentru pietoni?', 'stai pe loc', ['traversezi în fugă', 'traversezi încet', 'te joci pe stradă'], '🚦'],
    ['Ce înseamnă culoarea verde a semaforului pentru pietoni?', 'poți traversa, cu atenție', ['stai pe loc', 'alergi pe stradă', 'te întorci acasă'], '🚦'],
    ['Pe unde traversăm strada?', 'pe trecerea de pietoni', ['printre mașini', 'pe unde e mai aproape', 'pe la colț, în fugă'], '🚸'],
    ['Ce faci dacă un necunoscut îți oferă dulciuri și te cheamă cu el?', 'refuzi și spui unui adult de încredere', ['pleci cu el', 'iei dulciurile', 'nu spui nimănui'], '🛑'],
    ['La ce număr suni în caz de urgență?', '112', ['911', '123', '100'], '☎️'],
    ['Ce porți când mergi cu bicicleta?', 'cască de protecție', ['pălărie de soare', 'nimic', 'ochelari de înot'], '🚲'],
    ['Ce faci dacă simți miros de fum în casă?', 'anunți imediat un adult și ieși afară', ['te ascunzi sub pat', 'deschizi toate dulapurile', 'nu spui nimic'], '🔥'],
    ['Cum privim înainte de a traversa?', 'stânga – dreapta – stânga', ['doar în sus', 'nu privim', 'doar în spate'], '👀'],
    ['Unde ne jucăm cu mingea?', 'în parc sau pe terenul de joacă', ['pe stradă', 'pe trotuar, lângă mașini', 'pe calea ferată'], '⚽'],
    ['Ce faci dacă te-ai pierdut de părinți în mulțime?', 'rămâi pe loc și ceri ajutor unui polițist sau unui vânzător', ['pleci singur acasă', 'mergi cu primul om care te cheamă', 'te ascunzi'], '🧍'],
    ['Ce nu atingem niciodată?', 'priza și firele electrice', ['jucăriile', 'cărțile', 'perna'], '⚡'],
    ['Pe ce parte a drumului merg pietonii când nu există trotuar?', 'pe partea stângă, cu fața spre mașini', ['pe mijlocul drumului', 'pe partea dreaptă, cu spatele la mașini', 'zig-zag'], '🚶'],
    ['Ce faci dacă găsești pastile sau medicamente?', 'nu le iei și le dai unui adult', ['le guști', 'le împarți cu prietenii', 'te joci cu ele'], '💊'],
    ['Unde stăm în mașină?', 'pe bancheta din spate, cu centura pusă', ['în picioare', 'în brațe la șofer', 'fără centură'], '🚗'],
    ['Ce faci dacă un câine necunoscut se apropie de tine?', 'stai liniștit și nu fugi', ['îl tragi de coadă', 'țipi și alergi', 'îi iei mâncarea'], '🐕'],
    ['Ce faci înainte să intri în apă la ștrand?', 'mergi doar cu un adult care te supraveghează', ['sari singur în apă adâncă', 'înoți după ce ai mâncat mult', 'te scufunzi unde nu știi'], '🏊'],
  ];
  gen('dp-siguranta', D, 'Siguranța mea', [1, 2], (rng) => {
    const [q, c, w, em] = pick(rng, SIGURANTA);
    return ex(D, 'Siguranța mea', q, c, w, rng, { visual: em });
  });
  const POLITETE = [['Când primești ceva, spui…', 'mulțumesc'], ['Când ceri ceva, spui…', 'te rog'], ['Când greșești față de cineva, spui…', 'îmi pare rău'], ['Când intri dimineața în clasă, spui…', 'bună dimineața'], ['Când pleci, spui…', 'la revedere'], ['Când cineva strănută, îi spui…', 'sănătate'], ['Când te așezi la masă, le spui celorlalți…', 'poftă bună'], ['Când cineva are ziua de naștere, îi spui…', 'la mulți ani'], ['Când pleci la culcare, spui…', 'noapte bună'], ['Când vrei să treci printre oameni, spui…', 'mă scuzați']];
  gen('dp-politete', D, 'Cuvintele magice', [1, 2], (rng) => {
    const [q, c] = pick(rng, POLITETE);
    return ex(D, 'Cuvintele magice', q, c, POLITETE.filter((x) => x[1] !== c).map((x) => x[1]), rng, { visual: '🙂' });
  });

  // =================================================================== MAI MULTE ÎNTREBĂRI
  const { grupa } = B.u;
  // ---------- Muzică: ritm, gamă, durate, sunete ----------
  const RITM = [['👏', 'bătaie din palme'], ['🦶', 'bătaie din picior'], ['🫰', 'pocnet din degete'], ['🥁', 'lovitură de tobă']];
  const MODELE = ['AB', 'AAB', 'ABB', 'ABC', 'AABB', 'ABAC'];
  gen('mu-ritm', M, 'Ritmul', [1, 2, 3, 4], (rng) => {
    const model = pick(rng, MODELE.filter((m) => new Set(m).size <= RITM.length));
    const simb = sample(rng, RITM, 3).map((x) => x[0]);
    const unitate = [...model].map((c) => simb[c.charCodeAt(0) - 65]);
    const lung = range(unitate.length + 2, unitate.length * 2 + 1, rng);
    const sir = Array.from({ length: lung }, (_, i) => unitate[i % unitate.length]);
    const urm = unitate[lung % unitate.length];
    return ex(M, 'Ritmul', 'Ce urmează în ritm?', urm, RITM.map((x) => x[0]), rng, { visual: sir.join(' ') + ' ❓', explicatie: `Ritmul se repetă: ${unitate.join(' ')}.` });
  });
  gen('mu-trepte', M, 'Notele muzicale', [3, 4], (rng) => {
    const i = range(0, 6, rng);
    const k = range(2, 3, rng);
    const sus = rng() < 0.5;
    const j = (((sus ? i + k : i - k) % 7) + 7) % 7;
    const r = NOTE[j];
    return ex(M, 'Notele muzicale', `Ce notă este cu ${k} trepte mai ${sus ? 'sus' : 'jos'} decât ${NOTE[i]}?`, r, sample(rng, NOTE.filter((x) => x !== r && x !== NOTE[i]), 3), rng, { visual: '🎼', explicatie: `Gama: ${NOTE.join(' – ')} (după si urmează iar do).` });
  });
  gen('mu-mai-sus', M, 'Notele muzicale', [2, 3, 4], (rng) => {
    const [a, b] = sample(rng, NOTE, 2);
    const sus = rng() < 0.5;
    const r = (NOTE.indexOf(a) > NOTE.indexOf(b)) === sus ? a : b;
    return ex(M, 'Notele muzicale', `În gama do, care notă este mai ${sus ? 'sus (mai înaltă)' : 'jos (mai gravă)'}: ${a} sau ${b}?`, r, [a, b], rng, { visual: '🎹', explicatie: `Gama urcă: ${NOTE.join(' – ')}.` });
  });
  const TIMPI = [['o notă întreagă', 4], ['o doime', 2], ['o pătrime', 1], ['o optime', 0.5]];
  const scrieTimpi = (t) => (t === 0.5 ? 'o jumătate de timp' : Number.isInteger(t) ? (t === 1 ? '1 timp' : `${t} timpi`) : `${Math.floor(t)} timpi și jumătate`.replace(/^1 timpi/, '1 timp'));
  gen('mu-timpi-suma', M, 'Durata notelor', [3, 4], (rng) => {
    const n = range(2, 3, rng);
    const note = Array.from({ length: n }, () => range(0, 3, rng)).sort();
    const total = note.reduce((s, i) => s + TIMPI[i][1], 0);
    const gresite = [total + 1, total - 1, total + 0.5, total - 0.5, total + 2].filter((x) => x > 0);
    return ex(M, 'Durata notelor', `Câți timpi durează împreună ${note.map((i) => TIMPI[i][0]).join(' + ')}?`, scrieTimpi(total), gresite.map(scrieTimpi), rng, { visual: '🎵', explicatie: 'Întreaga = 4 timpi, doimea = 2, pătrimea = 1, optimea = o jumătate de timp.' });
  });
  const INCAP = [['pătrimi', 'o doime', 2], ['pătrimi', 'o notă întreagă', 4], ['optimi', 'o pătrime', 2], ['optimi', 'o doime', 4], ['doimi', 'o notă întreagă', 2], ['optimi', 'o notă întreagă', 8]];
  gen('mu-incap', M, 'Durata notelor', [3, 4], (rng) => {
    const [mici, mare, n] = pick(rng, INCAP);
    return ex(M, 'Durata notelor', `Câte ${mici} durează cât ${mare}?`, n, [1, 2, 3, 4, 6, 8].filter((x) => x !== n), rng, { visual: '🎵' });
  });
  grupa('mu-ce-sunet', M, 'Sunetele', [1, 2], {
    'sunet din natură': ['ropotul ploii', 'tunetul', 'vuietul vântului', 'ciripitul păsărilor', 'susurul pârâului', 'foșnetul frunzelor', 'vuietul valurilor', 'bâzâitul albinei'],
    'sunet muzical': ['cântecul viorii', 'sunetul pianului', 'cântecul corului', 'sunetul flautului', 'sunetul chitarei', 'cântecul naiului', 'sunetul xilofonului'],
    'zgomot făcut de o mașină sau o unealtă': ['claxonul mașinii', 'zumzetul aspiratorului', 'bătaia ciocanului', 'huruitul motorului', 'zgomotul mixerului', 'zgomotul bormașinii', 'huruitul trenului'],
  }, [], { intrebare: (x) => `Ce fel de sunet este ${x}?` });
  grupa('mu-tare-incet', M, 'Sunetele', [1, 2], {
    'tare': ['tunetul', 'sirena pompierilor', 'artificiile', 'motorul avionului', 'tobele unei fanfare', 'claxonul', 'strigătul'],
    'încet': ['șoapta', 'foșnetul frunzelor', 'ticăitul ceasului', 'picurul de apă', 'torsul pisicii', 'pașii pe vârfuri', 'respirația'],
  }, [], { intrebare: (x) => `Cum sună de obicei ${x}: tare sau încet?` });
  grupa('mu-inalt-grav', M, 'Sunetele', [1, 2, 3], {
    'înalt (subțire)': ['ciripitul vrăbiei', 'fluierul', 'clopoțelul', 'chițăitul șoarecelui', 'triunghiul', 'piuitul puiului'],
    'grav (gros)': ['mormăitul ursului', 'toba mare', 'contrabasul', 'mugetul vacii', 'tuba', 'tunetul'],
  }, [], { intrebare: (x) => `Cum sună ${x}: înalt sau grav?` });

  // ---------- Arte vizuale ----------
  gen('ar-culoare-obiect', A, 'Culorile', [1, 2, 3, 4], (rng) => {
    const [em, , ro] = pick(rng, B.date.COLORATE || [['🍌', 'yellow', 'galben']]);
    return ex(A, 'Culorile', 'Ce culoare are, de obicei?', ro, ['roșu', 'galben', 'verde', 'albastru', 'portocaliu', 'mov', 'maro', 'roz', 'alb', 'gri', 'negru'], rng, { visual: em });
  });
  const BULINE = [['🔴', 'roșu'], ['🟠', 'portocaliu'], ['🟡', 'galben'], ['🟢', 'verde'], ['🔵', 'albastru'], ['🟣', 'mov'], ['🟤', 'maro'], ['⚫', 'negru'], ['⚪', 'alb']];
  gen('ar-ce-culoare', A, 'Culorile', [1], (rng) => {
    const [em, c] = pick(rng, BULINE);
    return ex(A, 'Culorile', 'Ce culoare vezi?', c, BULINE.map((x) => x[1]), rng, { visual: em });
  });
  gen('ar-amestec-invers', A, 'Culorile', [2, 3, 4], (rng) => {
    const [a, b, c, em] = pick(rng, AMESTEC);
    const gresite = AMESTEC.filter((x) => x[2] !== c).map((x) => `${x[0]} + ${x[1]}`);
    return ex(A, 'Culorile', `Din ce culori obținem ${c}?`, `${a} + ${b}`, gresite, rng, { visual: em || '🎨' });
  });
  gen('ar-deschis-inchis', A, 'Culorile', [2, 3, 4], (rng) => {
    const c = pick(rng, ['roșu', 'albastru', 'verde', 'galben', 'violet', 'portocaliu']);
    const deschis = rng() < 0.5;
    return ex(A, 'Culorile', `Cum facem ${c === 'verde' ? 'verdele' : c.endsWith('u') ? c + 'l' : c + 'ul'} mai ${deschis ? 'deschis' : 'închis'}?`, deschis ? 'adăugăm puțin alb' : 'adăugăm puțin negru', ['adăugăm puțin alb', 'adăugăm puțin negru', 'adăugăm apă rece', 'amestecăm cu lipici'], rng, { visual: '🎨' });
  });
  const FORME_OBIECTE = [['🌕', 'cerc'], ['🍪', 'cerc'], ['🕐', 'cerc'], ['🍩', 'cerc'], ['🎯', 'cerc'], ['🍕', 'triunghi'], ['🔺', 'triunghi'], ['⛺', 'triunghi'], ['📺', 'dreptunghi'], ['🚪', 'dreptunghi'], ['📱', 'dreptunghi'], ['💵', 'dreptunghi'], ['🟦', 'pătrat'], ['🔲', 'pătrat'], ['🥚', 'oval'], ['🏉', 'oval'], ['⭐', 'stea'], ['❤️', 'inimă'], ['🔷', 'romb'], ['🌙', 'semilună']];
  gen('ar-forme', A, 'Formele', [1, 2], (rng) => {
    const [em, f] = pick(rng, FORME_OBIECTE);
    return ex(A, 'Formele', 'Ce formă are?', f, [...new Set(FORME_OBIECTE.map((x) => x[1]))], rng, { visual: em });
  });
  const GENURI = [['chipul unei persoane', 'portret'], ['chipul pictorului însuși', 'autoportret'], ['munți, păduri și un râu', 'peisaj'], ['fructe și o vază cu flori, pe masă', 'natură statică'], ['o luptă sau o bătălie din trecut', 'pictură istorică'], ['oameni la muncă pe câmp', 'scenă din viața de zi cu zi']];
  gen('ar-genuri', A, 'Genurile picturii', [3, 4], (rng) => {
    const [ce, g] = pick(rng, GENURI);
    return ex(A, 'Genurile picturii', `Cum se numește o pictură care arată ${ce}?`, g, GENURI.filter((x) => x[1] !== g).map((x) => x[1]), rng, { visual: '🖼️' });
  });
  const ARTISTI_MESERII = [['pictorul', 'pictează tablouri', '🧑‍🎨'], ['sculptorul', 'face statui', '🗿'], ['arhitectul', 'desenează planurile clădirilor', '🏛️'], ['fotograful', 'face fotografii', '📷'], ['olarul', 'face vase din lut', '🏺'], ['actorul', 'joacă roluri pe scenă', '🎭'], ['dansatorul', 'dansează', '💃'], ['compozitorul', 'compune muzică', '🎼'], ['dirijorul', 'conduce orchestra', '🎻'], ['ilustratorul', 'desenează imaginile din cărți', '📖'], ['creatorul de modă', 'creează haine noi', '👗'], ['regizorul', 'conduce filmarea unui film', '🎬']];
  gen('ar-artisti-meserii', A, 'Artiști și meserii', [1, 2, 3, 4], (rng) => {
    const [m, f, em] = pick(rng, ARTISTI_MESERII);
    const alte = sample(rng, ARTISTI_MESERII.filter((x) => x[0] !== m), 3);
    return rng() < 0.5
      ? ex(A, 'Artiști și meserii', `Cine ${f}?`, m, alte.map((x) => x[0]), rng, { visual: em })
      : ex(A, 'Artiști și meserii', `Ce face ${m}?`, f, alte.map((x) => x[1]), rng, { visual: em });
  });
  const MESTESUGURI = [
    ['Cum se numește cămașa populară românească, cu cusături?', 'ia', ['geaca', 'rochia de bal', 'uniforma'], '👚'],
    ['Cum se numește meșteșugul de a face vase din lut?', 'olăritul', ['țesutul', 'pictura', 'tâmplăria'], '🏺'],
    ['Cum se numesc ouăle de Paște decorate cu ceară și culori?', 'ouă încondeiate', ['ouă fierte', 'ouă de ciocolată', 'ouă de rață'], '🥚'],
    ['Pe ce se țes covoarele tradiționale?', 'pe războiul de țesut', ['pe mașina de spălat', 'pe roata olarului', 'pe șevalet'], '🧶'],
    ['În ce sat din Maramureș se află Cimitirul Vesel, cu cruci pictate?', 'Săpânța', ['Horezu', 'Corund', 'Marginea'], '✝️'],
    ['Pe ce stă pânza când pictorul lucrează la tablou?', 'pe șevalet', ['pe războiul de țesut', 'pe roata olarului', 'pe nicovală'], '🖼️'],
    ['Pe ce modelează olarul vasele de lut?', 'pe roata olarului', ['pe șevalet', 'pe războiul de țesut', 'pe tablă'], '🏺'],
    ['Ce sunt costumele populare?', 'hainele tradiționale purtate la sărbători, diferite în fiecare zonă', ['hainele de lucru din fabrică', 'costumele de carnaval', 'uniformele de sport'], '🪡'],
  ];
  gen('ar-mestesuguri', A, 'Arta populară', [2, 3, 4], (rng) => {
    const [q, c, w, em] = pick(rng, MESTESUGURI);
    return ex(A, 'Arta populară', q, c, w, rng, { visual: em });
  });

  // ---------- Dezvoltare personală ----------
  if (B.date.meserii) gen('dp-meserii', D, 'Meseriile', [1, 2], (rng) => B.date.meserii(D, rng));
  if (B.date.locuri) gen('dp-locuri', D, 'Locurile din comunitate', [1, 2], (rng) => B.date.locuri(D, rng));
  grupa('dp-alimente', D, 'Alimentația sănătoasă', [1, 2], {
    'des – e sănătos': ['mere', 'morcovi', 'lapte', 'iaurt', 'apă', 'pește', 'ouă', 'fasole', 'brânză', 'supă de legume', 'pâine integrală', 'prune', 'salată de legume', 'nuci'],
    'rar – doar din când în când': ['bomboane', 'chipsuri', 'suc acidulat', 'prăjituri', 'gogoși', 'cartofi prăjiți', 'acadele', 'hamburgeri', 'vată de zahăr', 'napolitane'],
  }, [], { intrebare: (x) => `Cât de des e bine să avem în meniu: ${x}?` });
  const IGIENA = [['periuța și pasta de dinți', 'ne spălăm pe dinți', '🪥'], ['săpunul', 'ne spălăm pe mâini', '🧼'], ['pieptenele', 'ne pieptănăm', '💇'], ['prosopul', 'ne ștergem după ce ne spălăm', '🧺'], ['batista', 'ne suflăm nasul', '🤧'], ['foarfeca de unghii', 'ne tăiem unghiile', '✂️'], ['șamponul', 'ne spălăm pe cap', '🧴']];
  gen('dp-igiena', D, 'Igiena', [1, 2], (rng) => {
    const [o, f, em] = pick(rng, IGIENA);
    const alte = sample(rng, IGIENA.filter((x) => x[0] !== o), 3);
    return rng() < 0.5
      ? ex(D, 'Igiena', `La ce folosim ${o}?`, f, alte.map((x) => x[1]), rng, { visual: em })
      : ex(D, 'Igiena', `Ce folosim când ${f}?`, o, alte.map((x) => x[0]), rng, { visual: em });
  });
  const RUDE = [['Mama mamei tale este…', 'bunica'], ['Tatăl tatălui tău este…', 'bunicul'], ['Sora mamei tale este…', 'mătușa'], ['Fratele tatălui tău este…', 'unchiul'], ['Copilul unchiului tău este…', 'vărul sau verișoara'], ['Băiatul părinților tăi, în afară de tine, este…', 'fratele'], ['Fata părinților tăi, în afară de tine, este…', 'sora'], ['Pentru bunicii tăi, tu ești…', 'nepotul sau nepoata'], ['Pentru părinții tăi, tu ești…', 'copilul lor'], ['Soțul mătușii tale este…', 'unchiul']];
  gen('dp-familia', D, 'Familia mea', [1, 2], (rng) => {
    const [q, r] = pick(rng, RUDE);
    // „copilul lor” e adevărat și pentru frate/soră, deci nu-l dăm ca variantă greșită acolo
    return ex(D, 'Familia mea', q, r, [...new Set(RUDE.map((x) => x[1]))].filter((x) => x !== r && !(x === 'copilul lor' && /părinților tăi/.test(q))), rng, { visual: '👪' });
  });
  const CALMARE = [
    ['Când ești furios, e bine să…', 'respiri adânc și să numeri până la 10', ['lovești pe cineva', 'arunci lucrurile', 'țipi la toți']],
    ['Când ești trist, poți…', 'să vorbești cu cineva drag', ['să strici jucăriile', 'să nu mai mănânci', 'să te cerți cu toată lumea']],
    ['Când îți este frică noaptea, poți…', 'să aprinzi o lumină mică și să chemi un părinte', ['să fugi afară din casă', 'să ții totul ascuns', 'să strigi la vecini']],
    ['Când un prieten e trist, poți…', 'să-l asculți și să-l îmbrățișezi', ['să râzi de el', 'să pleci', 'să-i iei jucăria']],
    ['Când ai greșit la un joc, e bine să…', 'încerci din nou, cu răbdare', ['renunți pentru totdeauna', 'dai vina pe alții', 'strici jocul']],
    ['Când ești emoționat înainte de serbare, poți…', 'să respiri adânc și să te gândești că ai repetat', ['să fugi acasă', 'să nu mai vorbești cu nimeni', 'să plângi cu ochii închiși tot timpul']],
  ];
  gen('dp-calmare', D, 'Emoțiile', [1, 2], (rng) => {
    const [q, c, w] = pick(rng, CALMARE);
    return ex(D, 'Emoțiile', q, c, w, rng, { visual: '🧘' });
  });


  // ---------- Ritmul decorativ (arte) ----------
  const DECOR = [['🔴', '🔵', '🟡', '🟢', '🟣'], ['⭐', '❤️', '🔷', '🌙', '🍀'], ['🟥', '🟨', '🟦', '🟩', '🟪'], ['🌸', '🌼', '🌻', '🌷', '🍁']];
  gen('ar-ritm-decorativ', A, 'Ritmul decorativ', [1, 2, 3, 4], (rng) => {
    const set = pick(rng, DECOR);
    const model = pick(rng, ['AB', 'AAB', 'ABB', 'ABC', 'AABB', 'ABAC', 'ABCB']);
    const simb = sample(rng, set, 3);
    const unitate = [...model].map((c) => simb[c.charCodeAt(0) - 65]);
    const lung = range(unitate.length + 2, unitate.length * 2 + 1, rng);
    const sir = Array.from({ length: lung }, (_, i) => unitate[i % unitate.length]);
    return ex(A, 'Ritmul decorativ', 'Ce urmează în modelul decorativ?', unitate[lung % unitate.length], set, rng, { visual: sir.join('') + '❓', explicatie: `Modelul se repetă: ${unitate.join('')}.` });
  });
  // ---------- Dezvoltare personală: fapte, situații, ziua mea ----------
  if (B.date.BUNE) gen('dp-fapte', D, 'Eu și ceilalți', [1, 2], (rng) => rng() < 0.6
    ? ex(D, 'Eu și ceilalți', 'Care este o faptă bună?', pick(rng, B.date.BUNE), sample(rng, B.date.RELE, 3), rng, { visual: '👍' })
    : ex(D, 'Eu și ceilalți', 'Care faptă NU este frumoasă?', pick(rng, B.date.RELE), sample(rng, B.date.BUNE, 3), rng, { visual: '🙅' }));
  if (B.date.CE_FACI) gen('dp-ce-faci', D, 'Eu și ceilalți', [1, 2], (rng) => {
    const [s, c, w] = pick(rng, B.date.CE_FACI);
    return ex(D, 'Eu și ceilalți', `Ce e bine să faci? ${s}`, c, w, rng, { visual: '🤔' });
  });
  const ZIUA = ['mă trezesc', 'mă spăl pe față și pe dinți', 'mă îmbrac', 'iau micul dejun', 'plec la școală', 'învăț la școală', 'iau prânzul', 'îmi fac temele', 'mă joc afară', 'iau cina', 'fac baie', 'mă culc'];
  const ZIUA_TU = ['te trezești', 'te speli pe față și pe dinți', 'te îmbraci', 'iei micul dejun', 'pleci la școală', 'înveți la școală', 'iei prânzul', 'îți faci temele', 'te joci afară', 'iei cina', 'faci baie', 'te culci'];
  gen('dp-ziua-mea', D, 'Ziua mea', [1, 2], (rng) => {
    const i = range(0, ZIUA.length - 2, rng);
    // seara (cină, baie, culcare) ne și spălăm pe dinți și ne îmbrăcăm în pijama: nu le dăm ca variante greșite
    const alte = ZIUA.filter((_, j) => (j < i - 1 || j > i + 2) && !(i >= 8 && (j === 1 || j === 2)));
    return rng() < 0.5
      ? ex(D, 'Ziua mea', `Ce faci de obicei după ce ${ZIUA_TU[i]}?`, ZIUA[i + 1], sample(rng, alte, 3), rng, { visual: '🕘' })
      : ex(D, 'Ziua mea', `Ce faci de obicei înainte să ${ZIUA_TU[i + 1]}?`, ZIUA[i], sample(rng, alte, 3), rng, { visual: '🕘' });
  });


  // ---------- Unește coloana A cu coloana B ----------
  const { potrivire } = B.u;
  potrivire('pt-ar-amestec', A, 'Culorile', [2, 3, 4], AMESTEC.map(([a, b, c]) => [`${a} + ${b}`, c]), [], {
    enunt: 'Unește fiecare amestec cu culoarea care se obține.',
    coloane: ['Amestecul', 'Culoarea'],
    intrebare: (a) => `Ce culoare obținem din ${a}?`,
  });
  potrivire('pt-ar-artisti', A, 'Artiști și meserii', [1, 2, 3, 4], ARTISTI_MESERII.map(([m, f]) => [m, f]), [], {
    enunt: 'Unește fiecare artist cu ce face.',
    coloane: ['Cine', 'Ce face'],
    intrebare: (a) => `Ce face ${a}?`,
  });
  potrivire('pt-ar-pictori', A, 'Artiști', [3, 4], ARTISTI, [], { enunt: 'Unește fiecare artist cu ce l-a făcut cunoscut.', coloane: ['Artistul', 'Ce a făcut'], intrebare: (a) => `Cine a fost ${a}?`, n: 3 });
  potrivire('pt-dp-emotii', D, 'Emoțiile', [1, 2], EMOTII, [], { enunt: 'Unește fiecare față cu emoția pe care o arată.', coloane: ['Fața', 'Emoția'], intrebare: (a) => `Ce emoție arată ${a}?` });
  potrivire('pt-dp-igiena', D, 'Igiena', [1, 2], IGIENA.map(([o, f]) => [o, f]), [], { enunt: 'Unește fiecare obiect cu folosul lui.', coloane: ['Obiectul', 'La ce folosește'], intrebare: (a) => `La ce folosim ${a}?` });
  if (B.date.MESERII) potrivire('pt-dp-meserii', D, 'Meseriile', [1, 2], B.date.MESERII.map(([m, f]) => [m, f]), [], { enunt: 'Unește fiecare meserie cu ce face omul care o are.', coloane: ['Meseria', 'Ce face'], intrebare: (a) => `Ce face ${a}?`, n: 3 });

})();
