/*
 * Banca de limba română: din tabelele de mai jos se formează automat sute de întrebări.
 * Cuvintele sunt scrise despărțite în silabe („ca-să”); după „:” poate urma un emoji.
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  const { pick, shuffle, range, sample, ex, gen, intrus } = B.u;
  const R = 'romana';
  const e = (topic, prompt, corect, gresite, rng, extra) => ex(R, topic, prompt, corect, gresite, rng, extra);

  // ---------- Cuvinte despărțite în silabe (după regulile școlare); după „:” urmează un emoji ----------
  const CUVINTE = `pom:🌳 nas:👃 urs:🐻 lup:🐺 cal:🐴 pat:🛏️ nor:☁️ os:🦴 măr:🍎 tren:🚂 leu:🦁 cuc stup ger:🥶 cer ceas:⌚ stea:⭐ zid:🧱 lac sat drum fag ac:🪡 gât dop fir sac brad:🌲 pai zmeu:🪁 melc:🐌 cort:⛺ gem:🍯 nuc cuib:🪺 vânt nod pod:🌉 joc loc cap bec:💡
ma-mă ta-tă ca-să:🏠 ma-să ra-ță:🦆 ca-pră:🐐 oa-ie:🐑 vul-pe:🦊 pa-tă min-ge:⚽ car-te:📘 floa-re:🌸 soa-re:☀️ lu-nă:🌙 ploa-ie:🌧️ ca-nă cu-țit:🔪 pa-har per-nă u-șă:🚪 sca-un:🪑 va-por:🚢 trac-tor:🚜 co-pac:🌳 frun-ză:🍃 iar-bă ba-lon:🎈 cas-tel:🏰 pan-tof:👞 fu-lar:🧣 pâi-ne:🍞 lap-te:🥛 brân-ză:🧀 mor-cov:🥕 pa-ră:🍐 pru-nă pa-să-re:🐦 bu-nic fra-te so-ră mun-te:⛰️ ma-re:🌊 nu-că:🌰 ie-pu-re:🐰 ca-iet:📒 gu-mă ri-glă:📏 pi-cior:🦵 gu-ră:👄 de-get pal-mă:✋ ca-dou:🎁 to-bă:🥁 clo-poț:🔔 șar-pe:🐍 del-fin:🐬 zim-bru ghe-te:👢 cuș-tă cerc:⭕ co-pil:🧒 fa-tă:👧 bă-iat:👦 cla-să stra-dă du-lap ta-blă pe-nar pa-lat
lin-gu-ră:🥄 vi-oa-ră:🎻 chi-ta-ră:🎸 fe-reas-tră:🪟 ma-și-nă:🚗 a-vi-on:✈️ au-to-buz:🚌 ra-che-tă:🚀 pi-si-că:🐱 că-țel:🐶 broas-că:🐸 al-bi-nă:🐝 flu-tu-re:🦋 fur-ni-că:🐜 a-rici:🦔 gă-i-nă:🐔 mai-mu-ță:🐒 e-le-fant:🐘 gi-ra-fă:🦒 ba-le-nă:🐋 pin-guin:🐧 cro-co-dil:🐊 um-bre-lă:☂️ mă-nu-și:🧤 că-ma-șă:👕 ghioz-dan:🎒 pă-pu-șă:🪆 gră-di-nă pă-du-re:🌲 ză-pa-dă:❄️ pă-mânt pă-trat:🟥 bu-ni-că:👵 ve-ci-nă le-gu-mă fân-tâ-nă gă-lea-tă:🪣 ar-bo-re
ve-ve-ri-ță:🐿️ bi-ci-cle-tă:🚲 cio-co-la-tă:🍫 în-ghe-ța-tă:🍦 pră-ji-tu-ră:🍰 pă-lă-ri-e:👒 ca-ră-mi-dă:🧱 lo-cu-in-ță`
    .split(/\s+/)
    .filter(Boolean);
  const EMOJI = {};
  const SILABIFICATE = CUVINTE.map((w) => {
    const [c, em] = w.split(':');
    if (em) EMOJI[c] = em;
    return c;
  });
  const cuvant = (s) => s.replace(/-/g, '');
  const silabe = (s) => s.split('-');
  const ALFABET = 'a ă â b c d e f g h i î j k l m n o p q r s ș t ț u v w x y z'.split(' ');
  const pozitie = (l) => ALFABET.indexOf(l);

  /** Despărțiri greșite: mutăm o graniță cu o literă la stânga sau la dreapta. */
  function despartiriGresite(s, rng) {
    const w = cuvant(s);
    const gr = [];
    let p = 0;
    for (const x of silabe(s).slice(0, -1)) gr.push((p += x.length));
    const variante = new Set();
    for (let t = 0; t < 30 && variante.size < 5; t++) {
      const g = [...gr];
      const i = range(0, g.length - 1, rng);
      g[i] += rng() < 0.5 ? -1 : 1;
      if (g[i] <= 0 || g[i] >= w.length || (i > 0 && g[i] <= g[i - 1]) || (i < g.length - 1 && g[i] >= g[i + 1])) continue;
      let out = '';
      let last = 0;
      for (const x of g) (out += w.slice(last, x) + '-'), (last = x);
      out += w.slice(last);
      if (out !== s) variante.add(out);
    }
    if (gr.length >= 2) variante.add(silabe(s).slice(0, 2).join('') + '-' + silabe(s).slice(2).join('-'));
    return [...variante];
  }

  const cuEmoji = SILABIFICATE.filter((s) => EMOJI[s]);

  gen('ro-silabe-numar', R, 'Silaba', [1, 2], (rng) => {
    const s = pick(rng, SILABIFICATE);
    const n = silabe(s).length;
    return e('Silaba', `Câte silabe are cuvântul „${cuvant(s)}”?`, n, [1, 2, 3, 4, 5].filter((x) => x !== n), rng, { visual: EMOJI[s], explicatie: `Batem din palme: ${silabe(s).join(' – ')} → ${n} ${n === 1 ? 'silabă' : 'silabe'}.` });
  }, ['1-romana-silaba']);

  gen('ro-silabe-despartire', R, 'Despărțirea în silabe', [2, 3, 4], (rng) => {
    const s = pick(rng, SILABIFICATE.filter((x) => silabe(x).length >= 2));
    return e('Despărțirea în silabe', `Cum se desparte corect în silabe cuvântul „${cuvant(s)}”?`, s, despartiriGresite(s, rng), rng, { visual: EMOJI[s], explicatie: `Corect: ${s}.` });
  }, ['2-romana-despartire-silabe', '1-romana-silaba']);

  gen('ro-silabe-formeaza', R, 'Formează cuvântul', [1, 2], (rng) => {
    const s = pick(rng, SILABIFICATE.filter((x) => silabe(x).length >= 2));
    const p = silabe(s);
    const alte = new Set();
    for (let t = 0; t < 40 && alte.size < 3; t++) {
      const v = shuffle(rng, p).join('');
      if (v !== cuvant(s)) alte.add(v);
    }
    if (!alte.size) alte.add(p.slice().reverse().join(''));
    return e('Formează cuvântul', `Formează cuvântul din silabele: ${shuffle(rng, p).join(' – ')}`, cuvant(s), [...alte], rng, { visual: EMOJI[s] });
  }, ['1-romana-silaba']);

  gen('ro-litera-prima', R, 'Sunetul și litera', [1], (rng) => {
    const s = pick(rng, SILABIFICATE);
    const w = cuvant(s);
    return e('Sunetul și litera', `Cu ce literă începe cuvântul „${w}”?`, w[0], sample(rng, ALFABET.filter((l) => l !== w[0] && !'qwxy'.includes(l)), 3), rng, { visual: EMOJI[s] });
  }, ['1-romana-sunetul']);

  gen('ro-litera-ultima', R, 'Sunetul și litera', [1], (rng) => {
    const s = pick(rng, SILABIFICATE);
    const w = cuvant(s);
    const u = w[w.length - 1];
    return e('Sunetul și litera', `Cu ce literă se termină cuvântul „${w}”?`, u, sample(rng, ALFABET.filter((l) => l !== u && !'qwxy'.includes(l)), 3), rng, { visual: EMOJI[s] });
  }, ['1-romana-sunetul']);

  gen('ro-litere-numar', R, 'Sunetul și litera', [1, 2], (rng) => {
    const s = pick(rng, SILABIFICATE.filter((x) => cuvant(x).length <= 8 && !/ch|gh|ce|ci|ge|gi/.test(cuvant(x))));
    const n = cuvant(s).length;
    return e('Sunetul și litera', `Câte litere are cuvântul „${cuvant(s)}”?`, n, [n - 1, n + 1, n + 2, n - 2].filter((x) => x > 0), rng, { visual: EMOJI[s], explicatie: `${cuvant(s).split('').join(' – ')}: ${n} litere.` });
  }, ['1-romana-sunetul']);

  gen('ro-litera-lipsa', R, 'Litera care lipsește', [1, 2], (rng) => {
    const s = pick(rng, cuEmoji.filter((x) => cuvant(x).length >= 3));
    const w = cuvant(s);
    const i = range(1, w.length - 1, rng);
    const l = w[i];
    const vocale = 'aăâeiîou';
    const din = vocale.includes(l) ? vocale.split('') : 'bcdfghjlmnprsștțvz'.split('');
    return e('Litera care lipsește', `Ce literă lipsește? ${w.slice(0, i)}_${w.slice(i + 1)}`, l, sample(rng, din.filter((x) => x !== l), 3), rng, { visual: EMOJI[s], explicatie: `Cuvântul este „${w}”.` });
  }, ['1-romana-vocale', '1-romana-consoane']);

  gen('ro-incepe-cu', R, 'Sunetul și litera', [1], (rng) => {
    const toate = shuffle(rng, SILABIFICATE.map(cuvant));
    const a = toate[0];
    const alte = toate.filter((w) => w[0] !== a[0]).slice(0, 3);
    return e('Sunetul și litera', `Care cuvânt începe cu litera „${a[0]}”?`, a, alte, rng);
  }, ['1-romana-sunetul']);

  gen('ro-alfabet-vecini', R, 'Alfabetul', [1, 2], (rng) => {
    const i = range(1, ALFABET.length - 2, rng);
    const dupa = rng() < 0.5;
    const r = ALFABET[dupa ? i + 1 : i - 1];
    return e('Alfabetul', dupa ? `Ce literă urmează după „${ALFABET[i]}” în alfabet?` : `Ce literă este înainte de „${ALFABET[i]}” în alfabet?`, r, [ALFABET[dupa ? i - 1 : i + 1], ALFABET[i], ALFABET[(i + 2) % ALFABET.length], ALFABET[Math.max(0, i - 2)]], rng, {
      explicatie: `… ${ALFABET.slice(Math.max(0, i - 2), i + 3).join(', ')} …`,
    });
  }, ['2-romana-alfabetul']);

  gen('ro-alfabetic-primul', R, 'Ordinea alfabetică', [2, 3, 4], (rng) => {
    const toate = shuffle(rng, SILABIFICATE.map(cuvant));
    const patru = [];
    for (const w of toate) if (!patru.some((x) => x[0] === w[0])) if (patru.push(w) === 4) break;
    const primul = [...patru].sort((a, b) => pozitie(a[0]) - pozitie(b[0]))[0];
    return e('Ordinea alfabetică', 'Care cuvânt este primul în ordine alfabetică?', primul, patru, rng, { explicatie: `Ne uităm la prima literă: ${[...patru].sort((a, b) => pozitie(a[0]) - pozitie(b[0])).map((w) => w[0]).join(', ')}.` });
  }, ['2-romana-alfabetul']);

  // ---------- Sinonime și antonime ----------
  // grupe de cuvinte cu sens asemănător (sinonime)
  const SINONIME = [
    ['frumos', 'drăguț', 'arătos'], ['vesel', 'bucuros', 'voios', 'fericit'], ['trist', 'mâhnit', 'abătut'], ['repede', 'iute', 'grabnic'], ['încet', 'domol', 'lent'],
    ['mare', 'uriaș', 'imens'], ['mic', 'mărunt', 'micuț'], ['curajos', 'viteaz', 'îndrăzneț'], ['harnic', 'muncitor', 'silitor'], ['leneș', 'trândav'],
    ['deștept', 'isteț', 'inteligent'], ['bun', 'blând', 'binevoitor'], ['a vorbi', 'a spune', 'a grăi'], ['a privi', 'a se uita', 'a vedea'], ['a merge', 'a umbla', 'a păși'],
    ['a alerga', 'a fugi'], ['a începe', 'a se apuca'], ['a termina', 'a încheia', 'a sfârși'], ['a răspunde', 'a replica'], ['a dărui', 'a oferi', 'a da'],
    ['copil', 'prunc'], ['casă', 'locuință'], ['drum', 'cale'], ['pădure', 'codru'], ['prieten', 'amic'], ['nea', 'zăpadă', 'omăt'], ['luptă', 'bătălie'],
    ['liniștit', 'calm'], ['curat', 'limpede'], ['bogat', 'avut'], ['nou', 'proaspăt'], ['greu', 'dificil'], ['ușor', 'simplu'],
    ['a se bucura', 'a se veseli'], ['a construi', 'a clădi'], ['a striga', 'a țipa'], ['a ajuta', 'a sprijini'],
    ['școlar', 'elev'], ['învățător', 'dascăl'], ['țară', 'patrie'], ['frig', 'ger'], ['flămând', 'înfometat'], ['obosit', 'ostenit'],
  ];
  const ANTONIME = [
    ['mare', 'mic'], ['cald', 'rece'], ['ziua', 'noaptea'], ['a urca', 'a coborî'], ['bun', 'rău'], ['plin', 'gol'], ['a râde', 'a plânge'], ['vesel', 'trist'],
    ['înalt', 'scund'], ['lung', 'scurt'], ['gras', 'slab'], ['tânăr', 'bătrân'], ['nou', 'vechi'], ['curat', 'murdar'], ['greu', 'ușor'], ['repede', 'încet'],
    ['sus', 'jos'], ['aproape', 'departe'], ['înainte', 'înapoi'], ['devreme', 'târziu'], ['dulce', 'amar'], ['alb', 'negru'], ['lumină', 'întuneric'],
    ['a deschide', 'a închide'], ['a intra', 'a ieși'], ['a da', 'a lua'], ['a câștiga', 'a pierde'], ['a aprinde', 'a stinge'], ['a cumpăra', 'a vinde'],
    ['a începe', 'a termina'], ['a veni', 'a pleca'], ['a uita', 'a-și aminti'], ['prieten', 'dușman'], ['pace', 'război'], ['adevăr', 'minciună'],
    ['harnic', 'leneș'], ['curajos', 'fricos'], ['bogat', 'sărac'], ['larg', 'îngust'], ['gros', 'subțire'], ['adânc', 'puțin adânc'], ['umed', 'uscat'],
    ['vară', 'iarnă'], ['primul', 'ultimul'], ['mult', 'puțin'], ['tot', 'nimic'], ['corect', 'greșit'], ['zgomotos', 'liniștit'], ['fericit', 'nefericit'],
    ['politicos', 'nepoliticos'], ['atent', 'neatent'], ['cinstit', 'necinstit'], ['moale', 'tare'], ['dimineața', 'seara'], ['răsărit', 'apus'], ['nord', 'sud'],
    ['est', 'vest'], ['a aduna', 'a scădea'], ['a lega', 'a dezlega'], ['a îmbrăca', 'a dezbrăca'], ['ordine', 'dezordine'], ['a apărea', 'a dispărea'],
  ].filter(([a, b]) => b !== 'puțin adânc');
  const grupaSin = new Map();
  SINONIME.forEach((g, i) => g.forEach((w) => grupaSin.set(w, i)));
  const suntSinonime = (a, b) => grupaSin.has(a) && grupaSin.get(a) === grupaSin.get(b);
  // cuvinte cu sens apropiat care nu sunt în aceeași grupă: nu le punem ca variante greșite unul pentru altul
  const INRUDITE = new Set(
    [
      ['mic', 'scund'], ['mic', 'scurt'], ['mic', 'îngust'], ['mic', 'subțire'], ['mare', 'înalt'], ['mare', 'lung'], ['mare', 'larg'], ['mare', 'gros'], ['mare', 'gras'], ['mare', 'adânc'],
      ['trist', 'nefericit'], ['bun', 'cinstit'], ['bun', 'politicos'], ['bun', 'blând'], ['rău', 'necinstit'], ['rău', 'nepoliticos'],
      ['încet', 'liniștit'], ['încet', 'calm'], ['domol', 'calm'], ['domol', 'liniștit'], ['lent', 'liniștit'],
      ['rece', 'frig'], ['rece', 'ger'], ['cald', 'vară'], ['rece', 'iarnă'], ['frig', 'iarnă'], ['ger', 'iarnă'],
      ['noaptea', 'seara'], ['noaptea', 'întuneric'], ['ziua', 'lumină'], ['ziua', 'dimineața'], ['seara', 'apus'], ['dimineața', 'răsărit'],
      ['apus', 'vest'], ['răsărit', 'est'], ['nimic', 'puțin'], ['tot', 'mult'], ['bătrân', 'vechi'], ['tânăr', 'nou'], ['tânăr', 'proaspăt'],
      ['slab', 'subțire'], ['gras', 'gros'], ['îngust', 'subțire'], ['scurt', 'scund'], ['război', 'luptă'], ['război', 'bătălie'],
      ['a pleca', 'a ieși'], ['a veni', 'a intra'], ['a pleca', 'a fugi'], ['a merge', 'a veni'], ['a merge', 'a pleca'],
      ['copil', 'elev'], ['copil', 'școlar'], ['a se bucura', 'a râde'], ['a se veseli', 'a râde'], ['a încheia', 'a închide'], ['a termina', 'a închide'], ['a sfârși', 'a închide'],
      ['a lua', 'a cumpăra'], ['a vinde', 'a da'], ['a da', 'a vinde'], ['a oferi', 'a vinde'], ['tare', 'greu'], ['moale', 'ușor'], ['tare', 'curajos'],
      ['zgomotos', 'vesel'], ['corect', 'cinstit'], ['greșit', 'necinstit'], ['murdar', 'negru'], ['curat', 'alb'], ['primul', 'înainte'], ['ultimul', 'înapoi'],
    ].flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]),
  );
  const rude = (a, b) => a === b || suntSinonime(a, b) || INRUDITE.has(`${a}|${b}`) || [...(SINONIME.find((g) => g.includes(a)) || [a])].some((x) => INRUDITE.has(`${x}|${b}`)) || [...(SINONIME.find((g) => g.includes(b)) || [b])].some((x) => INRUDITE.has(`${a}|${x}`));
  const tip = (w) => (/^a[ -]/.test(w) ? 'verb' : 'alt');
  const toateCuv = [...new Set([...SINONIME.flat(), ...ANTONIME.flat()])];
  const distractori = (rng, exclude, model, n = 3) =>
    sample(rng, toateCuv.filter((w) => tip(w) === tip(model) && !exclude.some((x) => rude(x, w))), n);

  gen('ro-sinonime', R, 'Cuvinte cu sens asemănător', [2, 3, 4], (rng) => {
    const g = pick(rng, SINONIME);
    const [a, b] = sample(rng, g, 2);
    const opus = ANTONIME.flatMap(([x, y]) => (x === a ? [y] : y === a ? [x] : []));
    return e('Cuvinte cu sens asemănător', `Ce cuvânt are sens asemănător cu „${a}”?`, b, [...opus, ...distractori(rng, [...g, ...opus], a)], rng, { explicatie: `„${a}” și „${b}” sunt sinonime (au sens asemănător).` });
  }, ['2-romana-sinonime']);

  gen('ro-antonime', R, 'Cuvinte cu sens opus', [1, 2, 3, 4], (rng, grade) => {
    const [x, y] = pick(rng, grade === 1 ? ANTONIME.slice(0, 22) : ANTONIME);
    const [a, b] = rng() < 0.5 ? [x, y] : [y, x];
    const sinA = SINONIME.find((g) => g.includes(a)) || [a];
    return e('Cuvinte cu sens opus', `Ce cuvânt are sens opus lui „${a}”?`, b, [...sinA.filter((w) => w !== a), ...distractori(rng, [a, b], a)], rng, { explicatie: `„${a}” și „${b}” sunt antonime (au sens opus).` });
  }, ['2-romana-antonime']);

  // ---------- Substantive: număr și gen ----------
  // [singular, plural, gen: m / f / n]
  const SUBST = `copac copaci m|băiat băieți m|câine câini m|lup lupi m|urs urși m|cal cai m|pom pomi m|munte munți m|elev elevi m|prieten prieteni m|fluture fluturi m|iepure iepuri m|șarpe șerpi m|pește pești m|frate frați m|vultur vulturi m|nor nori m|ardei ardei m|morcov morcovi m|cartof cartofi m|pantof pantofi m|dinte dinți m|deget degete n|ochi ochi m|leu lei m|pui pui m|arici arici m|melc melci m|stejar stejari m|brad brazi m|ban bani m
fată fete f|casă case f|carte cărți f|floare flori f|pisică pisici f|masă mese f|școală școli f|bancă bănci f|mamă mame f|soră surori f|bunică bunici f|pasăre păsări f|rață rațe f|vacă vaci f|oaie oi f|capră capre f|frunză frunze f|pădure păduri f|stea stele f|lună luni f|zi zile f|noapte nopți f|mână mâini f|ureche urechi f|gură guri f|țară țări f|stradă străzi f|grădină grădini f|albină albine f|furnică furnici f|ploaie ploi f|lingură linguri f|cană căni f|umbrelă umbrele f|minge mingi f|păpușă păpuși f|vulpe vulpi f|nucă nuci f|pară pere f|lacrimă lacrimi f
scaun scaune n|creion creioane n|caiet caiete n|ou ouă n|măr mere n|oraș orașe n|sat sate n|tren trenuri n|lac lacuri n|râu râuri n|drum drumuri n|câmp câmpuri n|cuib cuiburi n|pat paturi n|dulap dulapuri n|geam geamuri n|joc jocuri n|cântec cântece n|animal animale n|avion avioane n|vapor vapoare n|ceas ceasuri n|nume nume n|braț brațe n|picior picioare n|teatru teatre n|stilou stilouri n|tablou tablouri n|penar penare n|ghiozdan ghiozdane n|cadou cadouri n|castel castele n`
    .split(/\||\n/)
    .map((l) => l.trim().split(' '))
    .filter((x) => x.length === 3);
  const GEN = { m: 'masculin', f: 'feminin', n: 'neutru' };
  const ART = { m: ['un', 'doi'], f: ['o', 'două'], n: ['un', 'două'] };
  const nedublu = SUBST.filter(([s, p]) => s !== p);

  gen('ro-plural', R, 'Numărul substantivului', [2, 3, 4], (rng) => {
    const [s, p, g] = pick(rng, nedublu);
    const gresite = [s + 'uri', s + 'e', s + 'i', p + 'le', s.slice(0, -1) + 'e', s.slice(0, -1) + 'i'].filter((x) => x !== p && x !== s);
    return e('Numărul substantivului', `Care este pluralul cuvântului „${s}”?`, p, gresite, rng, { explicatie: `${ART[g][0]} ${s} – ${ART[g][1]} ${p}.` });
  }, ['3-romana-numarul-substantivului']);

  gen('ro-singular', R, 'Numărul substantivului', [2, 3, 4], (rng) => {
    const [s, p, g] = pick(rng, nedublu);
    const gresite = [p + 'e', s + 'e', s + 'ul', p.slice(0, -1) + 'ă', p.slice(0, -1)].filter((x) => x !== s && x !== p);
    return e('Numărul substantivului', `Care este singularul cuvântului „${p}”?`, s, gresite, rng, { explicatie: `${ART[g][0]} ${s} – ${ART[g][1]} ${p}.` });
  }, ['3-romana-numarul-substantivului']);

  gen('ro-numar-care', R, 'Numărul substantivului', [2, 3, 4], (rng) => {
    const ales = sample(rng, nedublu, 4);
    const plural = rng() < 0.5;
    const [corect] = ales;
    const forma = (x, pl) => (pl ? x[1] : x[0]);
    return e('Numărul substantivului', `Care cuvânt este la ${plural ? 'plural' : 'singular'}?`, forma(corect, plural), ales.slice(1).map((x) => forma(x, !plural)), rng, { explicatie: plural ? 'Pluralul arată mai multe ființe sau lucruri.' : 'Singularul arată o singură ființă sau un singur lucru.' });
  }, ['3-romana-numarul-substantivului']);

  gen('ro-gen', R, 'Genul substantivului', [3, 4], (rng) => {
    const [s, p, g] = pick(rng, nedublu);
    return e('Genul substantivului', `Ce gen are substantivul „${s}”? (${ART[g][0]} ${s} – ${ART[g][1]} ${p})`, GEN[g], Object.values(GEN), rng, {
      explicatie: { m: 'Masculin: „un … – doi …”.', f: 'Feminin: „o … – două …”.', n: 'Neutru: „un …” la singular, dar „două …” la plural.' }[g],
    });
  }, ['3-romana-genul-substantivului', '4-romana-parti-de-vorbire']);

  // ---------- Părți de vorbire ----------
  const PARTI = {
    substantiv: 'copil munte carte floare pisică școală prieten oraș copac ploaie zăpadă bucurie masă creion pădure râu soare elev minge vânt'.split(' '),
    adjectiv: 'frumos înalt verde harnic dulce rece curajos rotund vesel mic albastru moale greu deștept liniștit galben blând rapid'.split(' '),
    verb: 'aleargă citește scrie cântă doarme mănâncă zboară înoată desenează vorbește râde merge construiește învață plouă crește aude privește'.split(' '),
    pronume: 'eu tu el ea noi voi ei ele dumneavoastră dumneata'.split(' '),
    numeral: 'unu doi trei cinci șapte zece douăzeci o sută primul al doilea al treilea al zecelea'.split(' '),
  };
  const PARTI2 = { 'obiect / ființă': PARTI.substantiv, însușire: PARTI.adjectiv, acțiune: PARTI.verb };
  gen('ro-parte-vorbire', R, 'Părțile de vorbire', [3, 4], (rng, grade) => {
    const tipuri = grade === 3 ? ['substantiv', 'adjectiv', 'verb', 'pronume'] : Object.keys(PARTI);
    const t = pick(rng, tipuri);
    const w = pick(rng, PARTI[t]);
    return e('Părțile de vorbire', `Ce parte de vorbire este „${w}”?`, t, tipuri, rng, {
      explicatie: { substantiv: 'Substantivul denumește ființe, lucruri, fenomene.', adjectiv: 'Adjectivul arată o însușire.', verb: 'Verbul arată o acțiune sau o stare.', pronume: 'Pronumele ține locul unui substantiv.', numeral: 'Numeralul arată un număr sau ordinea.' }[t],
    });
  }, ['3-romana-substantivul', '3-romana-adjectivul', '3-romana-verbul', '3-romana-pronumele', '4-romana-parti-de-vorbire', '4-romana-numeralul']);
  gen('ro-parte-vorbire-gaseste', R, 'Părțile de vorbire', [3, 4], (rng, grade) => {
    const tipuri = grade === 3 ? ['substantiv', 'adjectiv', 'verb', 'pronume'] : Object.keys(PARTI);
    const t = pick(rng, tipuri);
    return e('Părțile de vorbire', `Care cuvânt este ${t}?`, pick(rng, PARTI[t]), tipuri.filter((x) => x !== t).map((x) => pick(rng, PARTI[x])), rng);
  }, ['3-romana-substantivul', '3-romana-adjectivul', '3-romana-verbul', '3-romana-pronumele', '4-romana-parti-de-vorbire', '4-romana-numeralul']);
  gen('ro-obiect-insusire-actiune', R, 'Obiecte, însușiri, acțiuni', [2], (rng) => {
    const t = pick(rng, Object.keys(PARTI2));
    const w = pick(rng, PARTI2[t]);
    return e('Obiecte, însușiri, acțiuni', `Ce arată cuvântul „${w}”?`, t, Object.keys(PARTI2), rng, { explicatie: { 'obiect / ființă': 'Denumește o ființă sau un lucru.', însușire: 'Arată cum este ceva.', acțiune: 'Arată ce face cineva.' }[t] });
  }, ['2-romana-parti-vorbire-2']);

  // ---------- Verbul: timpul ----------
  // [infinitiv, eu (prezent), noi (prezent), participiu]
  const VERBE = `cânta cânt cântăm cântat|desena desenez desenăm desenat|juca joc jucăm jucat|lucra lucrez lucrăm lucrat|învăța învăț învățăm învățat|ajuta ajut ajutăm ajutat|asculta ascult ascultăm ascultat|picta pictez pictăm pictat|zbura zbor zburăm zburat|alerga alerg alergăm alergat|citi citesc citim citit|scrie scriu scriem scris|vorbi vorbesc vorbim vorbit|dormi dorm dormim dormit|sări sar sărim sărit|privi privesc privim privit|construi construiesc construim construit|vedea văd vedem văzut|merge merg mergem mers|face fac facem făcut|spune spun spunem spus|bea beau bem băut|mânca mănânc mâncăm mâncat|înota înot înotăm înotat|planta plantez plantăm plantat|găti gătesc gătim gătit|spăla spăl spălăm spălat|număra număr numărăm numărat|trece trec trecem trecut|cumpăra cumpăr cumpărăm cumpărat`
    .split('|')
    .map((l) => l.split(' '));
  gen('ro-verb-timp', R, 'Timpul verbului', [3, 4], (rng) => {
    const [inf, eu, noi, part] = pick(rng, VERBE);
    const forme = [
      [`eu ${eu}`, 'prezent'], [`noi ${noi}`, 'prezent'], [`am ${part}`, 'trecut'], [`ai ${part}`, 'trecut'], [`au ${part}`, 'trecut'],
      [`voi ${inf}`, 'viitor'], [`vei ${inf}`, 'viitor'], [`vom ${inf}`, 'viitor'],
    ];
    const [f, t] = pick(rng, forme);
    return e('Timpul verbului', `În ce timp este verbul „${f}”?`, t, ['prezent', 'trecut', 'viitor'], rng, { explicatie: { prezent: 'Acțiunea se petrece acum.', trecut: 'Acțiunea s-a petrecut deja.', viitor: 'Acțiunea se va petrece.' }[t] });
  }, ['3-romana-verbul', '4-romana-timpurile-verbului']);
  gen('ro-verb-forma', R, 'Timpul verbului', [3, 4], (rng) => {
    const [inf, eu, noi, part] = pick(rng, VERBE);
    const t = pick(rng, ['prezent', 'trecut', 'viitor']);
    const corect = { prezent: `eu ${eu}`, trecut: `eu am ${part}`, viitor: `eu voi ${inf}` }[t];
    return e('Timpul verbului', `Care este forma verbului „a ${inf}” la ${t}, persoana I singular?`, corect, [`eu ${eu}`, `eu am ${part}`, `eu voi ${inf}`, `noi ${noi}`], rng);
  }, ['4-romana-timpurile-verbului']);

  // ---------- Scrierea corectă (ortograme) ----------
  const NUME = ['Ana', 'Mihai', 'Ioana', 'Radu', 'Maria', 'Andrei', 'Elena', 'Matei', 'Sofia', 'Luca', 'Bianca', 'Vlad', 'Irina', 'Tudor', 'Daria'];
  const NUME_B = ['Mihai', 'Radu', 'Andrei', 'Matei', 'Luca', 'Vlad', 'Tudor'];
  const REFLEXIVE = ['jucat în curte', 'spălat pe mâini', 'trezit devreme', 'îmbrăcat gros', 'întors acasă', 'bucurat de cadou', 'ascuns după ușă', 'așezat în bancă', 'pregătit de școală', 'urcat în autobuz', 'uitat pe fereastră', 'plimbat prin parc'];
  const SUBST_FEM = ['sora', 'bunica', 'mama', 'prietena', 'colega', 'vecina', 'cartea', 'casa', 'păpușa', 'bicicleta', 'grădina', 'pisica'];
  const PERECHI = [['mere', 'pere'], ['lapte', 'ceai'], ['creion', 'pix'], ['marți', 'miercuri'], ['afară', 'în casă'], ['mingea', 'coarda'], ['azi', 'mâine'], ['roșu', 'albastru']];
  const OBIECTE = ['mingea', 'cartea', 'umbrela', 'ghiozdanul', 'creionul', 'caietul', 'jucăria', 'scrisoarea', 'cheia', 'sticla'];
  const ortograme = [
    (rng) => { const n = pick(rng, NUME); return [`${n} ___ ${pick(rng, REFLEXIVE)}.`, 's-a', ['sa'], '„S-a” = „se” + „a”: se poate spune „se joacă / s-a jucat”.']; },
    (rng) => { const n = pick(rng, NUME); return [`${n} vorbește cu ${pick(rng, SUBST_FEM)} ___.`, 'sa', ['s-a'], '„Sa” arată al cui este: „a lui / a ei”.']; },
    (rng) => { const [a, b] = pick(rng, PERECHI); return [`Vrei ${a} ___ ${b}?`, 'sau', ['s-au'], '„Sau” înseamnă „ori”.']; },
    (rng) => [`Copiii ___ ${pick(rng, REFLEXIVE)}.`, 's-au', ['sau'], '„S-au” = „se” + „au”: ei se joacă / s-au jucat.'],
    (rng) => { const x = pick(rng, NUME); const y = pick(rng, NUME_B.filter((b) => b !== x)); return [`${x} ___ dat lui ${y} ${pick(rng, OBIECTE)}.`, 'i-a', ['ia'], '„I-a” = „lui / ei i-a” (dat).']; },
    (rng) => { const n = pick(rng, NUME); return [`${n} ___ ${pick(rng, OBIECTE)} de pe masă.`, 'ia', ['i-a'], '„Ia” vine de la „a lua”, acum.']; },
    (rng) => { const n = pick(rng, NUME_B); return [`Mama ___ chemat pe ${n} la masă.`, "l-a", ['la'], '„L-a” = „pe el l-a” (chemat).']; },
    (rng) => [`Mergem ___ ${pick(rng, ['școală', 'bunici', 'mare', 'munte', 'teatru', 'piață'])}.`, 'la', ['l-a'], '„La” arată locul sau direcția.'],
    (rng) => [`Bunica ___ adus ${pick(rng, ['prăjituri', 'mere', 'o carte', 'flori', 'cozonac'])}.`, 'ne-a', ['nea'], '„Ne-a” = „nouă ne-a” (adus).'],
    (rng) => [`Doamna învățătoare ___ dat ${pick(rng, ['teme', 'note', 'diplome', 'un test', 'fișe'])}.`, 'v-a', ['va'], '„V-a” = „vouă v-a” (dat).'],
    (rng) => [`Mâine ___ ${pick(rng, ['ninge', 'ploua', 'fi soare', 'veni bunicul', 'începe vacanța'])}.`, 'va', ['v-a'], '„Va” arată viitorul.'],
    (rng) => [`Ei ___ ${pick(rng, ['luat', 'câștigat', 'desenat', 'citit', 'găsit'])} ${pick(rng, OBIECTE)}.`, 'au', ['a'], 'Pentru mai mulți (ei, ele) spunem „au”.'],
    (rng) => [`${pick(rng, NUME)} ___ ${pick(rng, ['luat', 'câștigat', 'desenat', 'citit', 'găsit'])} ${pick(rng, OBIECTE)}.`, 'a', ['au'], 'Pentru o singură persoană spunem „a”.'],
    (rng) => [`___ zi, ${pick(rng, NUME)} a plecat la pădure.`, 'Într-o', ['Întro', 'Într o'], '„Într-o” se scrie cu cratimă.'],
    (rng) => [`O pasăre a zburat ___ copac.`, 'dintr-un', ['dintrun', 'din tr-un'], '„Dintr-un” se scrie cu cratimă.'],
    (rng) => [`___ dat ${pick(rng, ['o carte', 'un măr', 'un desen', 'o felicitare'])}.`, 'Mi-a', ['Mia'], '„Mi-a” = „mie mi-a” (dat).'],
    (rng) => [`${pick(rng, NUME)} ___ văzut ${pick(rng, ['nimic', 'pe nimeni', 'filmul', 'marea'])}.`, "n-a", ['na'], '„N-a” = „nu a”.'],
  ];
  gen('ro-ortograme', R, 'Scrierea corectă', [2, 3, 4], (rng, grade) => {
    const lista = grade === 2 ? ortograme.slice(0, 6) : ortograme;
    const [prop, corect, gresite, expl] = pick(rng, lista)(rng);
    return e('Scrierea corectă', `Completează: „${prop}”`, corect, gresite, rng, { explicatie: expl });
  }, ['2-romana-ortograme-2', '3-romana-ortograme-3', '4-romana-ortograme-4']);

  // ---------- Scrierea cu m înainte de p, b ----------
  const MPB = 'ambulanță tâmplar umbrelă câmpie timbru împreună combină lămpi împărat împinge simplu tâmpla bomboană ambalaj cumpără umblă îmbrăca lampă pompier compunere'.split(' ');
  gen('ro-m-p-b', R, 'Scrierea cu m înainte de p și b', [2, 3], (rng) => {
    const w = pick(rng, MPB);
    const gresit = w.replace(/m(?=[pb])/g, 'n');
    return e('Scrierea cu m înainte de p și b', 'Cum se scrie corect?', w, [gresit], rng, { explicatie: 'Înainte de „p” și „b” scriem întotdeauna „m”.' });
  }, ['2-romana-m-inainte-de-p-b']);

  // ---------- Semne de punctuație ----------
  const ENUNTURI = ['Afară plouă', 'Mâine mergem la bunici', 'Pisica doarme pe pernă', 'Am terminat tema', 'Copiii se joacă în parc', 'Ana citește o poveste', 'Toamna cad frunzele', 'Tata repară bicicleta'];
  const INTREBARI = ['Cum te numești', 'Unde ai pus ghiozdanul', 'Câți ani ai', 'Ce culoare îți place', 'Când vine vacanța', 'Cine a desenat asta', 'De ce plânge copilul', 'Vii la mine azi'];
  const EXCLAMATII = ['Ce frumos e afară', 'Bravo, ai câștigat', 'Vai, ce surpriză', 'Ura, a nins', 'Ce tort minunat', 'Atenție, vine mașina', 'Ce bucurie mare', 'Ce frig e azi'];
  gen('ro-punctuatie', R, 'Semnele de punctuație', [1, 2, 3], (rng) => {
    const [lista, semn, expl] = pick(rng, [[ENUNTURI, '.', 'Spunem ceva liniștit: punem punct.'], [INTREBARI, '?', 'Punem o întrebare: semnul întrebării.'], [EXCLAMATII, '!', 'Exprimăm o emoție puternică: semnul exclamării.']]);
    return e('Semnele de punctuație', `Ce semn pui la sfârșit? „${pick(rng, lista)}_”`, semn, ['.', '?', '!'], rng, { explicatie: expl });
  }, ['1-romana-punctuatie-1', '2-romana-punctuatie-2', '4-romana-tipuri-propozitii']);
  gen('ro-tip-propozitie', R, 'Felul propozițiilor', [3, 4], (rng) => {
    const [lista, semn, tipP] = pick(rng, [[ENUNTURI, '.', 'enunțiativă'], [INTREBARI, '?', 'interogativă'], [EXCLAMATII, '!', 'exclamativă']]);
    return e('Felul propozițiilor', `Ce fel de propoziție este „${pick(rng, lista)}${semn}”?`, tipP, ['enunțiativă', 'interogativă', 'exclamativă'], rng);
  }, ['4-romana-tipuri-propozitii']);

  // ---------- Cuvinte de numărat în propoziție ----------
  const PROPOZITII = [...ENUNTURI, 'Ana are mere', 'Soarele strălucește', 'Bunica face plăcinte bune', 'Câinele latră', 'Ionel merge la școală', 'Mama cumpără lapte', 'Fluturele zboară', 'Eu desenez o casă', 'Ploaia udă florile din grădină', 'Vântul bate'];
  gen('ro-cuvinte-numar', R, 'Cuvântul', [1, 2], (rng) => {
    const p = pick(rng, PROPOZITII);
    const n = p.split(' ').length;
    return e('Cuvântul', `Câte cuvinte are propoziția „${p}.”?`, n, [n - 1, n + 1, n + 2, n - 2].filter((x) => x > 0), rng, { explicatie: `${p.split(' ').join(' · ')} → ${n} cuvinte.` });
  }, ['1-romana-cuvantul', '1-romana-propozitia']);
  // doar propoziții cu cuvinte de legătură („la”, „în”, „o”...): variantele greșite le despart de cuvântul lor,
  // așa că nu pot fi tot propoziții corecte („Plouă afară.” ar fi tot corectă pentru „Afară plouă.”)
  const LEG = ['la', 'pe', 'în', 'o', 'un', 'se', 'din', 'cu', 'de'];
  const PROP_ORD = PROPOZITII.filter((p) => p.split(' ').some((w) => LEG.includes(w.toLowerCase())));
  gen('ro-ordine-propozitie', R, 'Propoziția', [1, 2], (rng) => {
    const p = pick(rng, PROP_ORD);
    // cuvintele fără literă mare (în afară de nume), ca litera mare să nu arate primul cuvânt
    const NUME_P = ['Ana', 'Ionel'];
    const mic = (w) => (NUME_P.includes(w) ? w : w.toLowerCase());
    const cuv = p.split(' ').map(mic);
    const scrie = (l) => { const t = l.join(' '); return t[0].toUpperCase() + t.slice(1) + '.'; };
    const corect = scrie(cuv);
    const alte = new Set();
    for (let t = 0; t < 40 && alte.size < 3; t++) {
      const am = shuffle(rng, cuv);
      const rupt = cuv.some((w, i) => LEG.includes(w) && i < cuv.length - 1 && am.some((x, j) => x === w && am[j + 1] !== cuv[i + 1]));
      const v = scrie(am);
      if (v !== corect && rupt) alte.add(v);
    }
    return e('Propoziția', `Ordonează cuvintele: ${shuffle(rng, cuv).join(' · ')}`, corect, [...alte], rng, { explicatie: 'Propoziția începe cu literă mare, se termină cu punct și are înțeles.' });
  }, ['1-romana-propozitia']);

  intrus('ro-intrus-parti', R, 'Părțile de vorbire', [3, 4], { 'substantive': PARTI.substantiv, 'adjective': PARTI.adjectiv, 'verbe': PARTI.verb }, ['3-romana-substantivul', '3-romana-adjectivul', '3-romana-verbul']);

  // ---------- Unește coloana A cu coloana B ----------
  B.u.potrivire('pt-ro-sinonime', R, 'Sinonime', [2, 3, 4], (grade, rng) => SINONIME.map((g) => sample(rng, g, 2)), ['2-romana-sinonime'], {
    enunt: 'Unește fiecare cuvânt cu sinonimul lui (înțeles asemănător).',
    coloane: ['Cuvântul', 'Sinonimul'],
    conflict: (p, q) => p.some((x) => q.some((y) => rude(x, y))),
    intrebare: (a) => `Care este sinonimul cuvântului „${a}”?`,
  });
  B.u.potrivire('pt-ro-antonime', R, 'Antonime', [1, 2, 3, 4], (grade, rng) => (grade === 1 ? ANTONIME.slice(0, 22) : ANTONIME).map((p) => (rng() < 0.5 ? p : [p[1], p[0]])), ['2-romana-antonime'], {
    enunt: 'Unește fiecare cuvânt cu antonimul lui (înțeles opus).',
    coloane: ['Cuvântul', 'Antonimul'],
    conflict: (p, q) => p.some((x) => q.some((y) => rude(x, y))),
    intrebare: (a) => `Care este antonimul cuvântului „${a}”?`,
  });
  B.u.potrivire('pt-ro-plural', R, 'Singular și plural', [2, 3, 4], SUBST.filter(([s, p]) => s !== p).map(([s, p]) => [s, p]), [], {
    enunt: 'Unește fiecare cuvânt cu forma lui de plural (mai mulți).',
    coloane: ['Unul (singular)', 'Mai mulți (plural)'],
    intrebare: (a) => `Care este pluralul cuvântului „${a}”?`,
  });

})();
