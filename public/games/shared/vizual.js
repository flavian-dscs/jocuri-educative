/* O imagine (emoji) pentru fiecare întrebare care nu are una.
 *
 * Ordinea în care o alegem:
 *   1. un obiect pomenit în întrebare („Andrei are 9 baloane…” → 🎈), dar nu dacă e chiar răspunsul;
 *   2. tema întrebării (adunare → ➕, silabe → 👏, semafor → 🚦 …);
 *   3. materia (matematică → 🔢, română → 📖 …).
 * Se încarcă după materii.js și înainte de intrebari.js. Expune window.JOCURI_VIZUAL(ex).
 */
(function () {
  'use strict';

  // ---------- 1. obiecte pomenite în întrebare ----------
  // „emoji formă1 formă2 …” (formele cuvântului, cu și fără articol)
  const OBIECTE = `
🎈 balon baloane balonul baloanele
🍎 măr mere mărul merele
🍐 pară pere para perele
🍌 banană banane banana bananele
🍊 portocală portocale portocala portocalele
🍇 strugure struguri strugurii ciorchine
🍓 căpșună căpșuni căpșunile
🍒 cireașă cireșe cireșele
🍉 pepene pepeni pepenele
🍋 lămâie lămâi lămâia
🥕 morcov morcovi morcovul morcovii
🥔 cartof cartofi cartoful cartofii
🍅 roșie roșii roșia roșiile
🥒 castravete castraveți
🥜 nucă nuci nuca nucile alune
🍬 bomboană bomboane bomboana bomboanele
🍫 ciocolată ciocolata ciocolate
🍪 biscuit biscuiți biscuiții fursec fursecuri
🧁 prăjitură prăjituri prăjitura prăjiturile brioșă brioșe
🎂 tort torturi tortul
🍦 înghețată înghețate înghețata
🍕 pizza pizze felii felie
🥚 ou ouă oul ouăle
🥛 lapte laptele
🍞 pâine pâinea pâini franzelă covrig covrigi
🧀 brânză brânza cașcaval
🍯 miere mierea
💧 apă apa
🍵 ceai ceaiul
✏️ creion creioane creionul creioanele
🖍️ carioci carioca creioane colorate
🖊️ pix pixuri pixul stilou
📏 riglă rigla rigle
📒 caiet caiete caietul caietele
📚 carte cărți cartea cărțile
🎒 ghiozdan ghiozdane ghiozdanul
🧮 abac
📄 foaie foi pagină pagini paginile
🧸 jucărie jucării jucăria jucăriile ursuleț
🚗 mașină mașini mașina mașinile mașinuță mașinuțe
🚲 bicicletă biciclete bicicleta bicicleta
🚌 autobuz autobuze autobuzul
🚆 tren trenuri trenul vagon vagoane
✈️ avion avioane avionul
⛵ barcă bărci barca vapor vapoare
⚽ minge mingi mingea mingile gol goluri
🌸 floare flori floarea florile lalea lalele trandafir trandafiri
🌳 copac copaci copacul copacii pom pomi pomul arbore arbori
🍃 frunză frunze frunza frunzele
🌲 brad brazi bradul
🌻 floarea-soarelui
🌱 sămânță semințe plantă plante planta
🐶 câine câini câinele câinii cățel cățeii cățeluș
🐱 pisică pisici pisica pisicile pisoi pisoii
🐄 vacă vaci vaca vacile
🐑 oaie oi oaia oile miel miei
🐐 capră capre capra caprele ied iezi
🐷 porc porci porcul purcel purcei
🐔 găină găini găina găinile pui puii puișori
🐓 cocoș cocoși cocoșul
🦆 rață rațe rața rațele boboc boboci
🐴 cal cai calul caii mânz
🐰 iepure iepuri iepurele iepurii iepuraș iepurași
🐻 urs urși ursul ursuleț
🐺 lup lupi lupul
🦊 vulpe vulpi vulpea
🐿️ veveriță veverițe veverița
🦔 arici ariciul
🐸 broască broaște broasca
🐟 pește pești peștele peștii peștișor
🐦 pasăre păsări pasărea păsările vrabie vrăbii
🐝 albină albine albina albinele
🦋 fluture fluturi fluturele fluturii
🐞 buburuză buburuze
🐜 furnică furnici furnica
🐌 melc melci melcul
🦁 leul
🐘 elefant elefanți elefantul
🦒 girafă girafe girafa
🐒 maimuță maimuțe maimuța
🐍 șarpe șerpi șarpele
🐢 țestoasă țestoase
🐊 crocodil crocodili crocodilul
🐋 balenă balene balena
🐬 delfin delfini delfinul
🦉 bufniță bufnițe bufnița
🐭 șoarece șoareci șoarecele
☀️ soare soarele
🌙 luna lună
⭐ stea stele steaua
☁️ nor nori norul
🌧️ ploaie ploi ploaia
❄️ zăpadă zăpada fulg fulgi
🌈 curcubeu curcubeul
⛰️ munte munți muntele munții
🌊 mare mării marea râu râuri râul
🏠 casă case casa casele
🏫 școală școli școala clasă clasa
🏰 castel castele castelul
⛪ biserică biserici biserica
💰 bani banii leu lei
🪙 monedă monede moneda
💵 bancnotă bancnote bancnota
🐷 pușculiță pușculița
⏰ ceas ceasuri ceasul oră ore ora minute minut
📅 zi zile ziua săptămână săptămâni săptămâna lună luni an ani anul
🎁 cadou cadouri cadoul
🎨 culoare culori culoarea pensulă pensule
🎵 cântec cântece cântecul melodie
🥁 tobă tobe toba
🎻 vioară viori vioara
🎹 pian pianul
⚖️ kilogram kilograme kg grame
📏 metru metri cm centimetri milimetri km kilometri
🧴 litru litri litrul
`
    .trim()
    .split('\n')
    .map((l) => l.split(/\s+/));
  const DUPA_CUVANT = new Map();
  for (const [em, ...forme] of OBIECTE) for (const f of forme) if (!DUPA_CUVANT.has(f)) DUPA_CUVANT.set(f, em);
  // cuvinte care seamănă cu un obiect, dar în întrebări înseamnă altceva
  const NU = new Set(['mare', 'lună', 'luna', 'lei', 'leu', 'zi', 'ani', 'an', 'oră', 'ore', 'ora', 'clasă', 'clasa', 'pui', 'gol']);
  const CONTEXT = {
    // acceptăm cuvântul doar dacă întrebarea vorbește despre asta
    mare: /\bmarea\b|\bla mare\b|marea neagră/i,
    lună: /\bluna\b.*(cer|noapte|pământ|satelit|faze)/i,
    luna: /(cer|noapte|pământ|satelit|faze)/i,
    lei: /\blei\b/,
    leu: /\bleu\b/,
  };
  const cuvinte = (s) => String(s || '').toLowerCase().match(/[a-zăâîșțşţ-]+/g) || [];
  const fara = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  function dinIntrebare(ex) {
    const corect = fara(ex.choices?.[ex.correctIndex]);
    for (const w of cuvinte(ex.prompt)) {
      const em = DUPA_CUVANT.get(w);
      if (!em) continue;
      if (NU.has(w) && !(CONTEXT[w] && CONTEXT[w].test(ex.prompt))) continue;
      // nu dăm răspunsul de gol: dacă obiectul e chiar răspunsul, nu-l desenăm
      if (corect && corect.includes(fara(w).slice(0, Math.max(3, fara(w).length - 2)))) continue;
      return em;
    }
    return null;
  }

  // ---------- 2. tema întrebării (după generator, lecție și temă) ----------
  const TEME = [
    [/(^|\s)en-|engleza/, '🇬🇧'],
    [/(^|\s)fr-|franceza/, '🇫🇷'],
    [/(^|\s)de-|germana/, '🇩🇪'],
    [/(^|\s)es-|spaniola/, '🇪🇸'],
    [/(^|\s)it-|italiana/, '🇮🇹'],
    [/inmultir|tabla-[0-9]|tabla-inmult|produs/, '✖️'],
    [/adunare|adunar|suma|plus/, '➕'],
    [/scadere|scader|diferen/, '➖'],
    [/impartir|tabla-impart|cat\b/, '➗'],
    [/fracti|sfert|jumatate/, '🍕'],
    [/compar/, '⚖️'],
    [/sir|vecini|urmator/, '🔢'],
    [/necunoscut|termen/, '❓'],
    [/ordinea/, '🧮'],
    [/rotunjir/, '🎯'],
    [/romane/, '🏛️'],
    [/pare-impare/, '🧦'],
    [/perimetru|figuri|corpuri|geometr/, '📐'],
    [/masurar|unitati|transformari|masur/, '📏'],
    [/timp-4|ceas|timpul/, '⏰'],
    [/probleme/, '🧠'],
    [/numere|zeci/, '🔢'],
    [/alfabet|litera|litere|vocale|consoane|sunetul/, '🔤'],
    [/silab/, '👏'],
    [/sinonim/, '🟰'],
    [/antonim|opus/, '↔️'],
    [/plural|singular|numar-care|numarul-substantivului/, '👥'],
    [/gen\b|genul/, '👫'],
    [/verb/, '🏃'],
    [/ortogra|m-p-b|m-inainte|a-i-din|litera-mare|scriere/, '✏️'],
    [/punctuati/, '❗'],
    [/propozit|subiect-predicat|ordine-propozitie/, '💬'],
    [/text|plan-de-idei|planul|narativ|functional/, '📜'],
    [/parti-de-vorbire|parte-vorbire|parti-vorbire|substantiv|adjectiv|pronume|numeral|obiect-insusire|intrus-parti|cuvantul|cuvinte/, '📝'],
    [/voievozi|romanii|dacii|uniri/, '🛡️'],
    [/secol|izvoare|timp/, '⏳'],
    [/tare-incet|inalt-grav|ce-sunet|muzica/, '🎵'],
    [/anotimp|luna-/, '🍂'],
    [/plante|planta|fruct|legum|parte-mancata/, '🌱'],
    [/animal|grupa|mama-puiului|invelis|domestic|hrana|mediu|habitat/, '🐾'],
    [/organe|corpul|schelet|sisteme|sanatate/, '🫀'],
    [/material|proprietati|transformari/, '🧪'],
    [/electric|magnet|lumina/, '💡'],
    [/forte|miscare/, '🧲'],
    [/pamant|planet|spatiu|soarele/, '🌍'],
    [/apa/, '💧'],
    [/trofic/, '🦊'],
    [/forme|relief/, '⛰️'],
    [/harta|orientare/, '🧭'],
    [/ape/, '🌊'],
    [/orase|europa|regiuni/, '🗺️'],
    [/culori|calde-reci|culoare/, '🎨'],
    [/instrument|familie|intrus/, '🎼'],
    [/indicatoare/, '⛔'],
    [/semafor|pieton/, '🚦'],
    [/transport/, '🚌'],
    [/bicicleta/, '🚲'],
    [/prioritate/, '🚑'],
    [/trusa|prim-ajutor/, '🩹'],
    [/acasa|obiecte/, '🏠'],
    [/incredere|straini/, '🤝'],
    [/nevoi|economii|bani/, '🐷'],
    [/container|reciclar|compost/, '♻️'],
    [/energie|apa-energie/, '🔌'],
    [/ocrotite|natura/, '🌳'],
    [/date|parol|comportament|situatii/, '🔐'],
    [/obiceiuri|iarna/, '🎄'],
    [/primavara-vara/, '🌷'],
    [/\bport\b/, '👘'],
    [/mestesug/, '🧶'],
    [/mancare|bucatarie/, '🥘'],
    [/dansuri/, '💃'],
    [/campioni/, '🏅'],
    [/sport|tip\b/, '🏃'],
    [/drepturi|persoana|relatii|grupuri|civica/, '🤝'],
    [/alimente/, '🥗'],
  ];
  const MATERII = {
    matematica: '🔢',
    romana: '📖',
    engleza: '🇬🇧',
    franceza: '🇫🇷',
    germana: '🇩🇪',
    spaniola: '🇪🇸',
    italiana: '🇮🇹',
    stiinte: '🔬',
    istorie: '🏛️',
    geografie: '🗺️',
    civica: '🤝',
    dezvoltare: '😊',
    muzica: '🎵',
    arte: '🎨',
    rutiera: '🚦',
    siguranta: '🦺',
    financiara: '💰',
    ecologie: '♻️',
    online: '💻',
    cultura: '🌍',
    traditii: '🪆',
    sport: '⚽',
    sah: '♟️',
    tehnologie: '🛠️',
  };

  // Obiectele de numărat stau în grupe de câte 5 (ca pe o tablă de zece): „🍓🍓🍓🍓🍓 🍓🍓🍓”.
  // Aceeași regulă ca grupeCate5 din js/lectii-animate/comun.mjs.
  const SEGMENT = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('ro', { granularity: 'grapheme' }) : null;
  const eEmoji = (g) => /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(g) && !/^[0-9#*]/.test(g);
  function grupe(text) {
    if (typeof text !== 'string' || text.length < 6) return text;
    const seg = SEGMENT ? [...SEGMENT.segment(text)].map((s) => s.segment) : [...text];
    let out = '';
    for (let i = 0; i < seg.length;) {
      const g = seg[i];
      if (!eEmoji(g)) { out += g; i++; continue; }
      let j = i + 1, n = 1, cap = i + 1;
      while (j < seg.length) {
        if (seg[j] === g) { n++; j++; cap = j; continue; }
        if (seg[j] === ' ' && seg[j + 1] === g) { j++; continue; }
        break;
      }
      if (n < 6) out += seg.slice(i, cap).join('');
      else for (let k = 0; k < n; k++) out += (k ? (k % 5 === 0 ? '\u2002' : '\u2060') : '') + g;
      i = cap;
    }
    return out;
  }
  window.JOCURI_GRUPE = grupe;

  function vizual(ex) {
    if (!ex) return ex;
    if (typeof ex.visual === 'string') ex.visual = grupe(ex.visual);
    if (typeof ex.prompt === 'string') ex.prompt = grupe(ex.prompt);
    if (ex.visual || ex.potrivire) return ex;
    let em = dinIntrebare(ex);
    if (!em) {
      const cheie = fara(`${ex.gen || ''} ${ex.lectie || ''} ${ex.topic || ''}`).replace(/\s+/g, ' ');
      em = TEME.find(([re]) => re.test(cheie))?.[1];
    }
    em = em || MATERII[ex.subject] || '❓';
    ex.visual = em;
    ex.vizualAutomat = true;
    return ex;
  }
  window.JOCURI_VIZUAL = vizual;
})();
