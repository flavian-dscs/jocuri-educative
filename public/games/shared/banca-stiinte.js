/*
 * Banca de științe / explorarea mediului (clasele I–IV): animale, plante, corpul omenesc, materiale,
 * anotimpuri, stările apei, Sistemul Solar. Din tabele se formează automat sute de întrebări.
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  const { pick, sample, range, ex, gen, intrus } = B.u;
  const S = 'stiinte';
  const e = (topic, prompt, corect, gresite, rng, extra) => ex(S, topic, prompt, corect, gresite, rng, extra);
  /** Forma articulată a numelui de animal („albină” → „albina”, „urs polar” → „ursul polar”). */
  const art = (nume) => {
    const [w, ...rest] = nume.split(' ');
    const fem = { vulpe: 'vulpea', ciocănitoare: 'ciocănitoarea', flamingo: 'flamingo' };
    const a = fem[w] || (w.endsWith('ie') ? w.slice(0, -1) + 'a'
      : w.endsWith('ă') ? w.slice(0, -1) + 'a'
      : w.endsWith('e') ? w + 'le'
      : w.endsWith('u') ? w + 'l'
      : w + 'ul');
    return [a, ...rest].join(' ');
  };

  // ---------- Animale ----------
  const GRUPE = {
    mamifere: 'vacă:🐄 câine:🐶 pisică:🐱 cal:🐴 oaie:🐑 capră:🐐 porc:🐷 iepure:🐰 lup:🐺 vulpe:🦊 urs:🐻 leu:🦁 tigru:🐯 elefant:🐘 girafă:🦒 zebră:🦓 delfin:🐬 balenă:🐋 liliac:🦇 veveriță:🐿️ căprioară:🦌 cămilă:🐪 maimuță:🐒 arici:🦔 șoarece:🐭',
    păsări: 'găină:🐔 rață:🦆 gâscă barză vultur:🦅 bufniță:🦉 porumbel:🕊️ vrabie pinguin:🐧 papagal:🦜 lebădă:🦢 pelican flamingo:🦩 struț curcan:🦃',
    pești: 'crap știucă păstrăv rechin:🦈 somn caras ton',
    reptile: 'șarpe:🐍 șopârlă:🦎 crocodil:🐊 broască-țestoasă:🐢',
    amfibieni: 'broască:🐸 salamandră triton',
    insecte: 'albină:🐝 fluture:🦋 furnică:🐜 buburuză:🐞 muscă:🪰 țânțar:🦟 lăcustă:🦗 gândac:🪲',
  };
  const ANIMALE = [];
  for (const [g, txt] of Object.entries(GRUPE))
    for (const w of txt.split(' ')) {
      const [nume, emoji] = w.split(':');
      ANIMALE.push({ nume: nume.replace('-', ' '), emoji, grupa: g });
    }
  const EM = Object.fromEntries(ANIMALE.map((a) => [a.nume, a.emoji]));
  const GRUPA_UNU = { mamifere: 'mamifer', păsări: 'pasăre', pești: 'pește', reptile: 'reptilă', amfibieni: 'amfibian', insecte: 'insectă' };

  gen('st-grupa-animal', S, 'Grupele de animale', [3, 4], (rng) => {
    const a = pick(rng, ANIMALE);
    return e('Grupele de animale', `Din ce grupă face parte ${art(a.nume)}?`, a.grupa, Object.keys(GRUPE), rng, {
      visual: a.emoji,
      explicatie: { mamifere: 'Mamiferele își hrănesc puii cu lapte.', păsări: 'Păsările au pene, aripi și cioc și fac ouă.', pești: 'Peștii trăiesc în apă, au solzi și respiră prin branhii.', reptile: 'Reptilele au pielea acoperită cu solzi sau plăci și se târăsc ori merg pe picioare scurte.', amfibieni: 'Amfibienii trăiesc și în apă, și pe uscat; puii lor trăiesc în apă.', insecte: 'Insectele au 6 picioare și corpul din trei părți.' }[a.grupa],
    });
  }, ['3-stiinte-ciclul-animalelor', '2-explorare-animale-2']);
  gen('st-care-e-din-grupa', S, 'Grupele de animale', [2, 3, 4], (rng) => {
    const g = pick(rng, ['mamifere', 'păsări', 'pești', 'insecte', 'reptile']);
    const a = pick(rng, ANIMALE.filter((x) => x.grupa === g));
    const alte = sample(rng, ANIMALE.filter((x) => x.grupa !== g), 3);
    return e('Grupele de animale', `Care dintre acestea este ${GRUPA_UNU[g]}?`, a.nume, alte.map((x) => x.nume), rng, { explicatie: `${art(a.nume)[0].toUpperCase()}${art(a.nume).slice(1)} este ${GRUPA_UNU[g]}.${a.nume === 'delfin' || a.nume === 'balenă' || a.nume === 'liliac' ? ' Deși pare altfel, își hrănește puii cu lapte!' : ''}` });
  }, ['3-stiinte-ciclul-animalelor', '2-explorare-animale-2']);
  // fără animalele „care par din altă grupă” (delfinul, balena, liliacul, pinguinul, struțul): copilul ar putea alege după locul unde trăiesc
  const PAR_ALTFEL = ['delfin', 'balenă', 'liliac', 'pinguin', 'struț'];
  intrus('st-intrus-grupe', S, 'Grupele de animale', [2, 3, 4], Object.fromEntries(Object.entries(GRUPE).filter(([k]) => k !== 'amfibieni').map(([k, v]) => [k, v.split(' ').map((w) => w.split(':')[0].replace('-', ' ')).filter((x) => !PAR_ALTFEL.includes(x))])), ['3-stiinte-ciclul-animalelor', '2-explorare-animale-2'], { intrebare: 'Care animal este din altă grupă (mamifere, păsări, pești, reptile, insecte)?' });

  const INVELIS = {
    pene: ANIMALE.filter((a) => a.grupa === 'păsări').map((a) => a.nume),
    blană: 'vacă câine pisică cal oaie capră iepure lup vulpe urs leu tigru veveriță căprioară cămilă maimuță șoarece'.split(' '),
    solzi: ANIMALE.filter((a) => a.grupa === 'pești').map((a) => a.nume),
  };
  gen('st-invelis', S, 'Corpul animalelor', [1, 2, 3], (rng) => {
    const t = pick(rng, Object.keys(INVELIS));
    const corect = pick(rng, INVELIS[t]);
    const alte = sample(rng, Object.entries(INVELIS).filter(([k]) => k !== t).flatMap(([, l]) => l), 3);
    return e('Corpul animalelor', `Care animal are corpul acoperit cu ${t}?`, corect, alte, rng, { visual: EM[corect], explicatie: `${corect}: ${t}. ${t === 'pene' ? 'Păsările au pene.' : t === 'solzi' ? 'Peștii au solzi.' : 'Multe mamifere au blană.'}` });
  }, ['1-explorare-animalele-1', '2-explorare-animale-2']);

  const PUI = [['vacă', 'vițel'], ['cal', 'mânz'], ['oaie', 'miel'], ['capră', 'ied'], ['porc', 'purcel'], ['câine', 'cățel'], ['pisică', 'pisoi'], ['găină', 'puișor'], ['rață', 'rățușcă'], ['urs', 'ursuleț'], ['broască', 'mormoloc'], ['fluture', 'omidă'], ['leu', 'pui de leu']];
  gen('st-pui', S, 'Puii animalelor', [1, 2, 3], (rng) => {
    const [a, p] = pick(rng, PUI);
    return e('Puii animalelor', `Cum se numește puiul de ${a}?`, p, sample(rng, PUI.filter((x) => x[0] !== a).map((x) => x[1]), 3), rng, { visual: EM[a] });
  }, ['1-explorare-animalele-1', '3-stiinte-ciclul-animalelor']);
  gen('st-mama-puiului', S, 'Puii animalelor', [1, 2], (rng) => {
    const [a, p] = pick(rng, PUI.filter(([, p]) => !p.startsWith('pui')));
    return e('Puii animalelor', `Al cui pui este ${p === 'omidă' || p === 'rățușcă' ? 'o' : 'un'} ${p}?`, a, sample(rng, PUI.filter((x) => x[0] !== a).map((x) => x[0]), 3), rng);
  }, ['1-explorare-animalele-1']);

  const MEDIU = {
    pădure: 'urs lup vulpe căprioară veveriță bufniță mistreț cerb râs ciocănitoare'.split(' '),
    'apă dulce (râuri, lacuri)': 'crap știucă păstrăv somn broască caras'.split(' '),
    'mări și oceane': 'delfin balenă rechin caracatiță meduză ton'.split(' '),
    'gospodăria omului': 'vacă oaie capră porc găină cal curcan'.split(' '),
    savană: 'leu girafă zebră elefant antilopă rinocer'.split(' '),
    deșert: 'cămilă scorpion șopârlă-de-deșert'.split(' ').map((x) => x.replace(/-/g, ' ')),
    'ținuturi polare': 'urs polar|pinguin|vulpe polară'.split('|'),
  };
  gen('st-mediu', S, 'Mediul de viață', [1, 2, 3, 4], (rng) => {
    const m = pick(rng, Object.keys(MEDIU));
    const a = pick(rng, MEDIU[m]);
    return e('Mediul de viață', `Unde trăiește ${art(a)}?`, m, Object.keys(MEDIU), rng, { visual: EM[a] });
  }, ['1-explorare-animalele-1', '2-explorare-animale-2', '4-stiinte-lanturi-trofice']);
  intrus('st-intrus-mediu', S, 'Mediul de viață', [2, 3, 4], MEDIU, ['2-explorare-animale-2']);

  const DOMESTICE = 'vacă oaie capră porc găină rață cal câine pisică gâscă curcan'.split(' ');
  const SALBATICE = 'lup urs vulpe căprioară leu tigru veveriță mistreț zimbru râs elefant girafă'.split(' ');
  gen('st-domestic', S, 'Animale domestice și sălbatice', [1, 2], (rng) => {
    const dom = rng() < 0.5;
    const a = pick(rng, dom ? DOMESTICE : SALBATICE);
    return e('Animale domestice și sălbatice', `Care animal este ${dom ? 'domestic' : 'sălbatic'}?`, a, sample(rng, dom ? SALBATICE : DOMESTICE, 3), rng, {
      visual: EM[a],
      explicatie: dom ? 'Animalele domestice trăiesc pe lângă om, care le îngrijește.' : 'Animalele sălbatice trăiesc liber în natură.',
    });
  }, ['1-explorare-animalele-1']);

  const HRANA = {
    ierbivor: 'vacă oaie capră cal iepure căprioară girafă zebră elefant cămilă'.split(' '),
    carnivor: 'leu tigru lup crocodil rechin vultur bufniță pisică'.split(' '),
    omnivor: 'urs porc mistreț'.split(' '),
  };
  gen('st-hrana', S, 'Hrana animalelor', [2, 3, 4], (rng) => {
    const h = pick(rng, Object.keys(HRANA));
    const a = pick(rng, HRANA[h]);
    return e('Hrana animalelor', `Cum se hrănește ${art(a)}? Este…`, h, Object.keys(HRANA), rng, {
      visual: EM[a],
      explicatie: { ierbivor: 'Ierbivorele mănâncă plante.', carnivor: 'Carnivorele mănâncă alte animale.', omnivor: 'Omnivorele mănâncă și plante, și animale.' }[h],
    });
  }, ['2-explorare-animale-2', '4-stiinte-lanturi-trofice']);

  const SUNETE = [['câinele', 'latră'], ['pisica', 'miaună'], ['vaca', 'mugește'], ['oaia', 'behăie'], ['calul', 'nechează'], ['porcul', 'grohăie'], ['găina', 'cotcodăcește'], ['rața', 'măcăie'], ['lupul', 'urlă'], ['leul', 'rage'], ['albina', 'bâzâie'], ['broasca', 'orăcăie'], ['cocoșul', 'cântă „cucurigu”']];
  gen('st-sunete', S, 'Glasul animalelor', [1, 2], (rng) => {
    const [a, s] = pick(rng, SUNETE);
    return e('Glasul animalelor', `Ce face ${a}?`, s, sample(rng, SUNETE.filter((x) => x[0] !== a).map((x) => x[1]), 3), rng);
  }, ['1-explorare-animalele-1']);

  // ---------- Plante ----------
  const PARTE_MANCATA = {
    rădăcina: 'morcovul ridichea sfecla păstârnacul'.split(' '),
    frunzele: 'salata spanacul varza ștevia'.split(' '),
    fructul: 'mărul para cireașa pruna roșia castravetele ardeiul dovleacul'.split(' '),
    semințele: 'fasolea mazărea porumbul (boabele) grâul (boabele)'.replace(/ \(boabele\)/g, '_(boabele)').split(' ').map((x) => x.replace('_', ' ')),
    floarea: 'conopida broccoli'.split(' '),
  };
  gen('st-parte-mancata', S, 'Plantele', [1, 2, 3], (rng) => {
    const p = pick(rng, Object.keys(PARTE_MANCATA));
    return e('Plantele', `Când mâncăm ${pick(rng, PARTE_MANCATA[p])}, ce parte a plantei mâncăm?`, p, Object.keys(PARTE_MANCATA), rng);
  }, ['1-explorare-plantele-1', '2-explorare-plante-2']);
  const ARBORI = {
    'foioase (își pierd frunzele toamna)': 'stejarul fagul teiul salcâmul mesteacănul plopul arțarul nucul'.split(' '),
    'conifere (rășinoase, cu ace)': 'bradul molidul pinul ienupărul tisa'.split(' '),
  };
  gen('st-arbori', S, 'Plantele', [2, 3, 4], (rng) => {
    const t = pick(rng, Object.keys(ARBORI));
    return e('Plantele', `Ce fel de arbore este ${pick(rng, ARBORI[t])}?`, t, Object.keys(ARBORI), rng, { visual: t.startsWith('foioase') ? '🌳' : '🌲' });
  }, ['2-explorare-plante-2']);
  const PARTI_PLANTA = [
    ['rădăcina', 'ține planta în pământ și absoarbe apa'], ['tulpina', 'susține planta și duce apa la frunze'], ['frunza', 'produce hrana plantei folosind lumina'],
    ['floarea', 'din ea se formează fructul'], ['fructul', 'adăpostește semințele'], ['sămânța', 'din ea crește o plantă nouă'],
  ];
  gen('st-parti-planta', S, 'Plantele', [1, 2, 3], (rng) => {
    const [p, rol] = pick(rng, PARTI_PLANTA);
    return rng() < 0.5
      ? e('Plantele', `Care parte a plantei ${rol}?`, p, PARTI_PLANTA.map((x) => x[0]), rng, { visual: '🌱' })
      : e('Plantele', `Ce rol are ${p}?`, rol, PARTI_PLANTA.map((x) => x[1]), rng, { visual: '🌱' });
  }, ['1-explorare-plantele-1', '2-explorare-plante-2', '3-stiinte-ciclul-plantelor']);

  // ---------- Corpul omenesc ----------
  const SIMTURI = [['ochii', 'văzul', '👀'], ['urechile', 'auzul', '👂'], ['nasul', 'mirosul', '👃'], ['limba', 'gustul', '👅'], ['pielea', 'pipăitul', '🖐️']];
  gen('st-simturi', S, 'Simțurile', [1, 2, 3], (rng) => {
    const [o, s, em] = pick(rng, SIMTURI);
    return rng() < 0.5
      ? e('Simțurile', `Ce simț ${o === 'limba' || o === 'pielea' || o === 'nasul' ? 'ne dă' : 'ne dau'} ${o}?`, s, SIMTURI.map((x) => x[1]), rng, { visual: em })
      : e('Simțurile', `Cu ce organ avem simțul ${s.replace(/ul$/, 'ului')}?`, o, SIMTURI.map((x) => x[0]), rng, { visual: em });
  }, ['1-explorare-corpul-1']);
  const ORGANE = [
    ['inima', 'pompează sângele în tot corpul', 'sistemul circulator', '❤️'], ['plămânii', 'ne ajută să respirăm', 'sistemul respirator', '🫁'],
    ['stomacul', 'digeră (transformă) hrana', 'sistemul digestiv', '🍽️'], ['creierul', 'conduce tot corpul și ne ajută să gândim', 'sistemul nervos', '🧠'],
    ['rinichii', 'curăță sângele și formează urina', 'sistemul excretor', ''], ['intestinele', 'preiau substanțele hrănitoare din hrană', 'sistemul digestiv', ''],
    ['oasele', 'susțin corpul și protejează organele', 'sistemul osos', '🦴'], ['mușchii', 'ne ajută să ne mișcăm', 'sistemul muscular', '💪'],
    ['vasele de sânge', 'duc sângele prin corp', 'sistemul circulator', ''], ['nervii', 'duc mesajele de la creier la corp', 'sistemul nervos', ''],
  ];
  gen('st-organe', S, 'Corpul omenesc', [2, 3, 4], (rng, grade) => {
    const [o, rol, sistem, em] = pick(rng, ORGANE);
    const t = range(0, grade >= 4 ? 2 : 1, rng);
    if (t === 0) return e('Corpul omenesc', `Care organ ${rol}?`, o, ORGANE.filter((x) => x[1] !== rol).map((x) => x[0]), rng, { visual: em });
    if (t === 1) return e('Corpul omenesc', `Ce rol au/are ${o}?`, rol, ORGANE.filter((x) => x[0] !== o).map((x) => x[1]), rng, { visual: em });
    return e('Corpul omenesc', `Din ce sistem al corpului fac parte ${o}?`.replace('fac parte inima', 'face parte inima').replace('fac parte stomacul', 'face parte stomacul').replace('fac parte creierul', 'face parte creierul'), sistem, [...new Set(ORGANE.map((x) => x[2]))], rng, { visual: em });
  }, ['3-stiinte-organe-3', '3-stiinte-schelet-muschi', '4-stiinte-sisteme-4']);

  // ---------- Materiale ----------
  const OBIECT_MATERIAL = [
    ['geamul', 'sticlă'], ['cuiul', 'metal'], ['masa din bucătărie', 'lemn'], ['anvelopa', 'cauciuc'], ['punga de cumpărături', 'plastic'], ['puloverul de iarnă', 'lână'],
    ['caietul', 'hârtie'], ['lingura', 'metal'], ['ghetele', 'piele'], ['tricoul', 'bumbac'], ['cutia de carton', 'carton'], ['sticla de apă minerală', 'plastic'],
    ['borcanul', 'sticlă'], ['creionul', 'lemn'], ['cheia', 'metal'], ['oala de gătit', 'metal'], ['cizmele de cauciuc', 'cauciuc'], ['oglinda', 'sticlă'],
  ];
  const MATERIALE = [...new Set(OBIECT_MATERIAL.map((x) => x[1]))];
  gen('st-material', S, 'Materiale', [1, 2, 3], (rng) => {
    const [o, m] = pick(rng, OBIECT_MATERIAL);
    return e('Materiale', `Din ce material este făcut(ă) de obicei ${o}?`, m, MATERIALE, rng);
  }, ['3-stiinte-materiale']);
  const PROPR = [
    ['este atras(ă) de magnet', 'un cui de fier|o agrafă de birou|un ac de cusut|o piuliță de fier', 'o gumă de șters|o bucată de lemn|o foaie de hârtie|un pahar de sticlă|o lingură de plastic|o monedă de aluminiu (din folie)'.replace(' (din folie)', '')],
    ['plutește pe apă', 'un dop de plută|o bucată de lemn|o frunză uscată|o minge de plastic|un băț', 'o piatră|un cui|o cheie de fier|o bilă de sticlă|o monedă'],
    ['lasă lumina să treacă (este transparent)', 'geamul|apa curată|folia transparentă|paharul de sticlă', 'peretele|ușa de lemn|cartea|tabla de fier|cartonul'],
    ['conduce curentul electric', 'firul de cupru|cuiul de fier|folia de aluminiu|lingura de metal', 'rigla de plastic|mănușa de cauciuc|creionul de lemn|foaia de hârtie|paharul de sticlă'],
  ];
  gen('st-proprietati', S, 'Proprietățile materialelor', [2, 3, 4], (rng) => {
    const [p, da, nu] = pick(rng, PROPR);
    return e('Proprietățile materialelor', `Care dintre acestea ${p}?`, pick(rng, da.split('|')), sample(rng, nu.split('|'), 3), rng);
  }, ['2-explorare-magnet-lumina', '3-stiinte-materiale', '4-stiinte-electricitate']);

  // ---------- Anotimpuri și luni ----------
  const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
  const ANOTIMP = (i) => ['iarna', 'iarna', 'primăvara', 'primăvara', 'primăvara', 'vara', 'vara', 'vara', 'toamna', 'toamna', 'toamna', 'iarna'][i];
  gen('st-luna-anotimp', S, 'Anotimpurile', [1, 2, 3], (rng) => {
    const i = range(0, 11, rng);
    return e('Anotimpurile', `În ce anotimp este luna ${LUNI[i]}?`, ANOTIMP(i), ['iarna', 'primăvara', 'vara', 'toamna'], rng, {
      explicatie: `${ANOTIMP(i)[0].toUpperCase() + ANOTIMP(i).slice(1)}: ${LUNI.filter((_, j) => ANOTIMP(j) === ANOTIMP(i)).join(', ')}.`,
    });
  }, ['1-explorare-anotimpurile']);
  gen('st-luna-urmatoare', S, 'Lunile anului', [1, 2], (rng) => {
    const i = range(0, 11, rng);
    return e('Lunile anului', `Ce lună urmează după ${LUNI[i]}?`, LUNI[(i + 1) % 12], [LUNI[(i + 11) % 12], LUNI[(i + 2) % 12], LUNI[(i + 6) % 12]], rng);
  }, ['1-explorare-anotimpurile']);
  const SEMNE_ANOTIMP = {
    primăvara: ['înfloresc ghioceii', 'se întorc berzele', 'înfrunzesc copacii', 'apar mieii'],
    vara: ['se coc cireșele', 'e cel mai cald', 'se seceră grâul', 'copiii sunt în vacanța mare'],
    toamna: ['cad frunzele', 'se culeg strugurii', 'pleacă păsările călătoare', 'începe școala'],
    iarna: ['ninge', 'îngheață lacurile', 'facem oameni de zăpadă', 'mergem cu colindul'],
  };
  gen('st-semne-anotimp', S, 'Anotimpurile', [1, 2], (rng) => {
    const a = pick(rng, Object.keys(SEMNE_ANOTIMP));
    return e('Anotimpurile', `În ce anotimp ${pick(rng, SEMNE_ANOTIMP[a])}?`, a, Object.keys(SEMNE_ANOTIMP), rng);
  }, ['1-explorare-anotimpurile']);

  // ---------- Apa ----------
  const APA = [
    ['Gheața se transformă în apă când…', 'se încălzește (se topește)', ['se răcește', 'stă la întuneric', 'e pusă în congelator']],
    ['Apa se transformă în gheață când…', 'se răcește foarte tare (îngheață)', ['fierbe', 'stă la soare', 'e amestecată']],
    ['Apa care fierbe se transformă în…', 'vapori (abur)', ['gheață', 'nisip', 'sare']],
    ['Cum se numește trecerea apei din lichid în vapori?', 'evaporare', ['topire', 'înghețare', 'condensare']],
    ['Cum se numește trecerea din vapori în picături de apă?', 'condensare', ['evaporare', 'topire', 'înghețare']],
    ['Cum se numește trecerea din gheață în apă?', 'topire', ['înghețare', 'evaporare', 'condensare']],
    ['Cum se numește trecerea din apă în gheață?', 'înghețare (solidificare)', ['topire', 'evaporare', 'condensare']],
    ['În ce stare este gheața?', 'solidă', ['lichidă', 'gazoasă']],
    ['În ce stare este apa din pahar?', 'lichidă', ['solidă', 'gazoasă']],
    ['În ce stare sunt vaporii de apă?', 'gazoasă', ['solidă', 'lichidă']],
    ['Din ce se formează norii?', 'din picături mici de apă', ['din fum', 'din vată', 'din praf']],
    ['La câte grade îngheață apa?', '0 grade Celsius', ['100 de grade', '10 grade', '50 de grade']],
    ['La câte grade fierbe apa?', '100 de grade Celsius', ['0 grade', '50 de grade', '30 de grade']],
  ];
  gen('st-apa', S, 'Apa și stările ei', [2, 3, 4], (rng) => {
    const [q, c, w] = pick(rng, APA);
    return e('Apa și stările ei', q, c, w, rng, { visual: '💧' });
  }, ['2-explorare-apa-2', '4-stiinte-transformari']);

  // ---------- Sistemul Solar ----------
  const PLANETE = ['Mercur', 'Venus', 'Pământ', 'Marte', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'];
  const FAPTE = [
    ['Care este cea mai mare planetă?', 'Jupiter'], ['Care planetă este cea mai apropiată de Soare?', 'Mercur'], ['Care planetă are inele mari, ușor de văzut?', 'Saturn'],
    ['Care planetă este numită „planeta roșie”?', 'Marte'], ['Pe ce planetă trăim?', 'Pământ'], ['Care planetă este cea mai depărtată de Soare?', 'Neptun'],
    ['Care planetă este cea mai fierbinte?', 'Venus'],
  ];
  gen('st-planete', S, 'Sistemul Solar', [3, 4], (rng) => {
    if (rng() < 0.5) {
      const [q, c] = pick(rng, FAPTE);
      return e('Sistemul Solar', q, c, PLANETE, rng, { visual: '🪐' });
    }
    const i = range(0, 6, rng);
    return e('Sistemul Solar', `Ce planetă urmează după ${PLANETE[i]}, pornind de la Soare?`, PLANETE[i + 1], PLANETE.filter((_, j) => j !== i + 1 && j !== i), rng, { visual: '☀️', explicatie: `De la Soare: ${PLANETE.join(', ')}.` });
  }, ['3-stiinte-pamantul-3']);

  // ---------- Fructe și legume, viu și neviu, anotimpurile (clasele I–II) ----------
  const FRUCTE = 'măr:🍎 pară:🍐 banană:🍌 portocală:🍊 lămâie:🍋 cireașă:🍒 căpșună:🍓 struguri:🍇 pepene-verde:🍉 piersică:🍑 kiwi:🥝 ananas:🍍 mango:🥭 afine:🫐 caisă prună zmeură gutuie vișină mandarină'.split(' ');
  const LEGUME = 'morcov:🥕 cartof:🥔 ceapă:🧅 usturoi:🧄 ardei:🫑 castravete:🥒 broccoli:🥦 salată:🥬 vânătă:🍆 porumb:🌽 mazăre:🫛 varză dovlecel ridiche fasole spanac sfeclă țelină conopidă'.split(' ');
  const FL = [...FRUCTE.map((x) => [x, 'fruct']), ...LEGUME.map((x) => [x, 'legumă'])].map(([x, t]) => { const [n, em] = x.split(':'); return [n.replace('-', ' '), em, t]; });
  gen('st-fruct-leguma', S, 'Fructe și legume', [1, 2], (rng) => {
    const [n, em, t] = pick(rng, FL);
    return e('Fructe și legume', `${n[0].toUpperCase() + n.slice(1)}: fruct sau legumă?`, t, ['fruct', 'legumă'], rng, { visual: em, explicatie: t === 'fruct' ? 'Fructele sunt de obicei dulci și cresc din floare; au semințe.' : 'Legumele sunt rădăcini, frunze, tulpini sau alte părți ale plantelor pe care le gătim sau le mâncăm crude.' });
  }, ['1-explorare-plantele-1', '2-explorare-plante-2']);
  intrus('st-intrus-fructe', S, 'Fructe și legume', [1, 2], { fructe: FRUCTE.map((x) => x.split(':')[0].replace('-', ' ')), legume: LEGUME.map((x) => x.split(':')[0]) }, ['1-explorare-plantele-1']);
  const VII = 'câinele pisica copacul floarea omul furnica albina peștele iarba ciuperca vrabia broasca fluturele melcul râma bradul vaca grâul'.split(' ');
  const NEVII = 'piatra mingea scaunul norul apa cartea bicicleta creionul nisipul ceasul telefonul cana muntele robotul păpușa ghiozdanul masa zăpada'.split(' ');
  gen('st-viu', S, 'Viețuitoare și lucruri', [1, 2], (rng) => {
    const viu = rng() < 0.5;
    const x = pick(rng, viu ? VII : NEVII);
    return e('Viețuitoare și lucruri', `Ce este ${x}?`, viu ? 'o viețuitoare (ființă vie)' : 'un lucru fără viață', ['o viețuitoare (ființă vie)', 'un lucru fără viață'], rng, { visual: viu ? '🌱' : '🪨', explicatie: 'Viețuitoarele se nasc, se hrănesc, cresc, se înmulțesc și mor. Lucrurile nu fac asta.' });
  }, ['1-explorare-animalele-1', '1-explorare-plantele-1']);
  const ANOTIMP_FAPTE = {
    iarna: ['ne dăm cu sania', 'facem om de zăpadă', 'apar țurțurii la streașină', 'lacurile îngheață', 'patinăm pe gheață', 'sărbătorim Crăciunul', 'ursul doarme în bârlog', 'zilele sunt cele mai scurte'],
    primăvara: ['înfloresc ghioceii', 'se întorc berzele', 'dăruim mărțișoare', 'înfloresc pomii', 'se topește zăpada', 'apar primii muguri', 'ies din pământ lalelele'],
    vara: ['facem baie în mare', 'este cea mai mare căldură', 'avem vacanța mare', 'se coc pepenii', 'se seceră grâul', 'zilele sunt cele mai lungi', 'se coc caisele'],
    toamna: ['cad frunzele', 'începe școala', 'se culeg strugurii', 'păsările călătoare pleacă spre țările calde', 'frunzele se îngălbenesc', 'veverița adună alune pentru iarnă', 'se culeg dovlecii'],
  };
  gen('st-anotimp-fapte', S, 'Anotimpurile', [1, 2], (rng) => {
    const a = pick(rng, Object.keys(ANOTIMP_FAPTE));
    const f = pick(rng, ANOTIMP_FAPTE[a]);
    return e('Anotimpurile', `În ce anotimp ${f}?`, a, Object.keys(ANOTIMP_FAPTE), rng, { visual: { iarna: '❄️', primăvara: '🌷', vara: '☀️', toamna: '🍂' }[a] });
  }, ['1-explorare-anotimpurile']);


  // ---------- Unește coloana A cu coloana B ----------
  B.u.potrivire('pt-st-pui', S, 'Puii animalelor', [1, 2, 3], PUI.filter((p) => !p[1].startsWith('pui de')), ['1-explorare-animalele-1', '2-explorare-animale-2'], {
    enunt: 'Unește fiecare animal cu puiul lui.',
    coloane: ['Animalul', 'Puiul'],
    intrebare: (a) => `Cum se numește puiul de ${a}?`,
  });

})();
