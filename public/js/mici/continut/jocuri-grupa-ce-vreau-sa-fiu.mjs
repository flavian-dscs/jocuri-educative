// 🎲 Jocul grupei: tema anuală „Ce și cum vreau să fiu?”. 8 întrebări pe zi, pe aceleași subiecte ca „Ideea zilei”.
// Le citește educatoarea; copiii răspund atingând imaginile, cu degetul mare sau cu o mișcare. Texte originale.
export const JOCURI = {
  // ───────────── Meserii (ideea-zilei-2.mjs) ─────────────
  'meserii': [
    // luni: medicul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este stetoscopul?', variante: [{ emoji: '🩺', nume: 'stetoscopul' }, { emoji: '🥄', nume: 'lingura' }], corect: 0, indiciu: 'Are căști pentru urechi.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde mergem când ne doare gâtul?', variante: [{ emoji: '🏊', nume: 'la piscină' }, { emoji: '🏥', nume: 'la medic' }], corect: 1, indiciu: 'Medicul se uită în gât.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde se uită medicul cu lanterna mică?', variante: [{ emoji: '👂', nume: 'în ureche' }, { emoji: '👟', nume: 'în pantof' }, { emoji: '🎒', nume: 'în ghiozdan' }], corect: 0, indiciu: 'Cu ea auzim.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum e stetoscopul când te atinge?', variante: [{ emoji: '🔥', nume: 'fierbinte' }, { emoji: '🧊', nume: 'puțin rece' }, { emoji: '🌵', nume: 'înțepător' }], corect: 1, indiciu: 'Nu doare, e doar puțin rece.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Mergem la medic și când suntem sănătoși.', corect: true, indiciu: 'Mergem la control, să vedem că e totul bine.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește la medic?', variante: [{ emoji: '🩺', nume: 'stetoscopul' }, { emoji: '🌡️', nume: 'termometrul' }, { emoji: '🩹', nume: 'plasturele' }, { emoji: '⚽', nume: 'mingea' }], corect: 3, indiciu: 'Cu ea ne jucăm, nu ne vindecăm.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte inimi vedeți?', arata: '💗💗💗💗💗', raspuns: 5 },
      { fel: 'misca', emoji: '💗', text: 'Săriți de 5 ori pe loc. Apoi puneți mâna pe inimă: bum, bum!' },
    ],
    // marți: pompierii
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este mașina pompierilor?', variante: [{ emoji: '🚒', nume: 'mașina de pompieri' }, { emoji: '🚜', nume: 'tractorul' }], corect: 0, indiciu: 'E roșie și are sirenă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce sting pompierii focul?', variante: [{ emoji: '🧃', nume: 'cu suc' }, { emoji: '💧', nume: 'cu apă' }], corect: 1, indiciu: 'Curge prin furtunul lung.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce poartă pompierul pe cap?', variante: [{ emoji: '🧢', nume: 'o șapcă' }, { emoji: '⛑️', nume: 'o cască' }, { emoji: '🎀', nume: 'o fundă' }], corect: 1, indiciu: 'E tare și îl apără.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face sirena pompierilor?', variante: [{ emoji: '🎂', nume: 'face prăjituri' }, { emoji: '😴', nume: 'doarme' }, { emoji: '🔊', nume: 'sună tare' }], corect: 2, indiciu: 'Toți o aud și fac loc mașinii.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pompierii sting focul cu înghețată!', corect: false, indiciu: 'Pompierii sting focul cu apă, din furtun.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce poartă pompierii haine speciale?', variante: [{ emoji: '🎉', nume: 'ca să meargă la petrecere' }, { emoji: '🛡️', nume: 'ca să îi apere' }, { emoji: '🌧️', nume: 'ca să nu plouă' }], corect: 1, indiciu: 'Hainele lor îi feresc de foc.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte mașini de pompieri vedeți?', arata: '🚒🚒🚒', raspuns: 3 },
      { fel: 'misca', emoji: '🚒', text: 'Țineți un furtun nevăzut și stingeți focul: pșșș! Apoi faceți ca sirena: nino, nino!' },
    ],
    // miercuri: de la grâu la pâine
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este pâinea?', variante: [{ emoji: '🧀', nume: 'brânza' }, { emoji: '🍞', nume: 'pâinea' }], corect: 1, indiciu: 'O tăiem felii și o punem pe masă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde crește grâul?', variante: [{ emoji: '🌾', nume: 'pe câmp' }, { emoji: '🛁', nume: 'în cadă' }], corect: 0, indiciu: 'Crește afară, în spice aurii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine face pâinea?', variante: [{ emoji: '🚒', nume: 'pompierul' }, { emoji: '🩺', nume: 'medicul' }, { emoji: '🥖', nume: 'brutarul' }], corect: 2, indiciu: 'Lucrează lângă un cuptor mare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face aluatul înainte să intre în cuptor?', variante: [{ emoji: '🧊', nume: 'îngheață' }, { emoji: '🎈', nume: 'crește' }, { emoji: '🎵', nume: 'cântă' }], corect: 1, indiciu: 'Se umflă încet, ca un balon.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pâinea crește în copaci!', corect: false, indiciu: 'Pâinea o face brutarul, din făină.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce vine întâi?', variante: [{ emoji: '🍞', nume: 'pâinea coaptă' }, { emoji: '🌾', nume: 'grâul de pe câmp' }, { emoji: '🥣', nume: 'aluatul' }], corect: 1, indiciu: 'Totul pornește de pe câmp.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte spice de grâu vedeți?', arata: '🌾🌾🌾🌾🌾🌾🌾', raspuns: 7 },
      { fel: 'misca', emoji: '🍞', text: 'Frământați un aluat nevăzut: apăsați, apăsați! Acum creșteți încet, ca aluatul, până pe vârfuri.' },
    ],
    // joi: cine are grijă de noi la grădiniță
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde mâncăm la grădiniță?', variante: [{ emoji: '🍽️', nume: 'la masă' }, { emoji: '🛏️', nume: 'în pat' }], corect: 0, indiciu: 'Stăm frumos pe scaun, la masă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce folosim ca să facem curat?', variante: [{ emoji: '🎈', nume: 'balonul' }, { emoji: '🧹', nume: 'mătura' }], corect: 1, indiciu: 'Cu ea strângem firimiturile de jos.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem după ce ne jucăm?', variante: [{ emoji: '🧸', nume: 'strângem jucăriile' }, { emoji: '🌧️', nume: 'facem ploaie' }, { emoji: '🚀', nume: 'zburăm în spațiu' }], corect: 0, indiciu: 'Punem fiecare jucărie la locul ei.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face o echipă?', variante: [{ emoji: '😤', nume: 'se ceartă' }, { emoji: '🙈', nume: 'se ascunde' }, { emoji: '🙌', nume: 'lucrează împreună' }], corect: 2, indiciu: 'Toți se ajută, ca să fie bine.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Copiii din grupă sunt o echipă.', corect: true, indiciu: 'Ne jucăm și ne ajutăm împreună.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește în bucătărie?', variante: [{ emoji: '🍲', nume: 'oala' }, { emoji: '🥄', nume: 'lingura' }, { emoji: '🚲', nume: 'bicicleta' }, { emoji: '🍽️', nume: 'farfuria' }], corect: 2, indiciu: 'Cu ea ne plimbăm, afară.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte linguri vedeți?', arata: '🥄🥄🥄🥄', raspuns: 4 },
      { fel: 'misca', emoji: '🙌', text: 'Bateți din palme toți odată, de 5 ori. Apoi ridicați mâinile: suntem o echipă!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine ne ajută când suntem bolnavi?', variante: [{ emoji: '🚒', nume: 'pompierul' }, { emoji: '🩺', nume: 'medicul' }], corect: 1, indiciu: 'Are un stetoscop.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce se face din făină?', variante: [{ emoji: '🍞', nume: 'pâinea' }, { emoji: '🥛', nume: 'laptele' }], corect: 0, indiciu: 'Se coace în cuptor.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine are un furtun lung?', variante: [{ emoji: '🍞', nume: 'brutarul' }, { emoji: '🩺', nume: 'medicul' }, { emoji: '🚒', nume: 'pompierul' }], corect: 2, indiciu: 'Cu el aruncă apă pe foc.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce lucru folosește medicul?', variante: [{ emoji: '🌡️', nume: 'termometrul' }, { emoji: '🥖', nume: 'bagheta' }, { emoji: '🧹', nume: 'mătura' }], corect: 0, indiciu: 'Ne arată dacă avem febră.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Brutarul ascultă inima cu o franzelă!', corect: false, indiciu: 'Medicul ascultă inima, cu stetoscopul.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce începe cu același sunet ca „medic”?', variante: [{ emoji: '🐟', nume: 'peștele' }, { emoji: '🍎', nume: 'mărul' }, { emoji: '🦆', nume: 'rața' }], corect: 1, indiciu: 'Ascultați: mmm-edic, mmm-ăr.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte pâini a copt brutarul?', arata: '🍞🍞🍞🍞🍞🍞🍞🍞', raspuns: 8 },
      { fel: 'misca', emoji: '🌟', text: 'Când spun o meserie, arătați ce face: medicul, pompierul, brutarul!' },
    ],
  ],

  // ───────────── Micii exploratori (ideea-zilei-7.mjs) ─────────────
  'exploratori': [
    // luni: întrebăm și ghicim
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care față se gândește?', variante: [{ emoji: '😴', nume: 'fața care doarme' }, { emoji: '🤔', nume: 'fața care se gândește' }], corect: 1, indiciu: 'Ține degetul la bărbie.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce face gheața în palma caldă?', variante: [{ emoji: '💧', nume: 'se face apă' }, { emoji: '🎈', nume: 'se umflă' }], corect: 0, indiciu: 'Palma e caldă și gheața se topește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face exploratorul după ce încearcă?', variante: [{ emoji: '🙉', nume: 'nu ascultă' }, { emoji: '👀', nume: 'privește atent' }, { emoji: '😴', nume: 'adoarme' }], corect: 1, indiciu: 'Se uită bine, să vadă ce s-a întâmplat.' },
      { fel: 'alege', nivel: 2, intrebare: 'Nu ai ghicit bine. Ce faci?', variante: [{ emoji: '😢', nume: 'plâng și plec' }, { emoji: '😠', nume: 'mă supăr' }, { emoji: '🙂', nume: 'aflu ceva nou' }], corect: 2, indiciu: 'E în regulă! Așa afli ceva nou.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Un explorator vrea să afle lucruri noi.', corect: true, indiciu: 'Întreabă: „Ce se întâmplă dacă…?”' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce face exploratorul la început?', variante: [{ emoji: '🔍', nume: 'încearcă și privește' }, { emoji: '❓', nume: 'pune o întrebare' }, { emoji: '💡', nume: 'află ceva nou' }], corect: 1, indiciu: 'Totul începe cu „Ce se întâmplă dacă…?”' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte cuburi de gheață vedeți?', arata: '🧊🧊', raspuns: 2 },
      { fel: 'misca', emoji: '🧊', text: 'Fiți cuburi de gheață: țepeni! Acum vă topiți încet, încet, până jos.' },
    ],
    // marți: lupa
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este lupa?', variante: [{ emoji: '🔑', nume: 'cheia' }, { emoji: '🔍', nume: 'lupa' }], corect: 1, indiciu: 'Are o sticlă rotundă și un mâner.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cum pare un lucru mic prin lupă?', variante: [{ emoji: '🔎', nume: 'mai mare' }, { emoji: '🤏', nume: 'și mai mic' }], corect: 0, indiciu: 'Lupa face lucrurile să pară mai mari.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce nu facem niciodată cu lupa?', variante: [{ emoji: '🍂', nume: 'privim o frunză' }, { emoji: '☀️', nume: 'ne uităm la soare' }, { emoji: '🐞', nume: 'privim o buburuză' }], corect: 1, indiciu: 'Soarele e prea puternic pentru ochi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum e sticla lupei?', variante: [{ emoji: '⬛', nume: 'pătrată' }, { emoji: '🔺', nume: 'în trei colțuri' }, { emoji: '⭕', nume: 'rotundă' }], corect: 2, indiciu: 'E ca o roată mică.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Lupa face din furnică un elefant!', corect: false, indiciu: 'Furnica doar pare mai mare prin lupă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care e cel mai mic, de privit cu lupa?', variante: [{ emoji: '🐘', nume: 'elefantul' }, { emoji: '🐜', nume: 'furnica' }, { emoji: '🐶', nume: 'cățelul' }], corect: 1, indiciu: 'E atât de mic, că abia îl vezi.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte buburuze vedeți?', arata: '🐞🐞🐞🐞🐞🐞', raspuns: 6 },
      { fel: 'misca', emoji: '🔍', text: 'Faceți o lupă din degete și priviți-vă palma. Apoi zâmbiți prin ea!' },
    ],
    // miercuri: magnetul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este magnetul?', variante: [{ emoji: '🧲', nume: 'magnetul' }, { emoji: '🧽', nume: 'buretele' }], corect: 0, indiciu: 'Are două capete, ca o potcoavă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Prinde magnetul o frunză?', variante: [{ emoji: '✅', nume: 'da' }, { emoji: '❌', nume: 'nu' }], corect: 1, indiciu: 'Magnetul trage doar fierul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Care lucru e din fier?', variante: [{ emoji: '🔩', nume: 'șurubul' }, { emoji: '🍌', nume: 'banana' }, { emoji: '🧸', nume: 'ursulețul' }], corect: 0, indiciu: 'E mic, tare și se înșurubează.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu cine ne jucăm cu magnetul?', variante: [{ emoji: '🐱', nume: 'cu pisica' }, { emoji: '🧑', nume: 'cu un adult lângă noi' }, { emoji: '🙈', nume: 'singuri, pe ascuns' }], corect: 1, indiciu: 'Un om mare stă lângă noi.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Magnetul trage fierul chiar și prin hârtie.', corect: true, indiciu: 'Încercați cu o foaie și o agrafă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se lipește de magnet?', variante: [{ emoji: '📎', nume: 'agrafa' }, { emoji: '🔩', nume: 'șurubul' }, { emoji: '🍎', nume: 'mărul' }, { emoji: '🥫', nume: 'cutia de fier' }], corect: 2, indiciu: 'Se mănâncă și nu e din fier.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte agrafe a prins magnetul?', arata: '📎📎📎📎📎📎📎📎📎', raspuns: 9 },
      { fel: 'misca', emoji: '🧲', text: 'Fiți magneți: lipiți-vă palmele și trageți! Nu se desprind!' },
    ],
    // joi: plutește sau se scufundă
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este bărcuța?', variante: [{ emoji: '🔨', nume: 'ciocanul' }, { emoji: '⛵', nume: 'bărcuța' }], corect: 1, indiciu: 'Are o pânză și merge pe apă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Pe ce plutește bărcuța?', variante: [{ emoji: '💧', nume: 'pe apă' }, { emoji: '🏜️', nume: 'pe nisip' }], corect: 0, indiciu: 'Bărcuța stă în lac sau în cadă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face o cheie în apă?', variante: [{ emoji: '🦋', nume: 'zboară' }, { emoji: '⬇️', nume: 'se duce la fund' }, { emoji: '🎈', nume: 'se umflă' }], corect: 1, indiciu: 'E din metal și e grea.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face o barcă de hârtie pe apă?', variante: [{ emoji: '🎵', nume: 'cântă' }, { emoji: '🔽', nume: 'se scufundă' }, { emoji: '⛵', nume: 'plutește' }], corect: 2, indiciu: 'E ușoară, iar apa o ține sus.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'O cărămidă plutește ca o rățușcă!', corect: false, indiciu: 'Cărămida e grea și se duce la fund.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce plutește mărul?', variante: [{ emoji: '🧲', nume: 'are un magnet' }, { emoji: '💪', nume: 'apa îl ține sus' }, { emoji: '🦶', nume: 'are picioare' }], corect: 1, indiciu: 'Apa împinge în sus tot ce pui în ea.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte bărcuțe plutesc?', arata: '⛵⛵⛵', raspuns: 3 },
      { fel: 'misca', emoji: '⛵', text: 'Plutiți ca o bărcuță: legănați-vă încet, stânga, dreapta! Acum scufundați-vă: ghemuiți-vă jos!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce privim o furnică de aproape?', variante: [{ emoji: '🔍', nume: 'cu lupa' }, { emoji: '🧤', nume: 'cu mănușa' }], corect: 0, indiciu: 'Face lucrurile mici să pară mari.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce face cărămida în apă?', variante: [{ emoji: '⛵', nume: 'plutește' }, { emoji: '⬇️', nume: 'se scufundă' }], corect: 1, indiciu: 'E grea și se duce la fund.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce trage magnetul la el?', variante: [{ emoji: '📄', nume: 'hârtia' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '📎', nume: 'agrafa' }], corect: 2, indiciu: 'E mică și din fier.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum începe exploratorul?', variante: [{ emoji: '😴', nume: 'cu un somn' }, { emoji: '❓', nume: 'cu o întrebare' }, { emoji: '🍰', nume: 'cu o prăjitură' }], corect: 1, indiciu: 'Întreabă: „Ce se întâmplă dacă…?”' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Magnetul prinde ursulețul de pluș!', corect: false, indiciu: 'Ursulețul nu e din fier.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește la explorator?', variante: [{ emoji: '🔍', nume: 'lupa' }, { emoji: '📒', nume: 'caietul' }, { emoji: '🧲', nume: 'magnetul' }, { emoji: '🛏️', nume: 'patul' }], corect: 3, indiciu: 'În el dormim, nu explorăm.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte lupe vedeți?', arata: '🔍🔍🔍🔍🔍', raspuns: 5 },
      { fel: 'misca', emoji: '🌟', text: 'Fiți exploratori: pășiți încet pe loc, pe vârfuri, și priviți în jur!' },
    ],
  ],

  // ───────────── Oameni care muncesc (ideea-zilei-8.mjs) ─────────────
  'oameni-munca': [
    // luni: fermierii
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este tractorul?', variante: [{ emoji: '🚲', nume: 'bicicleta' }, { emoji: '🚜', nume: 'tractorul' }], corect: 1, indiciu: 'E mare și lucrează pe câmp.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce udă fermierul plantele?', variante: [{ emoji: '💧', nume: 'cu apă' }, { emoji: '🥛', nume: 'cu lapte' }], corect: 0, indiciu: 'Plantele beau apă, ca noi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce trage plugul pe câmp?', variante: [{ emoji: '🛴', nume: 'trotineta' }, { emoji: '🚜', nume: 'tractorul' }, { emoji: '🚂', nume: 'trenul' }], corect: 1, indiciu: 'Are roți mari și merge pe câmp.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce crește în pământ, în grădină?', variante: [{ emoji: '🥔', nume: 'cartoful' }, { emoji: '🍬', nume: 'bomboana' }, { emoji: '🧁', nume: 'brioșa' }], corect: 0, indiciu: 'E o legumă și o scoatem din pământ.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Fermierii seamănă bomboane și culeg ciocolată!', corect: false, indiciu: 'Fermierii seamănă semințe și culeg legume.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce face fermierul la urmă, toamna?', variante: [{ emoji: '🌱', nume: 'seamănă' }, { emoji: '🚜', nume: 'ară pământul' }, { emoji: '🧺', nume: 'culege legumele' }, { emoji: '💧', nume: 'udă plantele' }], corect: 2, indiciu: 'Toamna, legumele s-au copt.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți cartofi a cules fermierul?', arata: '🥔🥔🥔🥔', raspuns: 4 },
      { fel: 'misca', emoji: '🌱', text: 'Fiți o sămânță mică, ghemuită. Acum creșteți încet, până sus!' },
    ],
    // marți: poștașii
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este plicul?', variante: [{ emoji: '🍕', nume: 'felia de pizza' }, { emoji: '✉️', nume: 'plicul' }], corect: 1, indiciu: 'În el punem scrisoarea.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde punem scrisoarea?', variante: [{ emoji: '📮', nume: 'în cutia poștală' }, { emoji: '🗑️', nume: 'la gunoi' }], corect: 0, indiciu: 'E o cutie cu o gură îngustă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce este un colet?', variante: [{ emoji: '🍦', nume: 'o înghețată' }, { emoji: '📦', nume: 'un pachet mare' }, { emoji: '🐱', nume: 'o pisică' }], corect: 1, indiciu: 'E o cutie pe care o aduce poștașul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce duce poștașul scrisorile?', variante: [{ emoji: '🚀', nume: 'cu racheta' }, { emoji: '🎠', nume: 'cu căluțul de lemn' }, { emoji: '🚲', nume: 'cu bicicleta' }], corect: 2, indiciu: 'Are două roți și pedale.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pe plic scriem strada și numărul casei.', corect: true, indiciu: 'Așa știe poștașul unde duce scrisoarea.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem întâi cu scrisoarea?', variante: [{ emoji: '🏠', nume: 'poștașul o aduce' }, { emoji: '✍️', nume: 'scriem adresa pe plic' }, { emoji: '📮', nume: 'o punem în cutie' }], corect: 1, indiciu: 'Înainte de toate, plicul are nevoie de adresă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte scrisori are poștașul?', arata: '📨📨📨📨📨📨📨', raspuns: 7 },
      { fel: 'misca', emoji: '📮', text: 'Duceți scrisori, mergând pe loc: pas, pas, pas! Apoi bateți în ușă: cioc, cioc!' },
    ],
    // miercuri: constructorii
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este cărămida?', variante: [{ emoji: '🧱', nume: 'cărămida' }, { emoji: '🧀', nume: 'brânza' }], corect: 0, indiciu: 'E tare și din ea facem pereți.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce construiesc constructorii?', variante: [{ emoji: '🍰', nume: 'o prăjitură' }, { emoji: '🏠', nume: 'o casă' }], corect: 1, indiciu: 'Are pereți, uși și acoperiș.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce desenează cineva înainte de a face casa?', variante: [{ emoji: '🎈', nume: 'un balon' }, { emoji: '📐', nume: 'planul casei' }, { emoji: '🐶', nume: 'un cățel' }], corect: 1, indiciu: 'Arată cum va fi casa.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce lucrează constructorul?', variante: [{ emoji: '🧸', nume: 'cu ursulețul' }, { emoji: '🎈', nume: 'cu balonul' }, { emoji: '🔨', nume: 'cu ciocanul' }], corect: 2, indiciu: 'Face „bang, bang” pe un cui.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Constructorii fac casa din înghețată!', corect: false, indiciu: 'Casa se face din cărămizi tari.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care clădire e cea mai mare?', variante: [{ emoji: '🏠', nume: 'căsuța' }, { emoji: '🏢', nume: 'blocul' }, { emoji: '⛺', nume: 'cortul' }], corect: 1, indiciu: 'Are multe etaje și multe ferestre.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte cărămizi vedeți?', arata: '🧱🧱🧱', raspuns: 3 },
      { fel: 'misca', emoji: '👷', text: 'Puneți pumn peste pumn, tot mai sus, ca un turn! Apoi puneți o cască nevăzută.' },
    ],
    // joi: bucătarii
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde fierbe supa?', variante: [{ emoji: '👟', nume: 'în pantof' }, { emoji: '🍲', nume: 'în oală' }], corect: 1, indiciu: 'E mare și stă pe aragaz.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce mâncăm supa?', variante: [{ emoji: '🥄', nume: 'cu lingura' }, { emoji: '🖍️', nume: 'cu creionul' }], corect: 0, indiciu: 'O ținem în mână, la masă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce citește bucătarul ca să gătească?', variante: [{ emoji: '📖', nume: 'rețeta' }, { emoji: '🗺️', nume: 'harta' }, { emoji: '📰', nume: 'ziarul' }], corect: 0, indiciu: 'Scrie ce punem și în ce ordine.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine folosește aragazul fierbinte?', variante: [{ emoji: '🧒', nume: 'copiii singuri' }, { emoji: '🧑', nume: 'doar adulții' }, { emoji: '🐱', nume: 'pisica' }], corect: 1, indiciu: 'Aragazul e fierbinte și poate arde.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Bucătarii spală legumele înainte să le taie.', corect: true, indiciu: 'Legumele curate sunt bune de mâncat.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se pune în supă?', variante: [{ emoji: '🥔', nume: 'cartoful' }, { emoji: '🍅', nume: 'roșia' }, { emoji: '🧦', nume: 'șoseta' }, { emoji: '🌽', nume: 'porumbul' }], corect: 2, indiciu: 'O purtăm în picioare.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte roșii are bucătarul?', arata: '🍅🍅🍅🍅🍅', raspuns: 5 },
      { fel: 'misca', emoji: '🍲', text: 'Amestecați în oala mare: rotiți brațul încet, de 5 ori! Apoi spălați-vă pe mâini, de-a joaca.' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine conduce tractorul pe câmp?', variante: [{ emoji: '🚜', nume: 'fermierul' }, { emoji: '📮', nume: 'poștașul' }], corect: 0, indiciu: 'El seamănă și culege legumele.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce construim pereții?', variante: [{ emoji: '🧻', nume: 'cu hârtie' }, { emoji: '🧱', nume: 'cu cărămizi' }], corect: 1, indiciu: 'Sunt tari și se pun una peste alta.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine gătește după o rețetă?', variante: [{ emoji: '👷', nume: 'constructorul' }, { emoji: '📮', nume: 'poștașul' }, { emoji: '🍳', nume: 'bucătarul' }], corect: 2, indiciu: 'Lucrează în bucătărie, cu oale.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine pune semințe în pământ?', variante: [{ emoji: '🌱', nume: 'fermierul' }, { emoji: '🍳', nume: 'bucătarul' }, { emoji: '👷', nume: 'constructorul' }], corect: 0, indiciu: 'Lucrează pe câmp, cu tractorul.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Poștașul aduce scrisorile călare pe un elefant!', corect: false, indiciu: 'Vine pe jos, cu bicicleta sau cu mașina.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește la constructor?', variante: [{ emoji: '🧱', nume: 'cărămida' }, { emoji: '🔨', nume: 'ciocanul' }, { emoji: '👷', nume: 'casca' }, { emoji: '🍦', nume: 'înghețata' }], corect: 3, indiciu: 'Se mănâncă, nu se construiește cu ea.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte case au construit constructorii?', arata: '🏠🏠🏠🏠🏠🏠🏠🏠🏠🏠', raspuns: 10 },
      { fel: 'misca', emoji: '🌟', text: 'Arătați fără cuvinte: fermierul seamănă, poștașul merge, bucătarul amestecă!' },
    ],
  ],

  // ───────────── Sportul și sănătatea (ideea-zilei-9.mjs) ─────────────
  'sportul': [
    // luni: inima, când alergăm
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine aleargă?', variante: [{ emoji: '🛌', nume: 'cel care doarme' }, { emoji: '🏃', nume: 'cel care aleargă' }], corect: 1, indiciu: 'Mișcă repede picioarele.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde puneți mâna, ca să simțiți inima?', variante: [{ emoji: '👕', nume: 'pe piept' }, { emoji: '🦶', nume: 'pe talpă' }], corect: 0, indiciu: 'Inima bate în piept: bum, bum.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce lucrează mult când alergi?', variante: [{ emoji: '👂', nume: 'urechile' }, { emoji: '🦵', nume: 'mușchii picioarelor' }, { emoji: '👃', nume: 'nasul' }], corect: 1, indiciu: 'Sunt în picioare și ne duc înainte.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce îi face pe mușchi mai puternici?', variante: [{ emoji: '📺', nume: 'televizorul' }, { emoji: '🍭', nume: 'acadelele' }, { emoji: '🤸', nume: 'mișcarea' }], corect: 2, indiciu: 'Ne mișcăm puțin în fiecare zi.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Inima bate toată ziua, și când dormim.', corect: true, indiciu: 'Inima lucrează mereu, zi și noapte.' },
      { fel: 'alege', nivel: 3, intrebare: 'Cine aleargă cel mai repede?', variante: [{ emoji: '🐢', nume: 'țestoasa' }, { emoji: '🐆', nume: 'leopardul' }, { emoji: '🐌', nume: 'melcul' }], corect: 1, indiciu: 'Are pete și picioare lungi.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți alergători vedeți?', arata: '🏃🏃🏃🏃🏃🏃', raspuns: 6 },
      { fel: 'misca', emoji: '🏃', text: 'Alergați pe loc, cât număr eu până la 10! Apoi puneți mâna pe piept: bum, bum!' },
    ],
    // marți: mingea în echipă
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este mingea?', variante: [{ emoji: '🍩', nume: 'gogoașa' }, { emoji: '⚽', nume: 'mingea' }], corect: 1, indiciu: 'E rotundă și o lovim cu piciorul.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce faci înainte să arunci mingea?', variante: [{ emoji: '🗣️', nume: 'spun numele prietenului' }, { emoji: '🙈', nume: 'închid ochii' }], corect: 0, indiciu: 'Te uiți la prieten și îl chemi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce este o echipă?', variante: [{ emoji: '🧒', nume: 'un singur copil' }, { emoji: '🐦', nume: 'o păsărică' }, { emoji: '👥', nume: 'copii care joacă împreună' }], corect: 2, indiciu: 'Sunt mai mulți și se joacă împreună.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce faci cât aștepți să-ți vină rândul?', variante: [{ emoji: '😤', nume: 'iau mingea cu forța' }, { emoji: '🙂', nume: 'aștept liniștit' }, { emoji: '🏃', nume: 'fug cu mingea' }], corect: 1, indiciu: 'Rândul tău vine curând.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'În echipă, un singur copil ține mingea toată ziua.', corect: false, indiciu: 'Mingea trece pe la toți copiii.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care nu este o minge?', variante: [{ emoji: '⚽', nume: 'mingea de fotbal' }, { emoji: '🏀', nume: 'mingea de baschet' }, { emoji: '🏐', nume: 'mingea de volei' }, { emoji: '🍉', nume: 'pepenele' }], corect: 3, indiciu: 'Se mănâncă și e roșu înăuntru.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte mingi vedeți?', arata: '⚽⚽', raspuns: 2 },
      { fel: 'misca', emoji: '⚽', text: 'Țineți o minge nevăzută. Spuneți numele unui coleg și pasați-i-o ușor!' },
    ],
    // miercuri: înotul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde înotăm, cu un adult lângă noi?', variante: [{ emoji: '🏊', nume: 'în bazin' }, { emoji: '🛋️', nume: 'pe canapea' }], corect: 0, indiciu: 'E plin cu apă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cum mergem pe marginea bazinului?', variante: [{ emoji: '🐆', nume: 'în fugă' }, { emoji: '🐢', nume: 'încet' }], corect: 1, indiciu: 'Pe jos e ud și alunecă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne ajută să plutim?', variante: [{ emoji: '🦺', nume: 'vesta cu aer' }, { emoji: '🧱', nume: 'cărămida' }, { emoji: '🎒', nume: 'ghiozdanul' }], corect: 0, indiciu: 'E plină cu aer și ne ține sus.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum ne obișnuim cu apa?', variante: [{ emoji: '🍦', nume: 'mâncăm înghețată' }, { emoji: '😴', nume: 'dormim' }, { emoji: '💦', nume: 'o atingem și ne udăm fața' }], corect: 2, indiciu: 'Încet, cu mâinile, apoi pe față.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Intrăm în apă doar cu un adult lângă noi.', corect: true, indiciu: 'Un adult are grijă de noi în apă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce învățăm întâi la înot?', variante: [{ emoji: '🏁', nume: 'înotăm repede' }, { emoji: '💦', nume: 'ne obișnuim cu apa' }, { emoji: '🍃', nume: 'plutim' }], corect: 1, indiciu: 'Întâi atingem apa și ne udăm fața.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți pești înoată?', arata: '🐟🐟🐟🐟🐟🐟🐟🐟', raspuns: 8 },
      { fel: 'misca', emoji: '🏊', text: 'Înotați cu brațele prin aer, pe loc: unu, doi, unu, doi!' },
    ],
    // joi: câștigăm sau pierdem
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care față e tristă?', variante: [{ emoji: '😀', nume: 'fața veselă' }, { emoji: '😢', nume: 'fața tristă' }], corect: 1, indiciu: 'Are o lacrimă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ai pierdut la joc. Ce spui?', variante: [{ emoji: '💪', nume: '„Încerc din nou!”' }, { emoji: '🙈', nume: '„Mă ascund!”' }], corect: 0, indiciu: 'Poate data viitoare reușești.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce faci când ești puțin trist?', variante: [{ emoji: '🙈', nume: 'mă ascund sub masă' }, { emoji: '🌬️', nume: 'respir adânc' }, { emoji: '😠', nume: 'strig la toți' }], corect: 1, indiciu: 'Tragi aer în piept, încet.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ai câștigat. Ce faci?', variante: [{ emoji: '😂', nume: 'râd de ceilalți' }, { emoji: '🏃', nume: 'fug și plec' }, { emoji: '🤝', nume: 'îi felicit pe toți' }], corect: 2, indiciu: 'Le spui: „Ați jucat frumos!”' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Când pierdem, nu mai încercăm niciodată.', corect: false, indiciu: 'Respirăm adânc și spunem: „Încerc din nou!”' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce îi felicităm pe ceilalți?', variante: [{ emoji: '😊', nume: 'ca să se bucure toți' }, { emoji: '🍬', nume: 'ca să primim bomboane' }, { emoji: '🌧️', nume: 'ca să plouă' }], corect: 0, indiciu: 'Un cuvânt frumos îi face să zâmbească.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte medalii vedeți?', arata: '🏅🏅🏅🏅', raspuns: 4 },
      { fel: 'misca', emoji: '👏', text: 'Bateți din palme pentru toată grupa: bravo, bravo! Ridicați degetul mare: ați jucat frumos!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce purtăm ca să plutim mai ușor?', variante: [{ emoji: '👑', nume: 'coroana' }, { emoji: '🦺', nume: 'vesta cu aer' }], corect: 1, indiciu: 'E plină cu aer.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce jucăm fotbal?', variante: [{ emoji: '⚽', nume: 'cu mingea' }, { emoji: '🍳', nume: 'cu tigaia' }], corect: 0, indiciu: 'E rotundă și sare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când bate inima cel mai repede?', variante: [{ emoji: '😴', nume: 'când dormim' }, { emoji: '🛋️', nume: 'când stăm pe canapea' }, { emoji: '🏃', nume: 'după ce alergăm' }], corect: 2, indiciu: 'Mușchii lucrează mult și inima se grăbește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne face mai puternici?', variante: [{ emoji: '🤸', nume: 'mișcarea' }, { emoji: '🍭', nume: 'acadelele' }, { emoji: '📺', nume: 'televizorul' }], corect: 0, indiciu: 'Sărim, alergăm, ne jucăm afară.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Sportul face inima mai puternică.', corect: true, indiciu: 'Mișcarea de fiecare zi ne face bine.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește la sport?', variante: [{ emoji: '⚽', nume: 'mingea' }, { emoji: '👟', nume: 'pantofii sport' }, { emoji: '🛏️', nume: 'patul' }, { emoji: '🏅', nume: 'medalia' }], corect: 2, indiciu: 'În el dormim și ne odihnim.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte mingi de baschet vedeți?', arata: '🏀🏀🏀🏀🏀🏀🏀🏀🏀', raspuns: 9 },
      { fel: 'misca', emoji: '🌟', text: 'Alergați pe loc, înotați cu brațele, apoi bateți din palme: bravo!' },
    ],
  ],

  // ───────────── Ce vreau să fiu când voi fi mare (ideea-zilei-9.mjs) ─────────────
  'ce-vreau-sa-fiu': [
    // luni: visez la o meserie
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce zboară pilotul?', variante: [{ emoji: '🚂', nume: 'cu trenul' }, { emoji: '✈️', nume: 'cu avionul' }], corect: 1, indiciu: 'Are aripi și zboară pe cer.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine are o meserie?', variante: [{ emoji: '🧑', nume: 'un om mare' }, { emoji: '👶', nume: 'un bebeluș' }], corect: 0, indiciu: 'Meseria e munca unui om mare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Vrei să fii bucătar. Cu ce te joci?', variante: [{ emoji: '🚀', nume: 'cu racheta' }, { emoji: '🍳', nume: 'cu tigaia de jucărie' }, { emoji: '🧲', nume: 'cu magnetul' }], corect: 1, indiciu: 'Bucătarul gătește în ea.' },
      { fel: 'alege', nivel: 2, intrebare: 'Vrei să fii muzician. Cu ce te joci?', variante: [{ emoji: '🧹', nume: 'cu mătura' }, { emoji: '🛏️', nume: 'cu perna' }, { emoji: '🥁', nume: 'cu toba' }], corect: 2, indiciu: 'Face „bum, bum” când bați în ea.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'E în regulă dacă nu știi încă ce vrei să fii.', corect: true, indiciu: 'Ai timp să visezi și să încerci multe.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu este o meserie?', variante: [{ emoji: '🩺', nume: 'medicul' }, { emoji: '🍳', nume: 'bucătarul' }, { emoji: '😴', nume: 'somnul' }, { emoji: '🚒', nume: 'pompierul' }], corect: 2, indiciu: 'Toți dormim, dar nu e o muncă.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte rachete vedeți?', arata: '🚀🚀', raspuns: 2 },
      { fel: 'misca', emoji: '💭', text: 'Toți odată, arătați fără cuvinte meseria la care visați azi!' },
    ],
    // marți: exersăm
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce facem când un lucru e greu?', variante: [{ emoji: '🔁', nume: 'încercăm din nou' }, { emoji: '🗑️', nume: 'aruncăm tot' }], corect: 0, indiciu: 'Încă o dată, și încă o dată!' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce construim un turn?', variante: [{ emoji: '🍝', nume: 'cu spaghete' }, { emoji: '🧱', nume: 'cu cuburi' }], corect: 1, indiciu: 'Le punem unul peste altul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ai greșit un desen. Ce faci?', variante: [{ emoji: '🗑️', nume: 'îl rup' }, { emoji: '🎨', nume: 'încerc din nou' }, { emoji: '😭', nume: 'plâng tare' }], corect: 1, indiciu: 'Greșelile ne ajută să învățăm.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce învață de fiecare dată când încerci?', variante: [{ emoji: '🧠', nume: 'creierul' }, { emoji: '👟', nume: 'pantoful' }, { emoji: '🧦', nume: 'șoseta' }], corect: 0, indiciu: 'E în capul tău și se gândește.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Cine greșește nu mai învață niciodată.', corect: false, indiciu: 'Când greșești, afli ce poți face altfel.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce vine la urmă, după ce exersăm mult?', variante: [{ emoji: '😟', nume: 'nu știm' }, { emoji: '🔁', nume: 'încercăm iar' }, { emoji: '😄', nume: 'reușim' }], corect: 2, indiciu: 'După multe încercări, ne iese!' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte cuburi are turnul?', arata: '🧱🧱🧱🧱🧱', raspuns: 5 },
      { fel: 'misca', emoji: '💪', text: 'Stați într-un picior, cât număr până la 5! Ați pus piciorul jos? Încercați din nou!' },
    ],
    // miercuri: fiecare e bun la ceva
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este microfonul?', variante: [{ emoji: '🥄', nume: 'lingura' }, { emoji: '🎤', nume: 'microfonul' }], corect: 1, indiciu: 'În el cântăm.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce desenăm?', variante: [{ emoji: '🖍️', nume: 'cu creioanele colorate' }, { emoji: '🍞', nume: 'cu pâinea' }], corect: 0, indiciu: 'Au multe culori.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce este un talent?', variante: [{ emoji: '🌧️', nume: 'o ploaie mare' }, { emoji: '🧦', nume: 'o șosetă' }, { emoji: '⭐', nume: 'ce faci cu drag și bine' }], corect: 2, indiciu: 'E ceva frumos pe care știi să-l faci.' },
      { fel: 'alege', nivel: 2, intrebare: 'Un copil face turnuri înalte. La ce e bun?', variante: [{ emoji: '🏗️', nume: 'la construit' }, { emoji: '🎻', nume: 'la cântat' }, { emoji: '💃', nume: 'la dansat' }], corect: 0, indiciu: 'Pune cub peste cub.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Fiecare copil e bun la ceva.', corect: true, indiciu: 'Fiecare are un talent al lui.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce începe cu același sunet ca „cântec”?', variante: [{ emoji: '🐱', nume: 'pisica' }, { emoji: '🏠', nume: 'casa' }, { emoji: '🍎', nume: 'mărul' }], corect: 1, indiciu: 'Ascultați: c-ântec, c-asă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte stele vedeți?', arata: '⭐⭐⭐⭐⭐⭐⭐', raspuns: 7 },
      { fel: 'misca', emoji: '✨', text: 'Arătați la ce sunteți buni: cântați, dansați sau desenați în aer!' },
    ],
    // joi: munca noastră îi ajută pe ceilalți
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine duce oamenii cu autobuzul?', variante: [{ emoji: '🍳', nume: 'bucătarul' }, { emoji: '🚌', nume: 'șoferul' }], corect: 1, indiciu: 'Stă la volan.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cum ajuți tu la grădiniță?', variante: [{ emoji: '🧸', nume: 'strâng jucăriile' }, { emoji: '🙈', nume: 'mă ascund' }], corect: 0, indiciu: 'Pui jucăriile la locul lor.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face un om harnic?', variante: [{ emoji: '😴', nume: 'doarme mult' }, { emoji: '🙌', nume: 'muncește cu drag' }, { emoji: '🙈', nume: 'se ascunde' }], corect: 1, indiciu: 'Lucrează și îi ajută pe alții.' },
      { fel: 'alege', nivel: 2, intrebare: 'Pe cine ajuți când dai apă cu stropitoarea?', variante: [{ emoji: '🧦', nume: 'șosetele' }, { emoji: '☁️', nume: 'norii' }, { emoji: '🌷', nume: 'florile' }], corect: 2, indiciu: 'Ele beau apă și cresc.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Șoferul de autobuz gătește supa la grădiniță.', corect: false, indiciu: 'Șoferul conduce autobuzul. Supa o face bucătarul.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care nu e un ajutor?', variante: [{ emoji: '🧸', nume: 'strâng jucăriile' }, { emoji: '🌷', nume: 'ud florile' }, { emoji: '🧹', nume: 'mătur' }, { emoji: '🙉', nume: 'nu ascult' }], corect: 3, indiciu: 'Când ajuți, asculți și faci ceva bun.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte flori a udat copilul?', arata: '🌷🌷🌷🌷🌷🌷', raspuns: 6 },
      { fel: 'misca', emoji: '🙌', text: 'Arătați cum ajutați: strângeți jucării, udați flori, ștergeți masa!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce construim din nou turnul?', variante: [{ emoji: '🍦', nume: 'cu înghețata' }, { emoji: '🧱', nume: 'cu cuburile' }], corect: 1, indiciu: 'Le punem unul peste altul.' },
      { fel: 'alege', nivel: 1, intrebare: 'Prietenul desenează frumos. Ce îi spui?', variante: [{ emoji: '👏', nume: '„Desenezi frumos!”' }, { emoji: '🙉', nume: 'nimic' }], corect: 0, indiciu: 'Îi spui ce îți place la el.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce faci când greșești?', variante: [{ emoji: '😠', nume: 'mă supăr pe toți' }, { emoji: '🙈', nume: 'mă ascund' }, { emoji: '🔁', nume: 'încerc din nou' }], corect: 2, indiciu: 'Așa învață creierul tău.' },
      { fel: 'alege', nivel: 2, intrebare: 'Vrei să fii medic. Cu ce te joci?', variante: [{ emoji: '🚜', nume: 'cu tractorul' }, { emoji: '🩺', nume: 'cu stetoscopul de jucărie' }, { emoji: '🧺', nume: 'cu coșul' }], corect: 1, indiciu: 'Cu el asculți inima.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Un om harnic doarme toată ziua!', corect: false, indiciu: 'Omul harnic muncește și îi ajută pe alții.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce faci întâi: exersezi, reușești sau visezi?', variante: [{ emoji: '💪', nume: 'exersez' }, { emoji: '😄', nume: 'reușesc' }, { emoji: '💭', nume: 'visez' }], corect: 2, indiciu: 'Totul începe cu un vis.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte palete de pictor vedeți?', arata: '🎨🎨🎨🎨🎨🎨🎨🎨', raspuns: 8 },
      { fel: 'misca', emoji: '🌟', text: 'Ridicați mâna cine visează azi la o meserie! Acum arătați-o, fără cuvinte!' },
    ],
  ],

  // ───────────── Mergem la școală (ideea-zilei-9.mjs) ─────────────
  'scoala': [
    // luni: ce e la școală
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care este școala?', variante: [{ emoji: '🏫', nume: 'școala' }, { emoji: '🏥', nume: 'spitalul' }], corect: 0, indiciu: 'Acolo învață școlarii.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce sună când începe pauza?', variante: [{ emoji: '🎺', nume: 'trompeta' }, { emoji: '🔔', nume: 'clopoțelul' }], corect: 1, indiciu: 'Face „țârrr” sau „cling, cling”.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde stau școlarii în clasă?', variante: [{ emoji: '🛁', nume: 'în cadă' }, { emoji: '🪑', nume: 'în bănci' }, { emoji: '🌳', nume: 'în copac' }], corect: 1, indiciu: 'Stau câte doi sau câte unul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine îi ajută pe școlari să învețe?', variante: [{ emoji: '🐶', nume: 'cățelul' }, { emoji: '🚌', nume: 'șoferul' }, { emoji: '📚', nume: 'învățătoarea' }], corect: 2, indiciu: 'Învățătoarea sau învățătorul ține ora în clasă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'În pauză, copiii se joacă și se odihnesc.', corect: true, indiciu: 'Pauza e pentru joacă, gustare și odihnă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește în clasă?', variante: [{ emoji: '📒', nume: 'caietul' }, { emoji: '🐄', nume: 'vaca' }, { emoji: '✏️', nume: 'creionul' }, { emoji: '📚', nume: 'cărțile' }], corect: 1, indiciu: 'Ea stă la fermă, nu în clasă.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte clopoței vedeți?', arata: '🔔🔔🔔', raspuns: 3 },
      { fel: 'misca', emoji: '🔔', text: 'Stați drepți, ca în bancă. Sună clopoțelul: țârrr! Ridicați brațele: pauză!' },
    ],
    // marți: ghiozdanul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde este ghiozdanul?', variante: [{ emoji: '🎈', nume: 'balonul' }, { emoji: '🎒', nume: 'ghiozdanul' }], corect: 1, indiciu: 'Îl ducem în spate, la școală.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce punem în sticluța din ghiozdan?', variante: [{ emoji: '💧', nume: 'apă' }, { emoji: '🎨', nume: 'vopsea' }], corect: 0, indiciu: 'O bem când ne e sete.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce rămâne acasă, nu în ghiozdan?', variante: [{ emoji: '📒', nume: 'caietul' }, { emoji: '🛴', nume: 'trotineta' }, { emoji: '📚', nume: 'cartea' }], corect: 1, indiciu: 'E mare și grea pentru ghiozdan.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce punem în ghiozdan pentru pauză?', variante: [{ emoji: '🧲', nume: 'un magnet' }, { emoji: '🔑', nume: 'o cheie' }, { emoji: '🍎', nume: 'o gustare' }], corect: 2, indiciu: 'O mâncăm când ne e foame.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'În ghiozdan punem patul și dulapul!', corect: false, indiciu: 'Punem caietele, penarul și o gustare.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se pune în penar?', variante: [{ emoji: '✏️', nume: 'creionul' }, { emoji: '🧦', nume: 'șoseta' }, { emoji: '📏', nume: 'rigla' }, { emoji: '🖍️', nume: 'creioanele colorate' }], corect: 1, indiciu: 'În penar stau lucrurile de scris.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte caiete sunt în ghiozdan?', arata: '📒📒📒📒', raspuns: 4 },
      { fel: 'misca', emoji: '🎒', text: 'Puneți în spate un ghiozdan nevăzut și mergeți pe loc, drepți!' },
    ],
    // miercuri: litere și cifre
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine face „mu”?', variante: [{ emoji: '🐶', nume: 'cățelul' }, { emoji: '🐄', nume: 'vaca' }], corect: 1, indiciu: 'Începe cu sunetul mmm: mmmu!' },
      { fel: 'alege', nivel: 1, intrebare: 'Cu ce scriem literele?', variante: [{ emoji: '✏️', nume: 'cu creionul' }, { emoji: '🍌', nume: 'cu banana' }], corect: 0, indiciu: 'Îl ținem în penar.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce începe cu „sss”, ca „soare”?', variante: [{ emoji: '🍎', nume: 'mărul' }, { emoji: '🧂', nume: 'sarea' }, { emoji: '🦆', nume: 'rața' }], corect: 1, indiciu: 'Ascultați: sss-oare, sss-are.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine îi învață pe școlari literele?', variante: [{ emoji: '🐱', nume: 'pisica' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '📚', nume: 'învățătoarea' }], corect: 2, indiciu: 'Învățătoarea sau învățătorul, la școală.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Cu cifrele numărăm: unu, doi, trei.', corect: true, indiciu: 'Cifrele sunt semne pentru numere.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce urmează: unu, doi, trei…?', variante: [{ emoji: '7️⃣', nume: 'șapte' }, { emoji: '4️⃣', nume: 'patru' }, { emoji: '1️⃣', nume: 'unu' }, { emoji: '9️⃣', nume: 'nouă' }], corect: 1, indiciu: 'Numărați pe degete: unu, doi, trei…' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte cărți vedeți?', arata: '📕📕📕📕📕📕📕📕📕', raspuns: 9 },
      { fel: 'misca', emoji: '🔤', text: 'Desenați în aer, cu degetul, un cerc mare: O! Spuneți toți: ooo!' },
    ],
    // joi: mă pregătesc de școală
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce îți pui în picioare?', variante: [{ emoji: '🧤', nume: 'mănușile' }, { emoji: '👟', nume: 'pantofii' }], corect: 1, indiciu: 'Cu ei mergi afară.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce îți închizi singur când pleci?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '🎂', nume: 'tortul' }], corect: 0, indiciu: 'O porți pe umeri, când e frig.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce spui când ceri ajutor?', variante: [{ emoji: '😠', nume: '„Hai odată!”' }, { emoji: '🙂', nume: '„Mă ajutați, vă rog?”' }, { emoji: '🙈', nume: 'nimic' }], corect: 1, indiciu: 'Ceri frumos, cu „vă rog”.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce simți când te descurci singur?', variante: [{ emoji: '😢', nume: 'plâng' }, { emoji: '😴', nume: 'adorm' }, { emoji: '😊', nume: 'mă bucur tare' }], corect: 2, indiciu: 'Zâmbești, pentru că ai reușit!' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Ne punem pantofii pe cap și geaca în picioare!', corect: false, indiciu: 'Pantofii în picioare, geaca pe umeri.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce îți pui întâi în picioare?', variante: [{ emoji: '👟', nume: 'pantofii' }, { emoji: '🧦', nume: 'șosetele' }, { emoji: '🚪', nume: 'ies pe ușă' }], corect: 1, indiciu: 'Întâi ceva moale, apoi pantofii.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți copii ridică mâna?', arata: '🙋🙋🙋🙋🙋', raspuns: 5 },
      { fel: 'misca', emoji: '🙋', text: 'Ridicați mâna, ca la școală! Apoi închideți o geacă nevăzută: zzzip!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde scriem la școală?', variante: [{ emoji: '🧱', nume: 'pe perete' }, { emoji: '📒', nume: 'în caiet' }], corect: 1, indiciu: 'Are foi și îl ținem în ghiozdan.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde punem caietele?', variante: [{ emoji: '🎒', nume: 'în ghiozdan' }, { emoji: '🧺', nume: 'în coșul de rufe' }], corect: 0, indiciu: 'Îl ducem în spate.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce sunt literele?', variante: [{ emoji: '🍬', nume: 'bomboane' }, { emoji: '🔤', nume: 'semne pentru sunete' }, { emoji: '🎈', nume: 'baloane' }], corect: 1, indiciu: 'Cu ele e scris numele tău.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce începe după ce sună clopoțelul?', variante: [{ emoji: '🌙', nume: 'noaptea' }, { emoji: '🌧️', nume: 'ploaia' }, { emoji: '⚽', nume: 'pauza' }], corect: 2, indiciu: 'Copiii ies să se joace.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'În pauză, copiii dorm în ghiozdan!', corect: false, indiciu: 'În pauză, copiii se joacă și mănâncă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește la școală?', variante: [{ emoji: '🛁', nume: 'cada' }, { emoji: '🎒', nume: 'ghiozdanul' }, { emoji: '📒', nume: 'caietul' }, { emoji: '🔔', nume: 'clopoțelul' }], corect: 0, indiciu: 'În ea facem baie, acasă.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte ghiozdane vedeți?', arata: '🎒🎒', raspuns: 2 },
      { fel: 'misca', emoji: '🌟', text: 'Arătați ce faceți la școală: scrieți, ridicați mâna, vă jucați în pauză!' },
    ],
  ],
};
