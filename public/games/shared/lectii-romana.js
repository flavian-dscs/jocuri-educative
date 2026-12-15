/*
 * Comunicare în limba română (I–II) și Limba și literatura română (III–IV).
 * Lecții după programa școlară; exerciții originale, cu explicații.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const R = 'romana';

  // =================================================================== CLASA I
  L.adauga(R, 1, 'Propoziția, cuvântul, silaba, sunetul', [
    ['propozitia', 'Propoziția', [
      ['Cu ce semn se termină propoziția „Ana citește o carte”?', 'punct (.)', 'virgulă (,)|două puncte (:)|nu are semn', '📖', 'O propoziție care ne spune ceva se termină cu punct.'],
      ['Cu ce literă începe orice propoziție?', 'cu literă mare', 'cu literă mică|cu o cifră|cu un semn', '🔠'],
      ['Care dintre acestea este o propoziție?', 'Pisica doarme.', 'pisica|doarme pisica mică frumos și|Pisica.', '🐱', 'Propoziția are înțeles, începe cu literă mare și se termină cu un semn.'],
      ['@ordine', 'Mama / face / o / prăjitură.', 'Propoziția începe cu cuvântul scris cu literă mare și se termină cu punct.'],
      ['@ordine', 'Câinele / latră / la / poartă.'],
      ['@ordine', 'Eu / merg / la / școală.'],
      ['Câte propoziții sunt aici: „Plouă. Copiii stau în casă.”?', '2', '1|3|5', '🌧️', 'Fiecare propoziție se termină cu un punct: avem două puncte, deci două propoziții.'],
    ]],
    ['cuvantul', 'Cuvântul', [
      ['Câte cuvinte are propoziția „Ana are mere”?', '3', '2|4|5', '🍎', 'Ana · are · mere — 3 cuvinte.'],
      ['Câte cuvinte are propoziția „Mihai se joacă afară”?', '4', '3|5|2', '⚽', 'Mihai · se · joacă · afară — 4 cuvinte.'],
      ['Câte cuvinte are propoziția „Soarele strălucește”?', '2', '1|3|4', '☀️'],
      ['Care cuvânt denumește un animal?', 'iepure', 'masă|minge|pom', '🐰'],
      ['Care cuvânt denumește un fruct?', 'pară', 'morcov|cartof|ceapă', '🍐'],
      ['Care este primul cuvânt din propoziția „Bunica tricotează un fular”?', 'Bunica', 'tricotează|un|fular', '🧶'],
      ['Ce cuvânt lipsește? „Pisica bea …”', 'lapte', 'masă|școală|zăpadă', '🥛'],
    ]],
    ['silaba', 'Silaba', [
      ['Câte silabe are cuvântul „ma-mă”?', '2', '1|3|4', '👩', 'Batem din palme: ma-mă — 2 silabe.'],
      ['Câte silabe are cuvântul „pi-si-că”?', '3', '2|4|1', '🐱', 'pi-si-că — 3 bătăi din palme.'],
      ['Câte silabe are cuvântul „pom”?', '1', '2|3|0', '🌳', 'pom — o singură silabă.'],
      ['Câte silabe are cuvântul „ro-che-ri-ță”?', '4', '3|5|2', '👗'],
      ['@silabe', 'ca / să', 'Unim silabele în ordine: ca + să = casă.'],
      ['@silabe', 'mă / ră'],
      ['@silabe', 'pă / pu / șă'],
      ['@silabe', 'flu / tu / re'],
      ['Care cuvânt are o singură silabă?', 'nas', 'nasture|nuca|nara', '👃'],
    ]],
    ['sunetul', 'Sunetul și litera', [
      ['Cu ce sunet începe cuvântul „arici”?', 'a', 'r|i|c', '🦔'],
      ['Cu ce sunet începe cuvântul „minge”?', 'm', 'n|i|g', '⚽'],
      ['Cu ce sunet se termină cuvântul „lup”?', 'p', 'l|u|b', '🐺'],
      ['Câte sunete are cuvântul „sac”?', '3', '2|4|1', '🛍️', 's-a-c: 3 sunete, 3 litere.'],
      ['Câte sunete are cuvântul „urs”?', '3', '2|4|5', '🐻'],
      ['Ce cuvânt începe cu sunetul „b”?', 'balon', 'pahar|doctor|lalea', '🎈'],
      ['Ce cuvânt se termină cu sunetul „a”?', 'casa', 'casă|pom|soare', '🏠'],
      ['Ce reprezintă litera?', 'semnul scris al unui sunet', 'un cuvânt|o propoziție|o silabă'],
    ]],
  ]);
  L.adauga(R, 1, 'Vocale, consoane, litera mare', [
    ['vocale', 'Vocalele', [
      ['Care literă este vocală?', 'a', 'm|t|s'],
      ['Care literă este vocală?', 'o', 'p|r|n'],
      ['Care literă este vocală?', 'ă', 'b|c|d', '', 'Vocalele limbii române: a, ă, â, e, i, î, o, u.'],
      ['Care este singura vocală din cuvântul „pat”?', 'a', 'p|t|nu are'],
      ['Câte vocale are cuvântul „copil”?', '2', '1|3|5', '🧒', 'c-O-p-I-l: vocalele sunt o și i.'],
      ['Ce vocală lipsește? „p_m” (copac)', 'o', 'a|e|u', '🌳'],
      ['Ce vocală lipsește? „c_ine” (animal care latră)', 'â', 'a|î|e', '🐶', 'În interiorul cuvântului scriem â: câine.'],
    ]],
    ['consoane', 'Consoanele', [
      ['Care literă este consoană?', 'm', 'a|e|o'],
      ['Care literă este consoană?', 'ș', 'u|i|ă'],
      ['Care este prima consoană din cuvântul „elefant”?', 'l', 'e|f|n', '🐘'],
      ['Ce consoană lipsește? „_ac” (apă mare și liniștită)', 'l', 'm|s|r', '🏞️'],
      ['Ce consoană lipsește? „ma_ă” (pe ea mâncăm)', 's', 'r|c|l', '🍽️'],
      ['Câte consoane are cuvântul „mere”?', '2', '1|3|4', '🍎', 'm și r sunt consoane; e și e sunt vocale.'],
    ]],
    ['litera-mare', 'Scrierea cu literă mare', [
      ['Care cuvânt se scrie cu literă mare?', 'Ioana', 'fată|carte|floare', '👧', 'Numele de persoane se scriu cu literă mare.'],
      ['Care cuvânt se scrie cu literă mare?', 'București', 'oraș|stradă|casă', '🏙️', 'Numele de orașe se scriu cu literă mare.'],
      ['Care cuvânt se scrie cu literă mare?', 'Grivei (numele câinelui)', 'câine|cușcă|os', '🐕', 'Și numele animalelor se scriu cu literă mare.'],
      ['Care este scris corect?', 'Ana merge la Brașov.', 'ana merge la brașov.|Ana merge la brașov.|ana merge la Brașov.', '', 'Literă mare la începutul propoziției și la nume.'],
      ['Care cuvânt NU se scrie cu literă mare (în mijlocul propoziției)?', 'munte', 'Dunărea|România|Mihai'],
    ]],
  ]);
  L.adauga(R, 1, 'Grupurile de litere și semnele de punctuație', [
    ['ce-ci-ge-gi', 'Grupurile de litere ce, ci, ge, gi', [
      ['Ce grup de litere lipsește? „_rc” (formă rotundă)', 'ce', 'ci|ge|gi', '⭕', 'Cerc se scrie cu grupul „ce”.'],
      ['Ce grup de litere lipsește? „_nci” (numărul 5)', 'ci', 'ce|chi|gi', '5️⃣'],
      ['Ce grup de litere lipsește? „_rafă” (animal cu gâtul lung)', 'gi', 'ge|ghi|ci', '🦒'],
      ['Ce grup de litere lipsește? „_antă” (în ea punem cărțile)', 'ge', 'gi|ce|ghe', '👜', 'Geantă se scrie cu grupul „ge”.'],
      ['Ce grup de litere lipsește? „_apă” (legumă care ne face să plângem)', 'ce', 'ci|che|chi', '🧅', 'Ceapă se scrie cu grupul „ce”.'],
      ['În ce cuvânt găsești grupul „ci”?', 'cinci', 'cerc|ghem|chei', '✋'],
      ['În ce cuvânt găsești grupul „ge”?', 'ger', 'gimnastică|ghete|cer', '❄️'],
      ['În ce cuvânt găsești grupul „gi”?', 'girafă', 'ger|ghindă|cinci', '🦒'],
    ]],
    ['che-chi-ghe-ghi', 'Grupurile de litere che, chi, ghe, ghi', [
      ['Ce grup de litere lipsește? „_ie” (deschide ușa)', 'che', 'chi|ce|ghe', '🔑', 'Cheie se scrie cu „che”.'],
      ['Ce grup de litere lipsește? „o_” (vedem cu el)', 'chi', 'che|ci|ghi', '👁️', 'Ochi se scrie cu „chi”.'],
      ['Ce grup de litere lipsește? „_ozdan”', 'ghi', 'ghe|gi|chi', '🎒'],
      ['Ce grup de litere lipsește? „un_ie” (crește pe degete)', 'ghi', 'ghe|gi|chi', '💅', 'Unghie se scrie cu „ghi”: un-ghi-e.'],
      ['Ce grup de litere lipsește? „_tară” (instrument muzical)', 'chi', 'ci|che|ghi', '🎸'],
      ['În ce cuvânt găsești grupul „ghe”?', 'ghete', 'ghindă|chec|ger', '👢'],
      ['În ce cuvânt găsești grupul „che”?', 'ureche', 'ochi|ghem|cer', '👂'],
      ['În ce cuvânt găsești grupul „ghi”?', 'ghindă', 'ghete|ger|chibrit', '🌰'],
    ]],
    ['punctuatie-1', 'Semnele de punctuație: . ? !', [
      ['Ce semn pui la sfârșit? „Cum te numești_”', '?', '.|!|,', '❓', 'Când întrebăm ceva, punem semnul întrebării.'],
      ['Ce semn pui la sfârșit? „Ce frumos e afară_”', '!', '.|?|,', '😍', 'Când ne bucurăm sau ne mirăm, punem semnul exclamării.'],
      ['Ce semn pui la sfârșit? „Mâine mergem la bunici_”', '.', '?|!|,', '👵', 'Când spunem ceva liniștit, punem punct.'],
      ['Ce semn pui la sfârșit? „Unde ai pus ghiozdanul_”', '?', '.|!|:'],
      ['Ce semn pui la sfârșit? „Bravo, ai câștigat_”', '!', '.|?|:', '🏆'],
      ['Ce arată semnul întrebării (?)', 'că punem o întrebare', 'că ne bucurăm|că propoziția s-a terminat liniștit|că urmează o enumerare'],
    ]],
  ]);

  // =================================================================== CLASA a II-a
  L.adauga(R, 2, 'Alfabetul și silabele', [
    ['alfabetul', 'Alfabetul limbii române', [
      ['Ce literă urmează după „m” în alfabet?', 'n', 'o|l|p', '🔤'],
      ['Ce literă este înainte de „d” în alfabet?', 'c', 'e|b|f'],
      ['Ce literă urmează după „s” în alfabet?', 'ș', 't|r|ț', '', 'În alfabetul românesc: … r, s, ș, t, ț, u …'],
      ['Câte litere are alfabetul limbii române?', '31', '26|28|33', '', 'Alfabetul limbii române are 31 de litere.'],
      ['Care este prima literă a alfabetului?', 'a', 'ă|b|z'],
      ['Care este ultima literă a alfabetului?', 'z', 'y|x|ț'],
      ['Care cuvinte sunt în ordine alfabetică?', 'arici, broască, cal', 'cal, arici, broască|broască, arici, cal|cal, broască, arici', '', 'Ne uităm la prima literă: a, b, c.'],
    ]],
    ['despartire-silabe', 'Despărțirea cuvintelor în silabe', [
      ['Cum se desparte corect cuvântul „fereastră”?', 'fe-reas-tră', 'fer-eas-tră|fe-rea-stră|fe-re-as-tră', '🪟'],
      ['Cum se desparte corect cuvântul „bunică”?', 'bu-ni-că', 'bun-i-că|bu-nic-ă|b-u-ni-că', '👵'],
      ['Cum se desparte corect cuvântul „carte”?', 'car-te', 'ca-rte|cart-e|c-ar-te', '📘', 'Două consoane între vocale se despart: prima rămâne la silaba de dinainte.'],
      ['Câte silabe are cuvântul „ciocolată”?', '4', '3|5|6', '🍫', 'cio-co-la-tă: 4 silabe.'],
      ['Câte silabe are cuvântul „elefant”?', '3', '2|4|5', '🐘', 'e-le-fant.'],
      ['@silabe', 'pri / mă / va / ră'],
      ['@silabe', 'ca / le / i / dos / cop'],
      ['Care cuvânt are 3 silabe?', 'ma-și-nă', 'pom|ca-să|a-vi-o-nu-ri'],
    ]],
  ]);
  L.adauga(R, 2, 'Vocabular', [
    ['sinonime', 'Cuvinte cu sens asemănător', [
      ['Ce cuvânt are sens asemănător cu „frumos”?', 'drăguț', 'urât|mare|rapid', '🌸', 'Cuvintele cu sens asemănător se numesc sinonime.'],
      ['Ce cuvânt are sens asemănător cu „a vorbi”?', 'a spune', 'a tăcea|a fugi|a dormi', '🗣️'],
      ['Ce cuvânt are sens asemănător cu „repede”?', 'iute', 'încet|târziu|greu', '🏃'],
      ['Ce cuvânt are sens asemănător cu „copil”?', 'prunc', 'bătrân|părinte|adult', '👶'],
      ['Ce cuvânt are sens asemănător cu „a privi”?', 'a se uita', 'a asculta|a gusta|a alerga', '👀'],
      ['Ce cuvânt are sens asemănător cu „vesel”?', 'bucuros', 'trist|supărat|obosit', '😀'],
      ['Ce cuvânt are sens asemănător cu „casă”?', 'locuință', 'grădină|școală|stradă', '🏠'],
    ]],
    ['antonime', 'Cuvinte cu sens opus', [
      ['Ce cuvânt are sens opus lui „mare”?', 'mic', 'înalt|lung|gras', '🐘', 'Cuvintele cu sens opus se numesc antonime.'],
      ['Ce cuvânt are sens opus lui „cald”?', 'rece', 'fierbinte|călduț|uscat', '🔥'],
      ['Ce cuvânt are sens opus lui „ziua”?', 'noaptea', 'dimineața|amiaza|soarele', '🌙'],
      ['Ce cuvânt are sens opus lui „a urca”?', 'a coborî', 'a sări|a merge|a alerga', '🧗'],
      ['Ce cuvânt are sens opus lui „bun”?', 'rău', 'frumos|dulce|mare'],
      ['Ce cuvânt are sens opus lui „plin”?', 'gol', 'mult|mare|greu', '🥛'],
      ['Ce cuvânt are sens opus lui „a râde”?', 'a plânge', 'a zâmbi|a cânta|a vorbi', '😢'],
    ]],
    ['parti-vorbire-2', 'Cuvinte care denumesc obiecte, însușiri și acțiuni', [
      ['Care cuvânt denumește o acțiune?', 'aleargă', 'minge|roșu|copil', '🏃', 'Acțiunea arată ce face cineva.'],
      ['Care cuvânt denumește o însușire?', 'verde', 'iarbă|crește|grădină', '🌿', 'Însușirea arată cum este ceva.'],
      ['Care cuvânt denumește un obiect?', 'creion', 'scrie|subțire|frumos', '✏️'],
      ['Ce face pasărea? Alege acțiunea:', 'zboară', 'aripă|cuib|mică', '🐦'],
      ['Cum este zăpada? Alege însușirea:', 'albă', 'fulg|cade|iarnă', '❄️'],
      ['Care cuvânt denumește o ființă?', 'pisică', 'scaun|doarme|pufoasă', '🐈'],
    ]],
  ]);
  L.adauga(R, 2, 'Scrierea corectă', [
    ['m-inainte-de-p-b', 'Scrierea cu „m” înainte de „p” și „b”', [
      ['Cum se scrie corect?', 'ambulanță', 'anbulanță', '🚑', 'Înainte de p și b scriem întotdeauna m.'],
      ['Cum se scrie corect?', 'tâmplar', 'tânplar', '🪚'],
      ['Cum se scrie corect?', 'umbrelă', 'unbrelă', '☂️'],
      ['Cum se scrie corect?', 'câmpie', 'cânpie', '🌾'],
      ['Cum se scrie corect?', 'timbru', 'tinbru', '📮'],
      ['Cum se scrie corect?', 'împreună', 'înpreună', '🤝'],
    ]],
    ['a-i-din', 'Scrierea cu „â” și „î”', [
      ['Ce literă lipsește? „p_ine”', 'â', 'î|a|i', '🍞', 'În interiorul cuvântului scriem â.'],
      ['Ce literă lipsește? „_nger”', 'î', 'â|a|i', '👼', 'La începutul cuvântului scriem î.'],
      ['Ce literă lipsește? „cobor_”', 'î', 'â|a|i', '', 'La sfârșitul cuvântului scriem î.'],
      ['Ce literă lipsește? „m_nă”', 'â', 'î|a|u', '✋'],
      ['Ce literă lipsește? „ne_ntrerupt”', 'î', 'â|a|i', '', 'În cuvintele compuse, î de la începutul cuvântului de bază rămâne î: ne + întrerupt.'],
      ['Ce literă lipsește? „r_u” (curge la vale)', 'â', 'î|a|o', '🏞️'],
    ]],
    ['ortograme-2', 'Scrierea corectă: sa / s-a, sau / s-au, ia / i-a', [
      ['Completează: „Ana … dus la bunica.”', 's-a', 'sa', '👵', '„S-a” se poate înlocui cu „se” + verb: „s-a dus” = „se duce”. „Sa” înseamnă „a ei”: „cartea sa”.'],
      ['Completează: „Mi-a arătat cartea … nouă.”', 'sa', 's-a', '📘', '„Cartea sa” = „cartea lui / a ei”.'],
      ['Completează: „Vrei mere … pere?”', 'sau', 's-au', '🍎', '„Sau” înseamnă „ori”: mere ori pere.'],
      ['Completează: „Copiii … jucat în parc.”', 's-au', 'sau', '🛝', '„S-au jucat” = „se joacă” (la trecut).'],
      ['Completează: „Mama … cumpărat o minge.”', 'i-a', 'ia', '⚽', '„I-a” = „lui i-a”: cui? lui. „Ia” = „a lua” acum: „Ia mingea!”'],
      ['Completează: „… umbrela, că plouă!”', 'Ia', 'I-a', '☂️', '„Ia” = ia acum, de la „a lua”.'],
    ]],
    ['punctuatie-2', 'Semnele de punctuație: virgula, două puncte, linia de dialog', [
      ['Ce semn punem între cuvintele dintr-o enumerare: „mere_ pere_ prune”?', 'virgula', 'punctul|semnul întrebării|linia de dialog', '🍐', 'Între cuvintele care se înșiră punem virgulă.'],
      ['Ce semn arată că vorbește un personaj?', 'linia de dialog (–)', 'virgula|punctul|cratima', '💬'],
      ['Ce semn punem înainte de vorbele cuiva: „Mama a spus_”', 'două puncte (:)', 'punct (.)|semnul întrebării (?)|virgulă (,)', '🗨️', 'După „a spus” punem două puncte, apoi, pe rândul următor, linia de dialog.'],
      ['Unde punem virgula? „Ioana vino la masă!”', 'Ioana, vino la masă!', 'Ioana vino, la masă!|Ioana vino la, masă!|Ioana vino la masă,!', '🍽️', 'Când strigăm pe cineva pe nume, punem virgulă după nume.'],
      ['Ce este cratima (-)?', 'liniuța care leagă cuvinte: s-a, într-o', 'semnul de la sfârșitul întrebării|linia de dialog|semnul pentru enumerare'],
    ]],
  ]);
  L.adauga(R, 2, 'Textul', [
    ['textul-2', 'Textul literar și textul informativ', [
      ['Cine scrie o poveste?', 'autorul', 'personajul|cititorul|titlul', '✍️'],
      ['Ce ne spune titlul unui text?', 'despre ce este textul', 'cine l-a scris|câte pagini are|unde se citește', '📖'],
      ['Cum se numesc ființele care fac acțiunea într-o poveste?', 'personaje', 'autori|cititori|titluri', '🧚'],
      ['Ce fel de text este o poezie?', 'text literar, în versuri', 'text informativ|rețetă|afiș', '📜', 'Poezia are versuri și strofe.'],
      ['Cum se numește un rând dintr-o poezie?', 'vers', 'strofă|alineat|titlu'],
      ['Cum se numește un grup de versuri dintr-o poezie?', 'strofă', 'vers|propoziție|alineat'],
      ['Ce text ne învață să facem o prăjitură?', 'rețeta', 'poezia|basmul|ghicitoarea', '🎂', 'Rețeta este un text informativ: ne dă informații și pași.'],
      ['Cu ce începe adesea un basm?', 'A fost odată ca niciodată…', 'Ingrediente:|Dragă prietene,|Program:', '🏰'],
    ]],
  ]);

  // =================================================================== CLASA a III-a
  L.adauga(R, 3, 'Substantivul', [
    ['substantivul', 'Substantivul. Substantive comune și proprii', [
      ['Care cuvânt este substantiv?', 'floare', 'frumoasă|înflorește|repede', '🌷', 'Substantivul denumește ființe, lucruri, fenomene: floare.'],
      ['Care este substantiv propriu?', 'Dunărea', 'râul|apa|fluviul', '🌊', 'Substantivele proprii denumesc un anumit nume și se scriu cu literă mare.'],
      ['Care este substantiv comun?', 'oraș', 'Cluj|Iași|Timișoara', '🏙️'],
      ['Ce denumește substantivul „ploaie”?', 'un fenomen al naturii', 'o ființă|o însușire|o acțiune', '🌧️'],
      ['Găsește substantivul: „Copilul aleargă repede.”', 'copilul', 'aleargă|repede', '🧒'],
      ['Care substantiv denumește o ființă?', 'albina', 'stupul|mierea|floarea', '🐝'],
      ['Care este substantiv propriu?', 'Carpați', 'munte|deal|vârf', '⛰️'],
    ]],
    ['numarul-substantivului', 'Numărul substantivului', [
      ['Care este pluralul cuvântului „copac”?', 'copaci', 'copacul|copace|copacii', '🌳', 'Plural = mai multe: un copac, doi copaci.'],
      ['Care este singularul cuvântului „flori”?', 'floare', 'florii|flore|florile', '🌸'],
      ['Care este pluralul cuvântului „carte”?', 'cărți', 'carti|cartele|cărțile', '📚'],
      ['Care este pluralul cuvântului „ou”?', 'ouă', 'ouri|oauă|oi', '🥚'],
      ['Cuvântul „pisici” este la numărul…', 'plural', 'singular', '🐈', 'Pisici = mai multe pisici, deci plural.'],
      ['Cuvântul „masă” este la numărul…', 'singular', 'plural', '🪑'],
      ['Care substantiv are doar formă de plural (nu are singular)?', 'ochelari', 'pantof|carte|scaun', '👓'],
    ]],
    ['genul-substantivului', 'Genul substantivului', [
      ['Ce gen are substantivul „băiat”? (un băiat — doi băieți)', 'masculin', 'feminin|neutru', '👦', 'Masculin: un … / doi …'],
      ['Ce gen are substantivul „fată”? (o fată — două fete)', 'feminin', 'masculin|neutru', '👧', 'Feminin: o … / două …'],
      ['Ce gen are substantivul „scaun”? (un scaun — două scaune)', 'neutru', 'masculin|feminin', '🪑', 'Neutru: un … la singular, două … la plural.'],
      ['Ce gen are substantivul „câine”?', 'masculin', 'feminin|neutru', '🐕', 'un câine — doi câini.'],
      ['Ce gen are substantivul „pădure”?', 'feminin', 'masculin|neutru', '🌲', 'o pădure — două păduri.'],
      ['Ce gen are substantivul „creion”?', 'neutru', 'masculin|feminin', '✏️', 'un creion — două creioane.'],
    ]],
  ]);
  L.adauga(R, 3, 'Adjectivul, pronumele, verbul', [
    ['adjectivul', 'Adjectivul', [
      ['Care cuvânt este adjectiv?', 'harnic', 'furnica|muncește|mult', '🐜', 'Adjectivul arată o însușire: cum este cineva sau ceva.'],
      ['Găsește adjectivul: „Am un fular moale.”', 'moale', 'fular|am|un', '🧣'],
      ['Ce însușire se potrivește cu „soarele”?', 'strălucitor', 'strălucește|cer|ziua', '☀️'],
      ['Completează cu adjectivul potrivit: „Câinele … latră.”', 'mic', 'mică|mici|micile', '🐶', 'Adjectivul se potrivește cu substantivul: câinele (masculin, singular) mic.'],
      ['Completează: „Florile sunt …”', 'parfumate', 'parfumată|parfumat|parfum', '💐', 'Florile (plural, feminin) — parfumate.'],
      ['Care adjectiv are sens opus lui „curajos”?', 'fricos', 'viteaz|puternic|îndrăzneț', '🦁'],
    ]],
    ['pronumele', 'Pronumele personal', [
      ['Ce pronume înlocuiește „Maria”?', 'ea', 'el|ei|eu', '👧', 'Pronumele ține locul unui substantiv: Maria → ea.'],
      ['Ce pronume înlocuiește „Andrei și Radu”?', 'ei', 'ele|el|noi', '👦'],
      ['Ce pronume folosești când vorbești despre tine?', 'eu', 'tu|el|voi'],
      ['Ce pronume folosești când vorbești cu un prieten?', 'tu', 'eu|el|ei'],
      ['Găsește pronumele: „Noi plecăm în excursie.”', 'noi', 'plecăm|excursie|în', '🚌'],
      ['Ce pronume înlocuiește „fetele”?', 'ele', 'ei|ea|voi', '👭'],
      ['Ce pronume de politețe folosim pentru doamna învățătoare?', 'dumneavoastră', 'tu|ea|voi', '👩‍🏫', 'Pronumele de politețe arată respect.'],
    ]],
    ['verbul', 'Verbul', [
      ['Care cuvânt este verb?', 'citește', 'carte|frumoasă|bibliotecă', '📖', 'Verbul arată acțiunea sau starea: ce face cineva.'],
      ['Găsește verbul: „Pasărea cântă în copac.”', 'cântă', 'pasărea|copac|în', '🐦'],
      ['Ce face apa? Alege verbul:', 'curge', 'rece|râu|limpede', '💧'],
      ['În ce timp este verbul „am mâncat”?', 'trecut', 'prezent|viitor', '🍽️', 'Acțiunea s-a petrecut deja: trecut.'],
      ['În ce timp este verbul „voi scrie”?', 'viitor', 'prezent|trecut', '✍️'],
      ['În ce timp este verbul „desenez”?', 'prezent', 'trecut|viitor', '🖍️', 'Acțiunea se petrece acum: prezent.'],
      ['Care verb arată o stare, nu o acțiune?', 'stă', 'aleargă|sare|aruncă'],
    ]],
  ]);
  L.adauga(R, 3, 'Scrierea corectă și textul', [
    ['ortograme-3', 'Ortograme: la / l-a, ne / ne-a, va / v-a, ia / i-a', [
      ['Completează: „Mama … chemat acasă.” (pe el)', 'l-a', 'la', '🏡', '„L-a” = „pe el l-a”: îl cheamă. „La” arată locul: „la școală”.'],
      ['Completează: „Mergem … mare.”', 'la', 'l-a', '🏖️'],
      ['Completează: „Bunica … adus prăjituri.”', 'ne-a', 'nea', '🍪', '„Ne-a” = nouă ne-a (adus). „Nea” e prescurtare de la „nenea”.'],
      ['Completează: „Învățătoarea … dat teme.” (vouă)', 'v-a', 'va', '📚', '„V-a” = vouă v-a (dat). „Va” arată viitorul: „va ploua”.'],
      ['Completează: „Mâine … ninge.”', 'va', 'v-a', '❄️'],
      ['Completează: „Tata … dat o carte lui Mihai.”', 'i-a', 'ia', '📘', '„I-a” = lui i-a dat.'],
      ['Completează: „Ei … luat mingea.” (sunt mai mulți)', 'au', 'a', '⚽', 'Pentru mai mulți folosim „au”: ei au luat.'],
    ]],
    ['textul-narativ-3', 'Textul narativ: personaje, timp, loc', [
      ['Ce întâmplare ne povestește un text narativ?', 'o întâmplare cu personaje', 'doar cum arată un peisaj|o rețetă|o listă de cumpărături', '📖'],
      ['Ce întrebare ne arată locul întâmplării?', 'Unde?', 'Când?|Cine?|Câți?', '📍'],
      ['Ce întrebare ne arată timpul întâmplării?', 'Când?', 'Unde?|Cine?|Cum?', '⏳'],
      ['Ce este personajul principal?', 'personajul care apare cel mai mult și face acțiunile importante', 'autorul textului|cel care citește|primul cuvânt din text'],
      ['Ce este un text descriptiv?', 'un text care arată cum arată ceva', 'o întâmplare cu dialog|o listă de reguli|o ghicitoare', '🖼️'],
      ['Cum se numește convorbirea dintre personaje?', 'dialog', 'descriere|titlu|strofă', '💬'],
      ['Ce înseamnă „idee principală”?', 'cel mai important lucru dintr-un fragment', 'primul cuvânt din text|numele autorului|ultimul rând'],
      ['Cu ce începe un alineat?', 'cu un rând retras puțin spre dreapta', 'cu o linie de dialog mereu|cu titlul|cu o cifră'],
    ]],
  ]);

  // =================================================================== CLASA a IV-a
  L.adauga(R, 4, 'Părțile de vorbire', [
    ['parti-de-vorbire', 'Recapitulare: părțile de vorbire', [
      ['Ce parte de vorbire este „munte”?', 'substantiv', 'adjectiv|verb|pronume', '⛰️'],
      ['Ce parte de vorbire este „înalt”?', 'adjectiv', 'substantiv|verb|numeral'],
      ['Ce parte de vorbire este „cântă”?', 'verb', 'substantiv|adjectiv|pronume', '🎤'],
      ['Ce parte de vorbire este „noi”?', 'pronume', 'substantiv|verb|numeral'],
      ['Ce parte de vorbire este „trei”?', 'numeral', 'adjectiv|substantiv|verb', '3️⃣'],
      ['Ce parte de vorbire este „al doilea”?', 'numeral', 'adjectiv|pronume|verb', '🥈', 'Numeralul arată un număr sau ordinea: doi, al doilea.'],
    ]],
    ['numeralul', 'Numeralul', [
      ['Care cuvânt este numeral?', 'cinci', 'mulți|puțin|câțiva', '5️⃣'],
      ['Ce fel de numeral este „al treilea”?', 'numeral ordinal (arată ordinea)', 'numeral cardinal (arată numărul)', '🥉'],
      ['Ce fel de numeral este „șapte”?', 'numeral cardinal (arată numărul)', 'numeral ordinal (arată ordinea)'],
      ['Găsește numeralul: „Am citit două cărți.”', 'două', 'am|citit|cărți', '📚'],
      ['Cum se scrie corect?', 'paisprezece', 'paiprezece|patrusprezece|paisprezeci', '', '14 se scrie „paisprezece”.'],
      ['Cum se scrie corect?', 'șaisprezece', 'șasesprezece|șaiprezece|șaizeci', '', '16 se scrie „șaisprezece”.'],
    ]],
    ['timpurile-verbului', 'Verbul: persoana, numărul și timpul', [
      ['Ce timp are verbul „vom merge”?', 'viitor', 'prezent|trecut (perfect compus)'],
      ['Ce timp are verbul „au învățat”?', 'trecut (perfect compus)', 'prezent|viitor'],
      ['La ce persoană este verbul „scriu” (eu)?', 'persoana I', 'persoana a II-a|persoana a III-a'],
      ['La ce persoană este verbul „alergi” (tu)?', 'persoana a II-a', 'persoana I|persoana a III-a'],
      ['Care este forma corectă de viitor pentru „a citi”, persoana I singular?', 'voi citi', 'vom citi|va citi|veți citi'],
      ['Ce număr are verbul „cântăm”?', 'plural', 'singular', '🎶', '„Noi cântăm” — mai mulți, deci plural.'],
    ]],
  ]);
  L.adauga(R, 4, 'Propoziția', [
    ['subiect-predicat', 'Subiectul și predicatul', [
      ['Care este subiectul în „Elevii citesc atent”?', 'elevii', 'citesc|atent', '🧑‍🎓', 'Subiectul răspunde la întrebarea „cine?”: cine citește? Elevii.'],
      ['Care este predicatul în „Vântul bate puternic”?', 'bate', 'vântul|puternic', '🌬️', 'Predicatul spune ce face subiectul: ce face vântul? Bate.'],
      ['La ce întrebare răspunde subiectul?', 'cine? / ce?', 'ce face?|unde?|când?'],
      ['La ce întrebare răspunde predicatul?', 'ce face? / ce se spune despre subiect?', 'cine?|unde?|cum este?'],
      ['Care este subiectul în „Au înflorit cireșii”?', 'cireșii', 'au înflorit', '🌸', 'Subiectul poate sta și după predicat.'],
      ['Ce fel de propoziție este „Copiii se joacă.”?', 'simplă (doar subiect și predicat)', 'dezvoltată'],
      ['Ce fel de propoziție este „Copiii se joacă în parc.”?', 'dezvoltată (are și parte secundară)', 'simplă'],
      ['Ce acord este corect?', 'Florile au înflorit.', 'Florile a înflorit.|Floarea au înflorit.|Florile ai înflorit.', '🌼', 'Predicatul se acordă cu subiectul: florile (plural) au înflorit.'],
    ]],
    ['tipuri-propozitii', 'Felul propozițiilor după scopul comunicării', [
      ['Ce fel de propoziție este „Unde locuiești?”', 'interogativă', 'enunțiativă|exclamativă', '❓', 'Interogativă = întreabă ceva.'],
      ['Ce fel de propoziție este „Afară ninge.”', 'enunțiativă', 'interogativă|exclamativă', '❄️', 'Enunțiativă = ne spune ceva.'],
      ['Ce fel de propoziție este „Ce zi minunată!”', 'exclamativă', 'interogativă|enunțiativă', '🌈', 'Exclamativă = exprimă o emoție puternică.'],
      ['Ce semn are la final o propoziție interogativă?', 'semnul întrebării', 'punctul|semnul exclamării'],
    ]],
  ]);
  L.adauga(R, 4, 'Scrierea corectă și textele funcționale', [
    ['ortograme-4', 'Ortograme: într-o, dintr-un, nu-l, n-a, mi-a', [
      ['Cum se scrie corect?', 'într-o zi', 'întro zi|într o zi|în-tr-o zi', '📅', '„Într-o” se scrie cu cratimă: în + tr + o.'],
      ['Cum se scrie corect?', 'dintr-un copac', 'dintrun copac|din tr-un copac|dintr un copac', '🌳'],
      ['Completează: „… văzut nimeni.” (nu a)', 'N-a', 'Na', '🙈', '„N-a” = „nu a”.'],
      ['Completează: „… dat o carte.” (mie mi-a)', 'Mi-a', 'Mia', '📕', '„Mia” poate fi un nume sau numărul 1000 (o mie); „mi-a” = mie mi-a.'],
      ['Completează: „Nu … văzut pe Dan.” (pe el)', 'l-am', 'lam', '👀'],
      ['Cum se scrie corect?', 'nu-l găsesc', 'nul găsesc|nu l găsesc|nul-găsesc', '🔎', '„Nu-l” = „nu pe el”. „Nul” înseamnă „fără valoare”.'],
      ['Completează: „… dus acasă, că era târziu.” (noi ne)', 'Ne-am', 'Neam', '🌙', '„Neam” = familie, rude; „ne-am” = noi ne-am (dus).'],
    ]],
    ['texte-functionale', 'Scrisoarea, felicitarea, invitația', [
      ['Ce scriem la începutul unei scrisori?', 'locul, data și formula de adresare („Dragă Ana,”)', 'semnătura|„Cu drag”|titlul unei poezii', '✉️'],
      ['Cu ce încheiem o scrisoare către un prieten?', 'cu o formulă de încheiere și semnătura', 'cu titlul|cu data|cu un exercițiu', '✍️'],
      ['Ce nu poate lipsi dintr-o invitație?', 'locul, data și ora evenimentului', 'o poezie|o ghicitoare|o rețetă', '🎉'],
      ['Ce scriem pe plic?', 'adresa destinatarului', 'toată scrisoarea|o felicitare|un desen obligatoriu', '📮'],
      ['Când trimitem o felicitare?', 'cu ocazia unei sărbători sau a unei zile speciale', 'când cerem o informație|când facem cumpărături|niciodată'],
      ['Ce formulă de adresare folosim pentru doamna directoare?', 'Stimată doamnă directoare,', 'Salut, directoare!|Hei,|Dragă prietene,'],
    ]],
    ['planul-de-idei', 'Ideile principale. Planul de idei', [
      ['Ce este planul simplu de idei?', 'lista ideilor principale ale unui text, în ordine', 'lista personajelor|titlul textului|cuvintele noi din text', '📝'],
      ['Ideile principale se scriu de obicei ca…', 'propoziții enunțiative scurte', 'întrebări|exclamații|liste de cuvinte'],
      ['Ce facem înainte să scoatem ideile principale?', 'împărțim textul în fragmente', 'copiem tot textul|desenăm personajele|citim doar titlul'],
      ['Ce este rezumatul?', 'povestirea pe scurt a textului, cu cuvintele noastre', 'copierea textului cuvânt cu cuvânt|lista cuvintelor noi|dialogul personajelor'],
      ['Ce sunt cuvintele-cheie?', 'cuvintele cele mai importante, care ne ajută să înțelegem textul', 'cuvintele cele mai lungi|primele cuvinte din text|cuvintele scrise cu litere mari'],
    ]],
  ]);
})();
