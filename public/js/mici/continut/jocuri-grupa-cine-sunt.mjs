// 🎲 Jocul grupei: tema anuală „Cine sunt/suntem?”. 8 întrebări pe zi, pe aceleași subiecte ca „Ideea zilei”.
// Le citește educatoarea; copiii răspund atingând imaginile, cu degetul mare sau cu o mișcare. Texte originale.
export const JOCURI = {
  // ───────────── Eu și corpul meu (ideea-zilei-1.mjs) ─────────────
  'corpul-meu': [
    // luni: ochii și urechile (simțuri)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce vedem?', variante: [{ emoji: '👂', nume: 'urechile' }, { emoji: '👀', nume: 'ochii' }], corect: 1, indiciu: 'Îi închideți când dormiți.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce mirosim o floare?', variante: [{ emoji: '👃', nume: 'nasul' }, { emoji: '🦶', nume: 'piciorul' }], corect: 0, indiciu: 'E în mijlocul feței.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce auzim cu urechile?', variante: [{ emoji: '🌈', nume: 'curcubeul' }, { emoji: '🔔', nume: 'clopoțelul' }, { emoji: '⭐', nume: 'steaua' }], corect: 1, indiciu: 'Face cling-cling!' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce simțim gustul acru al lămâii?', variante: [{ emoji: '👀', nume: 'cu ochii' }, { emoji: '👂', nume: 'cu urechea' }, { emoji: '👅', nume: 'cu limba' }], corect: 2, indiciu: 'Stă în gură, lângă dinți.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Cu urechile vedem culorile.', corect: false, indiciu: 'Culorile le vedem cu ochii.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care nu face niciun sunet?', variante: [{ emoji: '🥁', nume: 'toba' }, { emoji: '🔔', nume: 'clopoțelul' }, { emoji: '🌈', nume: 'curcubeul' }, { emoji: '🐶', nume: 'cățelul' }], corect: 2, indiciu: 'Îl vedem pe cer, dar nu-l auzim.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte urechi vedeți?', arata: '👂👂👂', raspuns: 3 },
      { fel: 'misca', emoji: '👂', text: 'Puneți palmele pe urechi. Acum luați-le: auziți iar! Încă o dată!' },
    ],
    // marți: inima (pompă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce face bum-bum în piept?', variante: [{ emoji: '❤️', nume: 'inima' }, { emoji: '👃', nume: 'nasul' }], corect: 0, indiciu: 'Puneți mâna pe piept și ascultați.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cum bate inima după ce alergăm?', variante: [{ emoji: '🐢', nume: 'mai încet' }, { emoji: '🐇', nume: 'mai repede' }], corect: 1, indiciu: 'După alergat, bate în grabă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cât de mare e inima voastră?', variante: [{ emoji: '🍉', nume: 'cât un pepene' }, { emoji: '✊', nume: 'cât pumnul vostru' }, { emoji: '🐜', nume: 'cât o furnică' }], corect: 1, indiciu: 'Strângeți mâna. Atât e de mare!' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce trimite inima prin tot corpul?', variante: [{ emoji: '🧸', nume: 'jucării' }, { emoji: '🎈', nume: 'baloane' }, { emoji: '💨', nume: 'aer și hrană' }], corect: 2, indiciu: 'Mâinile și picioarele au nevoie de ele.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Inima bate și când dormim.', corect: true, indiciu: 'Inima lucrează mereu, zi și noapte.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce bate inima repede după alergat?', variante: [{ emoji: '😴', nume: 'corpul vrea să doarmă' }, { emoji: '💪', nume: 'corpul a lucrat mult' }, { emoji: '🍦', nume: 'vrem înghețată' }], corect: 1, indiciu: 'Corpul a muncit și cere mai mult aer.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte inimioare vedeți?', arata: '💗💗💗💗💗', raspuns: 5 },
      { fel: 'misca', emoji: '💓', text: 'Alergați pe loc până număr la 10! Stop! Puneți mâna pe inimă.' },
    ],
    // miercuri: somnul (odihnă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde dormim noaptea?', variante: [{ emoji: '🛏️', nume: 'în pat' }, { emoji: '🛁', nume: 'în cadă' }], corect: 0, indiciu: 'Are pernă și pătură.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce facem când suntem obosiți?', variante: [{ emoji: '⚽', nume: 'jucăm fotbal' }, { emoji: '😴', nume: 'ne odihnim' }], corect: 1, indiciu: 'Închidem ochii și stăm liniștiți.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce iau unii copii în pat, la somn?', variante: [{ emoji: '🥁', nume: 'toba' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '📣', nume: 'portavocea' }], corect: 1, indiciu: 'E moale și pufos.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când dormim somnul cel lung?', variante: [{ emoji: '🌙', nume: 'noaptea' }, { emoji: '☀️', nume: 'la prânz, pe soare' }, { emoji: '🌈', nume: 'când e curcubeu' }], corect: 0, indiciu: 'Pe cer apare luna.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Și animalele dorm.', corect: true, indiciu: 'Pisica doarme mult, chiar și ziua.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „p”?', variante: [{ emoji: '🌙', nume: 'luna' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '🛏️', nume: 'patul' }], corect: 2, indiciu: 'Ascultați: ppp-atul.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte stele sunt pe cer?', arata: '⭐⭐⭐⭐⭐⭐⭐', raspuns: 7 },
      { fel: 'misca', emoji: '😴', text: 'Ghemuiți-vă ca un pui care doarme. Respirați încet. Acum trezirea: întindeți-vă mari!' },
    ],
    // joi: dinții (microbi)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce spălăm dimineața și seara cu periuța?', variante: [{ emoji: '🦷', nume: 'dinții' }, { emoji: '👟', nume: 'pantofii' }], corect: 0, indiciu: 'Îi vedeți când zâmbiți.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce e mai bun pentru dinți?', variante: [{ emoji: '🍬', nume: 'bomboana' }, { emoji: '🍎', nume: 'mărul' }], corect: 1, indiciu: 'E un fruct crocant.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce sunt microbii?', variante: [{ emoji: '🐘', nume: 'animale foarte mari' }, { emoji: '🌳', nume: 'niște copaci' }, { emoji: '🔬', nume: 'viețuitoare foarte mici' }], corect: 2, indiciu: 'Sunt atât de mici încât nu-i vedeți.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce mătură periuța de pe dinți?', variante: [{ emoji: '🦠', nume: 'microbii' }, { emoji: '🌸', nume: 'florile' }, { emoji: '🎈', nume: 'baloanele' }], corect: 0, indiciu: 'Sunt foarte mici și stau pe resturile de mâncare.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Bomboanele ne spală dinții.', corect: false, indiciu: 'Dinții îi spălăm cu periuța și pasta.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu folosim când ne spălăm pe dinți?', variante: [{ emoji: '🪥', nume: 'periuța' }, { emoji: '🧴', nume: 'pasta de dinți' }, { emoji: '💧', nume: 'apa' }, { emoji: '🧦', nume: 'șoseta' }], corect: 3, indiciu: 'Pe ea o punem în picior.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți dinți vedeți?', arata: '🦷🦷🦷🦷🦷🦷', raspuns: 6 },
      { fel: 'misca', emoji: '🦷', text: 'Periați-vă dinții cu o periuță închipuită! Sus-jos, sus-jos. Acum zâmbiți larg!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce simțim mirosul unei flori?', variante: [{ emoji: '👃', nume: 'cu nasul' }, { emoji: '👂', nume: 'cu urechea' }], corect: 0, indiciu: 'E în mijlocul feței.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce bate mai repede când alergăm?', variante: [{ emoji: '🦷', nume: 'dintele' }, { emoji: '❤️', nume: 'inima' }], corect: 1, indiciu: 'Face bum-bum în piept.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne odihnește corpul?', variante: [{ emoji: '📺', nume: 'televizorul' }, { emoji: '😴', nume: 'somnul' }, { emoji: '🍭', nume: 'acadeaua' }], corect: 1, indiciu: 'Îl facem noaptea, în pat.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce simțim blana moale a pisicii?', variante: [{ emoji: '✋', nume: 'cu mâna' }, { emoji: '👀', nume: 'cu ochii' }, { emoji: '👂', nume: 'cu urechea' }], corect: 0, indiciu: 'O mângâiem ușor, cu palma.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Inima noastră e mare cât un pepene.', corect: false, indiciu: 'Inima e cam cât pumnul vostru.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce ne spălăm pe dinți?', variante: [{ emoji: '🎨', nume: 'ca să fie colorați' }, { emoji: '🦠', nume: 'ca să plece microbii' }, { emoji: '😴', nume: 'ca să adormim' }], corect: 1, indiciu: 'Peria mătură ceva foarte mic.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte palme vedeți?', arata: '✋✋✋✋✋✋✋✋✋', raspuns: 9 },
      { fel: 'misca', emoji: '🌟', text: 'Atingeți ochii, urechile, nasul și gura. Acum puneți mâna pe inimă!' },
    ],
  ],

  // ───────────── Familia și prietenii mei (ideea-zilei-1.mjs) ─────────────
  familia: [
    // luni: familia mea (rude)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine doarme în leagăn?', variante: [{ emoji: '👶', nume: 'bebelușul' }, { emoji: '👵', nume: 'bunica' }], corect: 0, indiciu: 'E foarte mic și bea lapte.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce dăm unui om drag?', variante: [{ emoji: '😠', nume: 'o încruntare' }, { emoji: '🤗', nume: 'o îmbrățișare' }], corect: 1, indiciu: 'Deschideți brațele larg!' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine poate fi o rudă?', variante: [{ emoji: '🐻', nume: 'ursul din pădure' }, { emoji: '👴', nume: 'bunicul' }, { emoji: '🦁', nume: 'leul' }], corect: 1, indiciu: 'Vă spune povești și vă iubește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine are grijă de puiul de pisică?', variante: [{ emoji: '🐟', nume: 'peștele' }, { emoji: '🐶', nume: 'cățelul' }, { emoji: '🐈', nume: 'mama pisică' }], corect: 2, indiciu: 'Și ea face miau.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Unele familii sunt mari, altele sunt mici.', corect: true, indiciu: 'Fiecare familie e altfel, și e bine așa.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „b”?', variante: [{ emoji: '🐈', nume: 'pisica' }, { emoji: '👵', nume: 'bunica' }, { emoji: '🐶', nume: 'cățelul' }, { emoji: '🏠', nume: 'casa' }], corect: 1, indiciu: 'Ascultați: bbb-unica.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte căsuțe vedeți?', arata: '🏠🏠', raspuns: 2 },
      { fel: 'misca', emoji: '🤗', text: 'Legănați un bebeluș închipuit, încet. Acum strângeți-vă singuri în brațe!' },
    ],
    // marți: ne ajutăm (treburi)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce udăm acasă?', variante: [{ emoji: '📺', nume: 'televizorul' }, { emoji: '🌷', nume: 'floarea' }], corect: 1, indiciu: 'Are nevoie de apă ca să crească.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce măturăm?', variante: [{ emoji: '🧹', nume: 'cu mătura' }, { emoji: '🍌', nume: 'cu banana' }], corect: 0, indiciu: 'Are o coadă lungă și peri.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce strângem după joacă?', variante: [{ emoji: '🌧️', nume: 'ploaia' }, { emoji: '🧸', nume: 'jucăriile' }, { emoji: '☀️', nume: 'soarele' }], corect: 1, indiciu: 'Le punem la loc, în cutie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce treabă mică poate face un copil?', variante: [{ emoji: '🚗', nume: 'conduce mașina' }, { emoji: '🍳', nume: 'gătește la aragaz' }, { emoji: '🧦', nume: 'strânge șosetele' }], corect: 2, indiciu: 'E o treabă pentru mâini mici.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Când ne ajutăm, terminăm mai repede.', corect: true, indiciu: 'Împreună, treaba merge repede.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu folosim la curățenie?', variante: [{ emoji: '🧹', nume: 'mătura' }, { emoji: '🧽', nume: 'buretele' }, { emoji: '🎈', nume: 'balonul' }, { emoji: '🧺', nume: 'coșul de rufe' }], corect: 2, indiciu: 'Cu el ne jucăm, nu facem curat.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte linguri sunt pe masă?', arata: '🥄🥄🥄🥄', raspuns: 4 },
      { fel: 'misca', emoji: '🧹', text: 'Măturați cu o mătură închipuită! Acum ștergeți masa: cerc, cerc. Bravo!' },
    ],
    // miercuri: prietenii (prietenie)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce faceți cu mâna când spuneți „Bună!”?', variante: [{ emoji: '👋', nume: 'facem cu mâna' }, { emoji: '✊', nume: 'strângem pumnul' }], corect: 0, indiciu: 'Mișcați palma, așa!' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce fac prietenii împreună?', variante: [{ emoji: '😠', nume: 'se ceartă mereu' }, { emoji: '🧩', nume: 'se joacă' }], corect: 1, indiciu: 'Le place să stea împreună.' },
      { fel: 'alege', nivel: 2, intrebare: 'Vedeți un copil nou. Ce faceți?', variante: [{ emoji: '🙈', nume: 'mă ascund' }, { emoji: '😝', nume: 'scot limba' }, { emoji: '🙋', nume: 'întreb: „Cum te cheamă?”' }], corect: 2, indiciu: 'Prietenia începe cu o întrebare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Prietenul vostru e trist. Ce faceți?', variante: [{ emoji: '😂', nume: 'râd de el' }, { emoji: '💛', nume: 'îl întreb ce are' }, { emoji: '🏃', nume: 'fug' }], corect: 1, indiciu: 'Prietenii sunt buni unii cu alții.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Ca să faci un prieten, te ascunzi sub masă.', corect: false, indiciu: 'Zâmbim și spunem „Bună!”.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce spuneți primul unui copil nou?', variante: [{ emoji: '🧩', nume: '„La revedere!”' }, { emoji: '👋', nume: '„Bună!”' }, { emoji: '🙋', nume: '„Vrei să ne jucăm?”' }], corect: 1, indiciu: 'Întâi salutăm, apoi întrebăm.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte fețe zâmbesc?', arata: '😊😊😊😊😊😊😊😊', raspuns: 8 },
      { fel: 'misca', emoji: '👋', text: 'Faceți cu mâna tuturor! Acum dansați pe loc: un pas stânga, un pas dreapta!' },
    ],
    // joi: împărțim și așteptăm rândul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cum stăm la tobogan?', variante: [{ emoji: '🏃', nume: 'toți deodată' }, { emoji: '🚶', nume: 'unul după altul' }], corect: 1, indiciu: 'Fiecare își așteaptă rândul.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce spunem când împărțim o jucărie?', variante: [{ emoji: '🤝', nume: '„Acum tu, apoi eu!”' }, { emoji: '😠', nume: '„E doar a mea!”' }], corect: 0, indiciu: 'Așa se joacă amândoi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Aveți două mere. Ce faceți cu un prieten?', variante: [{ emoji: '🙈', nume: 'le ascund pe amândouă' }, { emoji: '😭', nume: 'plâng' }, { emoji: '🍎', nume: 'îi dau și lui unul' }], corect: 2, indiciu: 'Împărțim: unul mie, unul ție.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce faceți cât așteptați rândul?', variante: [{ emoji: '😠', nume: 'împing' }, { emoji: '🎵', nume: 'cânt încet' }, { emoji: '🏃', nume: 'fug în față' }], corect: 1, indiciu: 'Ceva liniștit, care trece timpul.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'La tobogan urcăm toți deodată, în grămadă.', corect: false, indiciu: 'Urcăm pe rând, unul după altul.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce stăm pe rând la tobogan?', variante: [{ emoji: '🎨', nume: 'ca să fie colorat' }, { emoji: '😴', nume: 'ca să adormim' }, { emoji: '🤝', nume: 'ca să se joace toți' }], corect: 2, indiciu: 'Așa vine rândul fiecăruia.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte mașinuțe vedeți?', arata: '🚗🚗🚗🚗🚗🚗', raspuns: 6 },
      { fel: 'misca', emoji: '⏳', text: 'Ridicați mâna dreaptă: e rândul ei! Acum mâna stângă. Acum un picior!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine are grijă de un bebeluș?', variante: [{ emoji: '🐱', nume: 'pisica' }, { emoji: '🧑', nume: 'un adult' }], corect: 1, indiciu: 'Îl ține în brațe și îi dă lapte.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce strângem praful?', variante: [{ emoji: '🧹', nume: 'cu mătura' }, { emoji: '🍦', nume: 'cu înghețata' }], corect: 0, indiciu: 'Face fâș, fâș pe jos.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se joacă doi prieteni cu o minge?', variante: [{ emoji: '😭', nume: 'plâng amândoi' }, { emoji: '⚽', nume: 'și-o dau unul altuia' }, { emoji: '🙈', nume: 'o ascunde unul' }], corect: 1, indiciu: 'Pe rând: tu, apoi eu.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce spunem când cineva ne ajută?', variante: [{ emoji: '😠', nume: '„Pleacă!”' }, { emoji: '🤐', nume: 'nimic' }, { emoji: '😊', nume: '„Mulțumesc!”' }], corect: 2, indiciu: 'Un cuvânt frumos, care face bine.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Bebelușul e mai înalt decât bunicul.', corect: false, indiciu: 'Bebelușul e foarte mic.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „m”?', variante: [{ emoji: '👵', nume: 'bunica' }, { emoji: '🧹', nume: 'mătura' }, { emoji: '🐈', nume: 'pisica' }, { emoji: '🧸', nume: 'ursulețul' }], corect: 1, indiciu: 'Ascultați: mmm-ătura.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte inimioare vedeți?', arata: '💛💛💛💛💛💛💛💛💛💛', raspuns: 10 },
      { fel: 'misca', emoji: '🌟', text: 'Faceți cu mâna: „Bună!”. Măturați puțin. Acum așteptați nemișcați, ca statuile!' },
    ],
  ],

  // ───────────── Casa mea (ideea-zilei-4.mjs) ─────────────
  casa: [
    // luni: camerele casei
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde stă perna?', variante: [{ emoji: '🛏️', nume: 'pe pat' }, { emoji: '🍳', nume: 'în tigaie' }], corect: 0, indiciu: 'Pe ea puneți capul la somn.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde ne spălăm pe mâini?', variante: [{ emoji: '🛋️', nume: 'în sufragerie' }, { emoji: '🛁', nume: 'în baie' }], corect: 1, indiciu: 'Acolo sunt chiuveta și săpunul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde se gătește mâncarea?', variante: [{ emoji: '🛁', nume: 'în baie' }, { emoji: '🛏️', nume: 'în dormitor' }, { emoji: '🍳', nume: 'în bucătărie' }], corect: 2, indiciu: 'Acolo e aragazul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce găsim în baie?', variante: [{ emoji: '🛋️', nume: 'canapeaua' }, { emoji: '🧼', nume: 'săpunul' }, { emoji: '🛏️', nume: 'patul' }], corect: 1, indiciu: 'Face spumă pe mâini.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Dormim noaptea în cada din baie.', corect: false, indiciu: 'Dormim în pat, în dormitor.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu găsim în bucătărie?', variante: [{ emoji: '🍳', nume: 'tigaia' }, { emoji: '🍽️', nume: 'farfuria' }, { emoji: '🛏️', nume: 'patul' }, { emoji: '🥄', nume: 'lingura' }], corect: 2, indiciu: 'Pe el dormim, în dormitor.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte case vedeți?', arata: '🏡🏡🏡', raspuns: 3 },
      { fel: 'misca', emoji: '🛏️', text: 'Puneți capul pe mâini și sforăiți încet. Acum amestecați în oală!' },
    ],
    // marți: cine locuiește aici (adresă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce are orice casă?', variante: [{ emoji: '🐟', nume: 'niște aripioare' }, { emoji: '🚪', nume: 'o ușă' }], corect: 1, indiciu: 'Prin ea intrați în casă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde mergem seara, după grădiniță?', variante: [{ emoji: '🏠', nume: 'acasă' }, { emoji: '☁️', nume: 'pe un nor' }], corect: 0, indiciu: 'Acolo ne așteaptă cei dragi.' },
      { fel: 'alege', nivel: 2, intrebare: 'V-ați rătăcit. Pe cine rugați să vă ajute?', variante: [{ emoji: '🌳', nume: 'un copac' }, { emoji: '👮', nume: 'un polițist' }, { emoji: '🐦', nume: 'o vrabie' }], corect: 1, indiciu: 'Poartă uniformă și ajută oamenii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce spunem când ne prezentăm?', variante: [{ emoji: '🍪', nume: 'rețeta de biscuiți' }, { emoji: '🌧️', nume: 'cum e vremea' }, { emoji: '🏷️', nume: 'numele nostru' }], corect: 2, indiciu: 'Așa vă strigă educatoarea.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Fiecare om are un nume.', corect: true, indiciu: 'Și voi aveți un nume.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „c”?', variante: [{ emoji: '🚪', nume: 'ușa' }, { emoji: '🛏️', nume: 'patul' }, { emoji: '🏠', nume: 'casa' }, { emoji: '🌙', nume: 'luna' }], corect: 2, indiciu: 'Ascultați: ccc-asa.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte uși vedeți?', arata: '🚪🚪🚪🚪🚪', raspuns: 5 },
      { fel: 'misca', emoji: '👏', text: 'Mergeți pe loc până acasă. Cioc, cioc! Spuneți-vă numele, bătând din palme.' },
    ],
    // miercuri: ordinea acasă (a aranja)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde stau cărțile?', variante: [{ emoji: '🍲', nume: 'în oală' }, { emoji: '📚', nume: 'pe raft' }], corect: 1, indiciu: 'Stau una lângă alta, sus.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce punem în dulap?', variante: [{ emoji: '👕', nume: 'hainele' }, { emoji: '🍝', nume: 'spaghetele' }], corect: 0, indiciu: 'Le îmbrăcăm dimineața.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde e locul periuței de dinți?', variante: [{ emoji: '🛏️', nume: 'în pat' }, { emoji: '🧸', nume: 'în cutia cu jucării' }, { emoji: '🛁', nume: 'în baie' }], corect: 2, indiciu: 'Acolo ne spălăm pe dinți.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce înseamnă „a aranja”?', variante: [{ emoji: '📦', nume: 'pun lucrurile la locul lor' }, { emoji: '🌪️', nume: 'arunc totul pe jos' }, { emoji: '😴', nume: 'dorm' }], corect: 0, indiciu: 'Fiecare lucru are locul lui.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pantofii stau în frigider.', corect: false, indiciu: 'Pantofii stau la ușă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu stă în dulapul cu haine?', variante: [{ emoji: '👕', nume: 'tricoul' }, { emoji: '🍌', nume: 'banana' }, { emoji: '👖', nume: 'pantalonii' }, { emoji: '🧥', nume: 'geaca' }], corect: 1, indiciu: 'Pe ea o mâncăm.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte cărți sunt pe raft?', arata: '📕📕📕📕📕📕📕', raspuns: 7 },
      { fel: 'misca', emoji: '🧺', text: 'Faceți-vă umerașe: brațele întinse în lături! Acum împăturiți un tricou închipuit.' },
    ],
    // joi: siguranța acasă
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce e fierbinte în bucătărie?', variante: [{ emoji: '🧊', nume: 'gheața' }, { emoji: '🍲', nume: 'oala de pe aragaz' }], corect: 1, indiciu: 'Din ea iese abur.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce ne dă doar un adult?', variante: [{ emoji: '💊', nume: 'medicamentele' }, { emoji: '🧸', nume: 'ursulețul' }], corect: 0, indiciu: 'Le luăm doar când suntem bolnavi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce nu atingem niciodată?', variante: [{ emoji: '📖', nume: 'cartea' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '🔌', nume: 'priza' }], corect: 2, indiciu: 'Prin ea trece curentul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Vedeți o pastilă pe jos. Ce faceți?', variante: [{ emoji: '😋', nume: 'o gust' }, { emoji: '🙋', nume: 'chem un adult' }, { emoji: '🎈', nume: 'mă joc cu ea' }], corect: 1, indiciu: 'Pastilele sunt doar pentru adulți.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Aragazul pornit e fierbinte.', corect: true, indiciu: 'De aceea gătesc doar adulții.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce nu atingem aragazul?', variante: [{ emoji: '🔥', nume: 'e fierbinte și arde' }, { emoji: '🧊', nume: 'e prea rece' }, { emoji: '🎨', nume: 'e prea colorat' }, { emoji: '😴', nume: 'doarme' }], corect: 0, indiciu: 'Pe el fierbe oala.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte prize vedeți? Nu le atingem!', arata: '🔌🔌🔌🔌', raspuns: 4 },
      { fel: 'misca', emoji: '🚦', text: 'Eu spun un lucru. La „minge”, săriți! La „priză”, înghețați și spuneți: „Chem un adult!”' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde facem baie?', variante: [{ emoji: '🛁', nume: 'în cadă' }, { emoji: '🍳', nume: 'în tigaie' }], corect: 0, indiciu: 'Se umple cu apă și spumă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce găsim în bucătărie?', variante: [{ emoji: '🛁', nume: 'cada' }, { emoji: '🍽️', nume: 'farfuria' }], corect: 1, indiciu: 'Din ea mâncăm.' },
      { fel: 'alege', nivel: 2, intrebare: 'V-ați rătăcit. Cui spuneți cum vă cheamă?', variante: [{ emoji: '👮', nume: 'unui polițist' }, { emoji: '🐈', nume: 'unei pisici' }, { emoji: '🌳', nume: 'unui copac' }], corect: 0, indiciu: 'Un adult care ajută oamenii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce e bun de joacă?', variante: [{ emoji: '🔌', nume: 'priza' }, { emoji: '💊', nume: 'pastila' }, { emoji: '⚽', nume: 'mingea' }], corect: 2, indiciu: 'E rotundă și sare.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Ursulețul stă în frigider, lângă lapte.', corect: false, indiciu: 'Jucăriile stau în cutia lor.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce faceți întâi, când intrați în casă?', variante: [{ emoji: '😴', nume: 'mă culc' }, { emoji: '👟', nume: 'mă descalț' }, { emoji: '🍽️', nume: 'mănânc' }], corect: 1, indiciu: 'Pantofii rămân la ușă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte chei vedeți?', arata: '🔑🔑🔑🔑🔑🔑🔑🔑🔑', raspuns: 9 },
      { fel: 'misca', emoji: '🏠', text: 'Faceți-vă o casă: brațele sus, ca un acoperiș! Acum deschideți ușa: scârț!' },
    ],
  ],

  // ───────────── Mâncăm sănătos (ideea-zilei-5.mjs) ─────────────
  hrana: [
    // luni: fructe și legume colorate (vitamine)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care fruct e roșu?', variante: [{ emoji: '🍓', nume: 'căpșuna' }, { emoji: '🍌', nume: 'banana' }], corect: 0, indiciu: 'E mică, roșie și dulce.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care legumă e verde?', variante: [{ emoji: '🍊', nume: 'portocala' }, { emoji: '🥒', nume: 'castravetele' }], corect: 1, indiciu: 'E lung și verde, ca iarba.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce culoare are salata?', variante: [{ emoji: '🔵', nume: 'albastră' }, { emoji: '🔴', nume: 'roșie' }, { emoji: '🟢', nume: 'verde' }], corect: 2, indiciu: 'E ca iarba din curte.' },
      { fel: 'alege', nivel: 2, intrebare: 'Care dintre ele e un fruct?', variante: [{ emoji: '🍞', nume: 'pâinea' }, { emoji: '🍐', nume: 'para' }, { emoji: '🧀', nume: 'brânza' }], corect: 1, indiciu: 'Crește în pom.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Fructele și legumele au vitamine.', corect: true, indiciu: 'Vitaminele ne ajută să creștem.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „m”?', variante: [{ emoji: '🍐', nume: 'para' }, { emoji: '🍎', nume: 'mărul' }, { emoji: '🍌', nume: 'banana' }, { emoji: '🍓', nume: 'căpșuna' }], corect: 1, indiciu: 'Ascultați: mmm-ărul.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte mere vedeți?', arata: '🍎🍎🍎', raspuns: 3 },
      { fel: 'misca', emoji: '🍎', text: 'Culegeți mere din pom: sus, pe vârfuri! Puneți-le în coș, jos!' },
    ],
    // marți: apa (sete)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Din ce bem apă?', variante: [{ emoji: '🥛', nume: 'din pahar' }, { emoji: '👟', nume: 'din pantof' }], corect: 0, indiciu: 'Îl ținem în mână și sorbim.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine are nevoie de apă?', variante: [{ emoji: '🧸', nume: 'ursulețul de pluș' }, { emoji: '🌷', nume: 'floarea' }], corect: 1, indiciu: 'Fără apă, se ofilește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când ne e cel mai sete?', variante: [{ emoji: '📖', nume: 'când citim' }, { emoji: '😴', nume: 'când dormim' }, { emoji: '🏃', nume: 'după ce alergăm' }], corect: 2, indiciu: 'Corpul a lucrat și a transpirat.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce băutură nu are zahăr?', variante: [{ emoji: '🍫', nume: 'ciocolata caldă' }, { emoji: '💧', nume: 'apa' }, { emoji: '🧃', nume: 'sucul din cutie' }], corect: 1, indiciu: 'Curge din izvor și e limpede.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Bem apă dintr-o șosetă.', corect: false, indiciu: 'Bem apă din pahar sau din cană.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce ne e sete după joacă?', variante: [{ emoji: '🏃', nume: 'corpul a pierdut apă' }, { emoji: '🎨', nume: 'ne-am colorat' }, { emoji: '🌙', nume: 'vine noaptea' }], corect: 0, indiciu: 'Am transpirat când am alergat.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte picături vedeți?', arata: '💧💧💧💧💧', raspuns: 5 },
      { fel: 'misca', emoji: '💧', text: 'Faceți-vă picături de ploaie: degetele coboară de sus până jos. Pic, pic, pic!' },
    ],
    // miercuri: micul dejun (energie)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Când mâncăm micul dejun?', variante: [{ emoji: '🌙', nume: 'noaptea târziu' }, { emoji: '☀️', nume: 'dimineața' }], corect: 1, indiciu: 'După ce ne trezim.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce e bun la micul dejun?', variante: [{ emoji: '🥚', nume: 'un ou' }, { emoji: '🧽', nume: 'un burete' }], corect: 0, indiciu: 'Îl face găina.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce este energia?', variante: [{ emoji: '🌧️', nume: 'ploaia' }, { emoji: '😴', nume: 'somnul de noapte' }, { emoji: '💪', nume: 'puterea de a ne juca' }], corect: 2, indiciu: 'Cu ea alergăm și sărim.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce e bun de băut la micul dejun?', variante: [{ emoji: '🥛', nume: 'laptele' }, { emoji: '🍭', nume: 'acadeaua' }, { emoji: '🍟', nume: 'cartofii prăjiți' }], corect: 0, indiciu: 'E alb și îl dă vaca.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'După micul dejun avem putere de joacă.', corect: true, indiciu: 'Hrana ne dă energie.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem întâi dimineața?', variante: [{ emoji: '🍞', nume: 'mâncăm' }, { emoji: '⏰', nume: 'ne trezim' }, { emoji: '🎒', nume: 'plecăm la grădiniță' }], corect: 1, indiciu: 'Înainte de toate, deschidem ochii.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte ouă sunt în coș?', arata: '🥚🥚🥚🥚🥚🥚🥚🥚', raspuns: 8 },
      { fel: 'misca', emoji: '⚡', text: 'Arătați mușchii plini de energie! Acum săriți ca mingea, de 3 ori!' },
    ],
    // joi: mâini curate înainte de masă (microbi)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce ne spălăm pe mâini?', variante: [{ emoji: '🍯', nume: 'cu miere' }, { emoji: '🧼', nume: 'cu săpun' }], corect: 1, indiciu: 'Face spumă albă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce curge din robinet?', variante: [{ emoji: '💧', nume: 'apa' }, { emoji: '🥛', nume: 'laptele' }], corect: 0, indiciu: 'E limpede, ca la ploaie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când ne spălăm pe mâini?', variante: [{ emoji: '🎈', nume: 'când zboară balonul' }, { emoji: '🍽️', nume: 'înainte de masă' }, { emoji: '😴', nume: 'în somn' }], corect: 1, indiciu: 'Înainte să atingem mâncarea.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se adună pe mâini?', variante: [{ emoji: '🌈', nume: 'curcubeie' }, { emoji: '⭐', nume: 'stele' }, { emoji: '🦠', nume: 'microbi' }], corect: 2, indiciu: 'Sunt prea mici ca să-i vedem.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Ne spălăm pe mâini cu ciocolată.', corect: false, indiciu: 'Ne spălăm cu apă și săpun.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem după ce ne săpunim mâinile?', variante: [{ emoji: '🍽️', nume: 'mâncăm imediat' }, { emoji: '🎨', nume: 'pictăm' }, { emoji: '🧸', nume: 'ne jucăm' }, { emoji: '💧', nume: 'clătim cu apă' }], corect: 3, indiciu: 'Spuma trebuie să plece.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte săpunuri vedeți?', arata: '🧼🧼🧼🧼🧼🧼', raspuns: 6 },
      { fel: 'misca', emoji: '🧼', text: 'Frecați palmele ca la săpun! Și degetele, și unghiile. Acum scuturați apa!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e o legumă?', variante: [{ emoji: '🥕', nume: 'morcovul' }, { emoji: '🍰', nume: 'tortul' }], corect: 0, indiciu: 'E portocaliu și crește în pământ.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce e mai sănătos?', variante: [{ emoji: '🍭', nume: 'acadeaua' }, { emoji: '🍏', nume: 'mărul verde' }], corect: 1, indiciu: 'Are vitamine și crește în pom.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește masa de dimineață?', variante: [{ emoji: '☀️', nume: 'micul dejun' }, { emoji: '🌙', nume: 'cina' }, { emoji: '🍰', nume: 'desertul' }], corect: 0, indiciu: 'Ne dă energie pentru toată dimineața.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce culoare are morcovul?', variante: [{ emoji: '🟣', nume: 'mov' }, { emoji: '🔵', nume: 'albastru' }, { emoji: '🟠', nume: 'portocaliu' }], corect: 2, indiciu: 'Ca o portocală.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Morcovul e albastru cu buline.', corect: false, indiciu: 'Morcovul e portocaliu.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește?', variante: [{ emoji: '👟', nume: 'pantoful' }, { emoji: '🍎', nume: 'mărul' }, { emoji: '🍌', nume: 'banana' }, { emoji: '🍐', nume: 'para' }], corect: 0, indiciu: 'Nu se mănâncă: se pune în picior.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți morcovi vedeți?', arata: '🥕🥕🥕🥕🥕🥕🥕🥕🥕🥕', raspuns: 10 },
      { fel: 'misca', emoji: '🥕', text: 'Faceți-vă morcovi în pământ: ghemuiți! Acum creșteți încet, încet, până sus!' },
    ],
  ],

  // ───────────── Hainele mele (ideea-zilei-5.mjs) ─────────────
  hainele: [
    // luni: haine pentru fiecare vreme (anotimp)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce luăm când plouă?', variante: [{ emoji: '☂️', nume: 'umbrela' }, { emoji: '🕶️', nume: 'ochelarii de soare' }], corect: 0, indiciu: 'O deschidem deasupra capului.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce punem la gât iarna?', variante: [{ emoji: '👕', nume: 'tricoul subțire' }, { emoji: '🧣', nume: 'fularul' }], corect: 1, indiciu: 'E lung, moale și călduros.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce purtăm vara, la mare?', variante: [{ emoji: '🧥', nume: 'geaca groasă' }, { emoji: '🧤', nume: 'mănușile' }, { emoji: '🩳', nume: 'pantalonii scurți' }], corect: 2, indiciu: 'Vara e cald, deci haine subțiri.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce anotimp vine cu zăpadă?', variante: [{ emoji: '☀️', nume: 'vara' }, { emoji: '❄️', nume: 'iarna' }, { emoji: '🌸', nume: 'primăvara' }], corect: 1, indiciu: 'Atunci facem oameni de zăpadă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Iarna, la zăpadă, purtăm sandale.', corect: false, indiciu: 'Iarna purtăm cizme calde.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce anotimp vine după toamnă?', variante: [{ emoji: '❄️', nume: 'iarna' }, { emoji: '☀️', nume: 'vara' }, { emoji: '🌸', nume: 'primăvara' }], corect: 0, indiciu: 'Frunzele au căzut, urmează frigul.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte mănuși vedeți?', arata: '🧤🧤', raspuns: 2 },
      { fel: 'misca', emoji: '❄️', text: 'E iarnă: tremurați de frig, brrr! Acum e vară: faceți-vă vânt cu mâna!' },
    ],
    // marți: ne îmbrăcăm pe rând (ordine)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce punem în picioare înainte de pantofi?', variante: [{ emoji: '🧦', nume: 'șosetele' }, { emoji: '🧢', nume: 'șapca' }], corect: 0, indiciu: 'Sunt moi și stau pe piele.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce încălțăm?', variante: [{ emoji: '👕', nume: 'tricoul' }, { emoji: '👟', nume: 'pantofii' }], corect: 1, indiciu: 'Îi punem în picioare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce îmbrăcăm întâi?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '🧣', nume: 'fularul' }, { emoji: '👕', nume: 'tricoul' }], corect: 2, indiciu: 'Stă lângă piele.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce stă lângă piele?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '🧦', nume: 'șosetele' }, { emoji: '🧣', nume: 'fularul' }], corect: 1, indiciu: 'Le punem primele în picioare.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Punem șosetele înainte de pantofi.', corect: true, indiciu: 'Întâi șosetele, apoi pantofii.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „g”?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '🧦', nume: 'șoseta' }, { emoji: '👖', nume: 'pantalonii' }, { emoji: '🧣', nume: 'fularul' }], corect: 0, indiciu: 'Ascultați: ggg-eaca.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte șosete vedeți?', arata: '🧦🧦🧦🧦', raspuns: 4 },
      { fel: 'misca', emoji: '👖', text: 'Îmbrăcați-vă în joacă: pantalonii, un picior, apoi celălalt! Acum geaca!' },
    ],
    // miercuri: cum se închid hainele (fermoar)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e nasturele?', variante: [{ emoji: '🔘', nume: 'nasturele' }, { emoji: '🎈', nume: 'balonul' }], corect: 0, indiciu: 'E mic, rotund și intră în găurică.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce face „zzzip”?', variante: [{ emoji: '🥁', nume: 'toba' }, { emoji: '🤐', nume: 'fermoarul' }], corect: 1, indiciu: 'Îl trageți în sus la geacă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce are nasturi?', variante: [{ emoji: '🍌', nume: 'banana' }, { emoji: '🐟', nume: 'peștele' }, { emoji: '👔', nume: 'cămașa' }], corect: 2, indiciu: 'O îmbrăcăm, are mâneci și guler.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce haină are adesea fermoar?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '🧦', nume: 'șoseta' }, { emoji: '🧢', nume: 'șapca' }], corect: 0, indiciu: 'O punem ultima, când ieșim.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Fermoarul are dinți mici care se prind.', corect: true, indiciu: 'Dinții lui se țin unii de alții.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce legăm șireturile?', variante: [{ emoji: '🎨', nume: 'ca să fie colorate' }, { emoji: '🍦', nume: 'ca să ne fie foame' }, { emoji: '🎵', nume: 'ca să cânte' }, { emoji: '👟', nume: 'ca să stea pantoful bine' }], corect: 3, indiciu: 'Altfel pantoful cade din picior.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte funde vedeți?', arata: '🎀🎀🎀🎀🎀🎀🎀', raspuns: 7 },
      { fel: 'misca', emoji: '🤐', text: 'Trageți un fermoar închipuit: de jos până sus, zzzip! Și înapoi!' },
    ],
    // joi: haine curate (rufe)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine pune la spălat hainele murdare?', variante: [{ emoji: '🧑', nume: 'un adult' }, { emoji: '🐱', nume: 'pisica' }], corect: 0, indiciu: 'Cineva mare, din casă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde se usucă rufele?', variante: [{ emoji: '🍲', nume: 'în supă' }, { emoji: '☀️', nume: 'la soare' }], corect: 1, indiciu: 'Acolo e cald și bate vântul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când se murdăresc hainele?', variante: [{ emoji: '⚽', nume: 'când ne jucăm afară' }, { emoji: '🛁', nume: 'când facem baie' }, { emoji: '😴', nume: 'când dormim' }], corect: 0, indiciu: 'Afară sunt praf și noroi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce împăturim și punem în dulap?', variante: [{ emoji: '🍝', nume: 'spaghetele' }, { emoji: '👕', nume: 'hainele curate' }, { emoji: '💧', nume: 'apa' }], corect: 1, indiciu: 'Sunt spălate și uscate.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Tricoul murdar se pune în frigider.', corect: false, indiciu: 'Tricoul murdar merge în coșul de rufe.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem cu hainele după ce s-au spălat?', variante: [{ emoji: '⚽', nume: 'le murdărim iar' }, { emoji: '🧸', nume: 'le dăm jucăriilor' }, { emoji: '👕', nume: 'le punem la uscat' }], corect: 2, indiciu: 'Sunt ude și trebuie să se usuce.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte tricouri vedeți?', arata: '👕👕👕👕👕', raspuns: 5 },
      { fel: 'misca', emoji: '🧺', text: 'Aruncați un tricou închipuit în coșul de rufe: hop! Încă o dată!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce purtăm pe cap, la soare?', variante: [{ emoji: '🧢', nume: 'șapca' }, { emoji: '🧦', nume: 'șoseta' }], corect: 0, indiciu: 'Are un cozoroc în față.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce se închide cu fermoar?', variante: [{ emoji: '🍎', nume: 'mărul' }, { emoji: '🧥', nume: 'geaca' }], corect: 1, indiciu: 'O îmbrăcăm când e frig.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce îmbrăcăm înainte de pantofi?', variante: [{ emoji: '🧣', nume: 'fularul' }, { emoji: '🧤', nume: 'mănușile' }, { emoji: '🧦', nume: 'șosetele' }], corect: 2, indiciu: 'Le punem tot în picioare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce haină ne ține de cald iarna?', variante: [{ emoji: '🧥', nume: 'geaca groasă' }, { emoji: '👕', nume: 'tricoul subțire' }, { emoji: '🩳', nume: 'pantalonii scurți' }], corect: 0, indiciu: 'E groasă și are glugă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pantofii se pun pe cap, ca o pălărie.', corect: false, indiciu: 'Pantofii se pun în picioare.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu purtăm iarna, la zăpadă?', variante: [{ emoji: '🧤', nume: 'mănușile' }, { emoji: '🧣', nume: 'fularul' }, { emoji: '🩳', nume: 'pantalonii scurți' }, { emoji: '🧥', nume: 'geaca' }], corect: 2, indiciu: 'Îi purtăm vara, când e cald.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte șosete vedeți?', arata: '🧦🧦🧦🧦🧦🧦🧦🧦🧦', raspuns: 9 },
      { fel: 'misca', emoji: '👕', text: 'Îmbrăcați-vă în joacă: șosetele, pantalonii, tricoul, geaca! Gata de ieșit!' },
    ],
  ],

  // ───────────── Cresc și învăț (ideea-zilei-5.mjs) ─────────────
  cresc: [
    // luni: am fost bebeluș
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine e mai mic?', variante: [{ emoji: '👴', nume: 'bunicul' }, { emoji: '👶', nume: 'bebelușul' }], corect: 1, indiciu: 'Îl ținem în brațe.' },
      { fel: 'alege', nivel: 1, intrebare: 'Din ce bea lapte un bebeluș?', variante: [{ emoji: '🍼', nume: 'din biberon' }, { emoji: '🍴', nume: 'din furculiță' }], corect: 0, indiciu: 'Are o tetină moale.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face mult un bebeluș?', variante: [{ emoji: '🚲', nume: 'merge cu bicicleta' }, { emoji: '📖', nume: 'citește' }, { emoji: '😴', nume: 'doarme' }], corect: 2, indiciu: 'Stă cu ochii închiși, în pătuc.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum spune bebelușul că îi e foame?', variante: [{ emoji: '😭', nume: 'plânge' }, { emoji: '🗣️', nume: 'vorbește' }, { emoji: '✍️', nume: 'scrie' }], corect: 0, indiciu: 'Încă nu știe să vorbească.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Toți oamenii au fost cândva bebeluși.', corect: true, indiciu: 'Și educatoarea a fost bebeluș.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce învață întâi un bebeluș?', variante: [{ emoji: '🚲', nume: 'să meargă pe bicicletă' }, { emoji: '🏃', nume: 'să alerge' }, { emoji: '👣', nume: 'să facă primii pași' }], corect: 2, indiciu: 'Întâi pășim, abia apoi alergăm.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câți bebeluși vedeți?', arata: '👶👶👶', raspuns: 3 },
      { fel: 'misca', emoji: '👶', text: 'Mergeți ca un bebeluș care învață: pași mici, încet, pe loc!' },
    ],
    // marți: acum pot singur (a reuși)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce mâncăm supa?', variante: [{ emoji: '🧦', nume: 'cu șoseta' }, { emoji: '🥄', nume: 'cu lingura' }], corect: 1, indiciu: 'E rotundă și are coadă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce puteți face singuri?', variante: [{ emoji: '🧼', nume: 'ne spălăm pe mâini' }, { emoji: '✈️', nume: 'zburăm cu avionul' }], corect: 0, indiciu: 'O faceți înainte de masă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce poate face singur un copil de grădiniță?', variante: [{ emoji: '🚗', nume: 'conduce autobuzul' }, { emoji: '🍳', nume: 'gătește la aragaz' }, { emoji: '🧸', nume: 'pune jucăriile la loc' }], corect: 2, indiciu: 'O faceți după joacă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce beți apă acum?', variante: [{ emoji: '🍼', nume: 'din biberon' }, { emoji: '🥛', nume: 'din pahar' }, { emoji: '👟', nume: 'din pantof' }], corect: 1, indiciu: 'Biberonul e pentru bebeluși.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Bebelușul merge singur la grădiniță, pe bicicletă.', corect: false, indiciu: 'Bebelușul nici nu merge încă.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce puteți face acum lucruri noi?', variante: [{ emoji: '🌧️', nume: 'a plouat' }, { emoji: '🎂', nume: 'am mâncat tort' }, { emoji: '📏', nume: 'am crescut și am exersat' }], corect: 2, indiciu: 'Ați fost bebeluși, iar acum sunteți mari.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte linguri vedeți?', arata: '🥄🥄🥄🥄🥄', raspuns: 5 },
      { fel: 'misca', emoji: '🏃', text: 'Arătați ce puteți acum: săriți pe loc, bateți din palme, rotiți brațele!' },
    ],
    // miercuri: cât am crescut (înălțime)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine e mai înalt?', variante: [{ emoji: '🦒', nume: 'girafa' }, { emoji: '🐭', nume: 'șoricelul' }], corect: 0, indiciu: 'Are gâtul foarte lung.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce măsurăm cât am crescut?', variante: [{ emoji: '🍌', nume: 'cu banana' }, { emoji: '📏', nume: 'cu rigla' }], corect: 1, indiciu: 'Are liniuțe și cifre.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face corpul cât dormim?', variante: [{ emoji: '🎨', nume: 'se colorează' }, { emoji: '🎵', nume: 'cântă' }, { emoji: '📏', nume: 'crește puțin' }], corect: 2, indiciu: 'Somnul ne ajută să creștem.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce hrană ne ajută să creștem?', variante: [{ emoji: '🥛', nume: 'laptele' }, { emoji: '🍭', nume: 'acadeaua' }, { emoji: '🍩', nume: 'gogoașa' }], corect: 0, indiciu: 'E alb și face oasele tari.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Mișcarea ne face puternici.', corect: true, indiciu: 'Când ne mișcăm, corpul prinde putere.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „l”?', variante: [{ emoji: '🦒', nume: 'girafa' }, { emoji: '🍞', nume: 'pâinea' }, { emoji: '🥛', nume: 'laptele' }, { emoji: '🛏️', nume: 'patul' }], corect: 2, indiciu: 'Ascultați: lll-aptele.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți copii stau la măsurat?', arata: '🧒🧒🧒🧒🧒🧒🧒🧒', raspuns: 8 },
      { fel: 'misca', emoji: '🦒', text: 'Întindeți-vă cât mai sus, ca o girafă! Acum faceți-vă mici, ca un șoricel!' },
    ],
    // joi: învăț mereu (a exersa)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Pe ce învățăm să mergem când creștem?', variante: [{ emoji: '☁️', nume: 'pe un nor' }, { emoji: '🚲', nume: 'pe bicicletă' }], corect: 1, indiciu: 'Are două roți și pedale.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce învățăm să desenăm?', variante: [{ emoji: '🖍️', nume: 'cu creionul colorat' }, { emoji: '🍝', nume: 'cu spaghete' }], corect: 0, indiciu: 'Lasă urme colorate pe foaie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum învățăm un lucru nou?', variante: [{ emoji: '😴', nume: 'dormim toată ziua' }, { emoji: '🙈', nume: 'ne ascundem' }, { emoji: '💪', nume: 'încercăm de multe ori' }], corect: 2, indiciu: 'Încercăm, și iar încercăm.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine vă ajută să învățați la grădiniță?', variante: [{ emoji: '🐢', nume: 'broasca țestoasă' }, { emoji: '👩‍🏫', nume: 'educatoarea' }, { emoji: '🎈', nume: 'balonul' }], corect: 1, indiciu: 'E cu voi în fiecare zi, la grupă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Bicicleta învață singură să meargă.', corect: false, indiciu: 'Copiii învață să meargă pe bicicletă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce învățăm primul?', variante: [{ emoji: '✍️', nume: 'să scriem' }, { emoji: '🗣️', nume: 'să vorbim' }, { emoji: '📖', nume: 'să citim' }], corect: 1, indiciu: 'Bebelușul spune primul cuvânt.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte steluțe vedeți?', arata: '⭐⭐⭐⭐⭐⭐', raspuns: 6 },
      { fel: 'misca', emoji: '💪', text: 'Stați într-un picior! V-ați clătinat? Nu-i nimic, mai încercați o dată!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce face mult un bebeluș?', variante: [{ emoji: '😴', nume: 'doarme' }, { emoji: '🚗', nume: 'conduce mașina' }], corect: 0, indiciu: 'Stă liniștit, cu ochii închiși.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce măsurăm înălțimea?', variante: [{ emoji: '🥄', nume: 'cu lingura' }, { emoji: '📏', nume: 'cu rigla' }], corect: 1, indiciu: 'Are liniuțe și cifre.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne face puternici?', variante: [{ emoji: '📺', nume: 'statul la televizor' }, { emoji: '🏃', nume: 'mișcarea' }, { emoji: '🍬', nume: 'bomboanele' }], corect: 1, indiciu: 'Alergăm, sărim și ne jucăm.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine are nevoie de cel mai mult ajutor?', variante: [{ emoji: '🧒', nume: 'copilul de grădiniță' }, { emoji: '👦', nume: 'copilul de școală' }, { emoji: '👶', nume: 'bebelușul' }], corect: 2, indiciu: 'Încă nu merge și nu vorbește.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Bebelușii citesc singuri povești.', corect: false, indiciu: 'Bebelușii doar ascultă povești.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce urmează după copilul de grădiniță?', variante: [{ emoji: '👶', nume: 'bebelușul' }, { emoji: '🎒', nume: 'școlarul' }, { emoji: '🍼', nume: 'biberonul' }, { emoji: '🧸', nume: 'ursulețul' }], corect: 1, indiciu: 'Când creșteți, mergeți la școală.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte plante au crescut?', arata: '🌱🌱🌱🌱🌱🌱🌱🌱🌱🌱', raspuns: 10 },
      { fel: 'misca', emoji: '🌟', text: 'Mergeți ca un bebeluș, cu pași mici. Acum săriți ca un copil mare!' },
    ],
  ],
};
