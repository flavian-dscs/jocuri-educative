// 🎲 Jocul grupei: tema anuală „Cum este, a fost și va fi aici pe pământ?”. 8 întrebări pe zi, pe aceleași subiecte ca „Ideea zilei”.
// Le citește educatoarea; copiii răspund atingând imaginile, cu degetul mare sau cu o mișcare. Texte originale.
export const JOCURI = {
  // ───────────────────────────── Ferma ─────────────────────────────
  ferma: [
    // luni: puii animalelor
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine este mama vițelului?', variante: [{ emoji: '🐷', nume: 'porcul' }, { emoji: '🐄', nume: 'vaca' }], corect: 1, indiciu: 'Face „muuu” și ne dă lapte.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde e puiul de găină?', variante: [{ emoji: '🐥', nume: 'puiul' }, { emoji: '🐑', nume: 'oaia' }], corect: 0, indiciu: 'E mic, galben și face „piu, piu”.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește puiul oii?', variante: [{ emoji: '🐮', nume: 'vițelul' }, { emoji: '🐐', nume: 'iedul' }, { emoji: '🐑', nume: 'mielul' }], corect: 2, indiciu: 'Face un „behehe” mic și subțire.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce bea vițelul când e mic?', variante: [{ emoji: '🥤', nume: 'suc' }, { emoji: '🥛', nume: 'lapte' }, { emoji: '☕', nume: 'ceai' }], corect: 1, indiciu: 'Îl bea de la mama lui, vaca.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Mielul crește mare și se face porc!', corect: false, indiciu: 'Mielul crește și se face oaie, ca mama lui.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „m”, ca „mama”?', variante: [{ emoji: '🐄', nume: 'vaca' }, { emoji: '🐑', nume: 'mielul' }, { emoji: '🐥', nume: 'puiul' }], corect: 1, indiciu: 'Spuneți încet: mmm-ielul.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câți pui de găină vedeți?', arata: '🐥🐥🐥', raspuns: 3 },
      { fel: 'misca', emoji: '🐑', text: 'Faceți-vă mici, ca un miel abia născut. Acum creșteți încet, încet. Întindeți mâinile cât mai sus. Bravo, acum sunteți oi mari: behehe!' },
    ],
    // marți: ce ne dau animalele
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine ne dă lapte?', variante: [{ emoji: '🐄', nume: 'vaca' }, { emoji: '🐔', nume: 'găina' }], corect: 0, indiciu: 'Are un vițel și face „muuu”.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce ne dă găina?', variante: [{ emoji: '🧣', nume: 'un fular' }, { emoji: '🥚', nume: 'ouă' }], corect: 1, indiciu: 'Le face în cuib și sunt rotunde.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce se face un fular călduros?', variante: [{ emoji: '🥚', nume: 'din ouă' }, { emoji: '🧶', nume: 'din lână' }, { emoji: '🥛', nume: 'din lapte' }], corect: 1, indiciu: 'Vine de la oaia cu blana creață.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se face din lapte?', variante: [{ emoji: '🍞', nume: 'pâinea' }, { emoji: '🍎', nume: 'mărul' }, { emoji: '🧀', nume: 'brânza' }], corect: 2, indiciu: 'O punem pe pâine, la micul dejun.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Oaia ne dă lână pentru pulovere calde.', corect: true, indiciu: 'Da! Lâna ei groasă se tunde primăvara.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu ne dă un animal de la fermă?', variante: [{ emoji: '🥛', nume: 'laptele' }, { emoji: '🥚', nume: 'oul' }, { emoji: '🧶', nume: 'lâna' }, { emoji: '🍌', nume: 'banana' }], corect: 3, indiciu: 'Ea crește într-un pom, în țările calde.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte ouă a făcut găina? Numărați!', arata: '🥚🥚🥚🥚🥚', raspuns: 5 },
      { fel: 'misca', emoji: '🥚', text: 'Țineți în palme un ou nevăzut. Mergeți pe loc, foarte încet, să nu-l spargeți. Acum puneți-l ușor în coș. Bravo, niciun ou spart!' },
    ],
    // miercuri: glasul animalelor
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine face „muuu”?', variante: [{ emoji: '🐑', nume: 'oaia' }, { emoji: '🐄', nume: 'vaca' }], corect: 1, indiciu: 'Ne dă lapte și are un vițel.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine face „piu, piu”?', variante: [{ emoji: '🐥', nume: 'puiul' }, { emoji: '🐷', nume: 'porcul' }], corect: 0, indiciu: 'E mic, galben și pufos.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine face „cotcodac” când a făcut un ou?', variante: [{ emoji: '🐄', nume: 'vaca' }, { emoji: '🐑', nume: 'oaia' }, { emoji: '🐔', nume: 'găina' }], corect: 2, indiciu: 'Stă pe cuib și ciugulește grăunțe.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine face „cucurigu” dimineața?', variante: [{ emoji: '🦆', nume: 'rața' }, { emoji: '🐓', nume: 'cocoșul' }, { emoji: '🐐', nume: 'capra' }], corect: 1, indiciu: 'Ne trezește când răsare soarele.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Porcul face „cotcodac”!', corect: false, indiciu: 'Nu! Porcul face „groh, groh”.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce strigă puiul „piu, piu”?', variante: [{ emoji: '🎵', nume: 'vrea să cânte la radio' }, { emoji: '🐔', nume: 'își cheamă mama' }, { emoji: '🍬', nume: 'cere bomboane' }], corect: 1, indiciu: 'Animalele își vorbesc prin sunete.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte vaci vedeți? Spuneți „muuu” pentru fiecare!', arata: '🐄🐄🐄🐄', raspuns: 4 },
      { fel: 'misca', emoji: '🐮', text: 'Jocul glasurilor! Când spun „vaca”, spuneți „muuu”. Când spun „rața”, spuneți „mac, mac”. Vaca! Rața! Rața! Vaca!' },
    ],
    // joi: grija de animale
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce beau animalele de la fermă?', variante: [{ emoji: '💧', nume: 'apă proaspătă' }, { emoji: '🥤', nume: 'suc' }], corect: 0, indiciu: 'O bem și noi, din pahar.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde doarme vaca noaptea?', variante: [{ emoji: '🌳', nume: 'în copac' }, { emoji: '🏠', nume: 'în grajd' }], corect: 1, indiciu: 'E casa caldă a vacii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce mănâncă vaca iarna, când ninge?', variante: [{ emoji: '🍦', nume: 'înghețată' }, { emoji: '🌾', nume: 'fân' }, { emoji: '🍕', nume: 'pizza' }], corect: 1, indiciu: 'E iarbă uscată, strânsă vara.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ciugulește găina?', variante: [{ emoji: '🧀', nume: 'brânză' }, { emoji: '🍫', nume: 'ciocolată' }, { emoji: '🌽', nume: 'grăunțe' }], corect: 2, indiciu: 'Sunt mici și le ia cu ciocul de jos.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Fermierul le dă animalelor apă și hrană.', corect: true, indiciu: 'Da! Fermierul are grijă de ele în fiecare zi.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Ce le trebuie animalelor?', variante: [{ emoji: '💧', nume: 'apa' }, { emoji: '📱', nume: 'telefonul' }, { emoji: '🌾', nume: 'hrana' }, { emoji: '🏠', nume: 'adăpostul' }], corect: 1, indiciu: 'Animalele nu vorbesc la telefon!' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte spice de grâu vedeți?', arata: '🌾🌾🌾🌾🌾🌾🌾', raspuns: 7 },
      { fel: 'misca', emoji: '🌾', text: 'Ajutați-l pe fermier! Luați fân cu furca și puneți-l în grajd. Încă o dată, și încă o dată! Acum ștergeți-vă fruntea: uf, gata!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce iese din oul de găină?', variante: [{ emoji: '🐥', nume: 'un pui' }, { emoji: '🐟', nume: 'un pește' }], corect: 0, indiciu: 'Sparge coaja cu ciocul: cioc, cioc!' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine are lână creață?', variante: [{ emoji: '🐷', nume: 'porcul' }, { emoji: '🐑', nume: 'oaia' }], corect: 1, indiciu: 'Face „behehe”.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine face „groh, groh”?', variante: [{ emoji: '🐄', nume: 'vaca' }, { emoji: '🐷', nume: 'porcul' }, { emoji: '🐔', nume: 'găina' }], corect: 1, indiciu: 'E roz și are un nas rotund.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce este un adăpost?', variante: [{ emoji: '🎈', nume: 'un balon' }, { emoji: '🍎', nume: 'un măr' }, { emoji: '🏠', nume: 'o casă caldă' }], corect: 2, indiciu: 'Acolo dorm animalele noaptea.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Vaca ne dă ouă, iar găina ne dă lapte!', corect: false, indiciu: 'Invers! Vaca ne dă lapte, găina ne dă ouă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce urmează? Oul, puiul de găină, apoi…', variante: [{ emoji: '🐑', nume: 'mielul' }, { emoji: '🦆', nume: 'rața' }, { emoji: '🐔', nume: 'găina' }], corect: 2, indiciu: 'Puiul crește și se face mare, ca mama lui.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte oi sunt pe pajiște?', arata: '🐑🐑🐑🐑🐑🐑', raspuns: 6 },
      { fel: 'misca', emoji: '🐄', text: 'Mergeți pe loc ca animalele fermei! Ca vaca: încet și greu. Ca puiul: pași mici, mici. Ca calul: tropa, tropa, cu genunchii sus!' },
    ],
  ],

  // ───────────────────────────── Pădurea ─────────────────────────────
  padurea: [
    // luni: ursul iarna
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde doarme ursul iarna?', variante: [{ emoji: '🕳️', nume: 'în bârlog' }, { emoji: '🏖️', nume: 'pe plajă' }], corect: 0, indiciu: 'E o peșteră ascunsă, în pădure.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde e ursul?', variante: [{ emoji: '🐰', nume: 'iepurele' }, { emoji: '🐻', nume: 'ursul' }], corect: 1, indiciu: 'E mare, maro și îi place mierea.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când doarme ursul mult, în bârlog?', variante: [{ emoji: '☀️', nume: 'vara' }, { emoji: '❄️', nume: 'iarna' }, { emoji: '🌸', nume: 'primăvara' }], corect: 1, indiciu: 'Atunci e frig și ninge.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face ursul toamna, înainte de iarnă?', variante: [{ emoji: '🎈', nume: 'se joacă cu baloane' }, { emoji: '🛷', nume: 'se dă cu sania' }, { emoji: '🍯', nume: 'mănâncă mult' }], corect: 2, indiciu: 'Se face gras, ca să aibă putere iarna.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Primăvara, ursul iese din bârlog și caută mâncare.', corect: true, indiciu: 'Da! Iese flămând, după somnul lung.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce anotimp vine după iarnă, când iese ursul?', variante: [{ emoji: '🍂', nume: 'toamna' }, { emoji: '❄️', nume: 'iarna' }, { emoji: '🌸', nume: 'primăvara' }, { emoji: '☀️', nume: 'vara' }], corect: 2, indiciu: 'Atunci înfloresc primele flori.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câți urși dorm în bârlog?', arata: '🐻🐻', raspuns: 2 },
      { fel: 'misca', emoji: '🐻', text: 'Faceți-vă urși somnoroși: ghemuiți-vă și sforăiți încet. Acum e primăvară! Căscați și întindeți-vă labele mari. Spuneți: mmm, mi-e foame!' },
    ],
    // marți: proviziile veveriței
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e veverița?', variante: [{ emoji: '🐿️', nume: 'veverița' }, { emoji: '🦔', nume: 'ariciul' }], corect: 0, indiciu: 'Are o coadă mare și stufoasă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce mănâncă veverița?', variante: [{ emoji: '🐟', nume: 'peștele' }, { emoji: '🌰', nume: 'ghindele' }], corect: 1, indiciu: 'Cresc în copaci și cad toamna.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde ascunde veverița nucile?', variante: [{ emoji: '☁️', nume: 'în nori' }, { emoji: '🍂', nume: 'sub frunze' }, { emoji: '🌊', nume: 'în râu' }], corect: 1, indiciu: 'Le îngroapă în pământ, sub frunzele căzute.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce sunt proviziile?', variante: [{ emoji: '🧸', nume: 'niște jucării' }, { emoji: '👟', nume: 'niște pantofi' }, { emoji: '🌰', nume: 'mâncare pentru iarnă' }], corect: 2, indiciu: 'Veverița le mănâncă iarna, când e frig.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Veverița ascunde nucile în frigider!', corect: false, indiciu: 'Nu! Le ascunde în pământ, sub frunze.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce cresc copaci noi unde a fost veverița?', variante: [{ emoji: '🎨', nume: 'a desenat copaci' }, { emoji: '🌰', nume: 'a uitat niște ghinde' }, { emoji: '🎁', nume: 'au venit cadou' }], corect: 1, indiciu: 'Din ghinda uitată în pământ crește un stejar.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte ghinde a ascuns veverița?', arata: '🌰🌰🌰🌰🌰🌰', raspuns: 6 },
      { fel: 'misca', emoji: '🐿️', text: 'Faceți-vă veverițe! Săriți ușor pe loc, de 3 ori. Săpați o groapă mică și ascundeți ghinda. Puneți frunze deasupra. Șșș, e secret!' },
    ],
    // miercuri: ariciul și țepii
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e ariciul?', variante: [{ emoji: '🐻', nume: 'ursul' }, { emoji: '🦔', nume: 'ariciul' }], corect: 1, indiciu: 'E mic și are spatele plin de țepi.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cum merge ariciul?', variante: [{ emoji: '🐢', nume: 'încet' }, { emoji: '✈️', nume: 'repede ca avionul' }], corect: 0, indiciu: 'Merge încet, prin iarbă și frunze.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face ariciul când se sperie?', variante: [{ emoji: '🎤', nume: 'cântă tare' }, { emoji: '🦔', nume: 'se face ghem' }, { emoji: '🦘', nume: 'sare ca un cangur' }], corect: 1, indiciu: 'Își ascunde capul și picioarele.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce seamănă țepii ariciului?', variante: [{ emoji: '🎈', nume: 'cu baloanele' }, { emoji: '🧸', nume: 'cu un ursuleț pufos' }, { emoji: '🌵', nume: 'cu țepii cactusului' }], corect: 2, indiciu: 'Sunt tari și înțeapă, ca niște ace.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Țepii ariciului îl apără când se sperie.', corect: true, indiciu: 'Da! Nimeni nu vrea să atingă o minge cu țepi.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „a”, ca „arici”?', variante: [{ emoji: '🐻', nume: 'ursul' }, { emoji: '🐝', nume: 'albina' }, { emoji: '🐿️', nume: 'veverița' }], corect: 1, indiciu: 'Spuneți încet: aaa-lbina.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți arici se plimbă prin frunze?', arata: '🦔🦔🦔🦔', raspuns: 4 },
      { fel: 'misca', emoji: '🦔', text: 'Faceți-vă arici! Mergeți încet pe loc, cu pași mici. Vine un zgomot! Ghemuiți-vă repede, ca o minge. Gata, a trecut, ridicați-vă!' },
    ],
    // joi: casele animalelor
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine locuiește într-un cuib?', variante: [{ emoji: '🐦', nume: 'pasărea' }, { emoji: '🦊', nume: 'vulpea' }], corect: 0, indiciu: 'Are aripi și pene.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde e bufnița?', variante: [{ emoji: '🐻', nume: 'ursul' }, { emoji: '🦉', nume: 'bufnița' }], corect: 1, indiciu: 'Are ochi mari și face „hu-hu”.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine sapă o vizuină în pământ?', variante: [{ emoji: '🐦', nume: 'pasărea' }, { emoji: '🐟', nume: 'peștele' }, { emoji: '🦊', nume: 'vulpea' }], corect: 2, indiciu: 'Are blana roșcată și coada stufoasă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce își face pasărea cuibul?', variante: [{ emoji: '🧱', nume: 'din cărămizi' }, { emoji: '🌿', nume: 'din crenguțe și puf' }, { emoji: '🍫', nume: 'din ciocolată' }], corect: 1, indiciu: 'Le adună de prin copaci, cu ciocul.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Peștele își face cuib în vârful copacului!', corect: false, indiciu: 'Nu! Peștele trăiește în apă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Care nu e casă de animal?', variante: [{ emoji: '🚗', nume: 'mașina' }, { emoji: '🕳️', nume: 'vizuina' }, { emoji: '🌳', nume: 'scorbura' }, { emoji: '🐦', nume: 'cuibul păsării' }], corect: 0, indiciu: 'Animalele pădurii nu locuiesc în mașini.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți copaci sunt în pădure? Numărați!', arata: '🌳🌳🌳🌳🌳🌳🌳🌳', raspuns: 8 },
      { fel: 'misca', emoji: '🦉', text: 'Faceți-vă bufnițe în scorbură! Stați liniștiți, cu ochii mari. Întoarceți capul încet, la stânga, la dreapta. Acum bateți din aripi: hu-hu!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce mănâncă ursul cu plăcere?', variante: [{ emoji: '🍯', nume: 'mierea' }, { emoji: '🚗', nume: 'mașinuța' }], corect: 0, indiciu: 'E dulce și o fac albinele.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine are coada mare și stufoasă?', variante: [{ emoji: '🦔', nume: 'ariciul' }, { emoji: '🐿️', nume: 'veverița' }], corect: 1, indiciu: 'Sare din copac în copac.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde locuiește vulpea?', variante: [{ emoji: '🌊', nume: 'în mare' }, { emoji: '☁️', nume: 'în nori' }, { emoji: '🕳️', nume: 'în vizuină' }], corect: 2, indiciu: 'Își sapă un tunel în pământ.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face veverița toamna?', variante: [{ emoji: '🌰', nume: 'își face provizii' }, { emoji: '🎨', nume: 'pictează frunze' }, { emoji: '🏊', nume: 'înoată în lac' }], corect: 0, indiciu: 'Ascunde nuci și ghinde pentru iarnă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Ariciul zboară din copac în copac!', corect: false, indiciu: 'Nu! Ariciul merge încet, pe jos.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Cine nu trăiește în pădure?', variante: [{ emoji: '🐻', nume: 'ursul' }, { emoji: '🦊', nume: 'vulpea' }, { emoji: '🐪', nume: 'cămila' }, { emoji: '🦉', nume: 'bufnița' }], corect: 2, indiciu: 'Ea trăiește departe, în deșert.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte bufnițe stau pe creangă?', arata: '🦉🦉🦉', raspuns: 3 },
      { fel: 'misca', emoji: '🌲', text: 'Plimbare prin pădure, pe loc! Mergeți greu, ca ursul. Săriți ușor, ca veverița. Ghemuiți-vă ca ariciul. Bateți din aripi ca bufnița!' },
    ],
  ],

  // ───────────────────────────── Plantele ─────────────────────────────
  plantele: [
    // luni: sămânța răsare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce iese din sămânță?', variante: [{ emoji: '🌱', nume: 'o plantă mică' }, { emoji: '🐟', nume: 'un pește' }], corect: 0, indiciu: 'Are frunze mici și verzi.' },
      { fel: 'alege', nivel: 1, intrebare: 'De ce are nevoie planta, pe lângă apă?', variante: [{ emoji: '🎵', nume: 'de muzică' }, { emoji: '☀️', nume: 'de lumina soarelui' }], corect: 1, indiciu: 'Frunzele se întind spre fereastră.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde punem sămânța ca să răsară?', variante: [{ emoji: '🍽️', nume: 'pe farfurie' }, { emoji: '🧊', nume: 'în gheață' }, { emoji: '🌱', nume: 'în pământ ud' }], corect: 2, indiciu: 'Pământul ud și cald o ajută să crească.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face sămânța în pământul ud?', variante: [{ emoji: '🎈', nume: 'zboară sus' }, { emoji: '🌱', nume: 'se umflă și crapă' }, { emoji: '🎶', nume: 'cântă' }], corect: 1, indiciu: 'Apoi iese din ea un firicel verde.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Planta mică își deschide frunzele spre soare.', corect: true, indiciu: 'Da! Frunzele au nevoie de lumină.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „s”, ca „sămânța”?', variante: [{ emoji: '☀️', nume: 'soarele' }, { emoji: '🍃', nume: 'frunza' }, { emoji: '💧', nume: 'apa' }], corect: 0, indiciu: 'Spuneți încet: sss-oarele.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte plante mici au răsărit?', arata: '🌱🌱🌱🌱🌱', raspuns: 5 },
      { fel: 'misca', emoji: '🌱', text: 'Faceți-vă semințe mici, ghemuite în pământ. Plouă: vă umflați puțin. Vine soarele: ieșiți încet. Întindeți brațele spre soare, ca frunzele!' },
    ],
    // marți: părțile plantei
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e floarea?', variante: [{ emoji: '🌻', nume: 'floarea' }, { emoji: '🍃', nume: 'frunza' }], corect: 0, indiciu: 'E colorată și miroase frumos.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care e frunza?', variante: [{ emoji: '🌸', nume: 'floarea' }, { emoji: '🍃', nume: 'frunza' }], corect: 1, indiciu: 'E verde și prinde lumina soarelui.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce parte a plantei duce apa în sus?', variante: [{ emoji: '🌸', nume: 'floarea' }, { emoji: '🌿', nume: 'tulpina' }, { emoji: '🥕', nume: 'rădăcina' }], corect: 1, indiciu: 'E lungă și subțire, ca un pai.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face rădăcina pentru plantă?', variante: [{ emoji: '🎵', nume: 'îi cântă' }, { emoji: '☂️', nume: 'îi ține umbrela' }, { emoji: '💧', nume: 'bea apă din pământ' }], corect: 2, indiciu: 'Stă ascunsă în pământ și ține planta.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Rădăcina plantei stă sus, în nori!', corect: false, indiciu: 'Nu! Rădăcina stă jos, în pământ.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Care nu e parte a plantei?', variante: [{ emoji: '🌸', nume: 'floarea' }, { emoji: '🍃', nume: 'frunza' }, { emoji: '👟', nume: 'pantoful' }, { emoji: '🥕', nume: 'rădăcina' }], corect: 2, indiciu: 'Planta nu poartă pantofi!' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte lalele sunt în grădină? Numărați încet!', arata: '🌷🌷🌷🌷🌷🌷🌷', raspuns: 7 },
      { fel: 'misca', emoji: '🌻', text: 'Faceți-vă o plantă! Picioarele sunt rădăcina: stați bine pe podea. Corpul e tulpina: drept. Brațele sunt frunze: fluturați-le. Fața e floarea: zâmbiți!' },
    ],
    // miercuri: din floare, fructul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e albina?', variante: [{ emoji: '🐌', nume: 'melcul' }, { emoji: '🐝', nume: 'albina' }], corect: 1, indiciu: 'Are dungi galbene și negre și bâzâie.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce culoare are polenul?', variante: [{ emoji: '💛', nume: 'galben' }, { emoji: '💙', nume: 'albastru' }], corect: 0, indiciu: 'E un praf de culoarea soarelui.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se face din floarea de măr?', variante: [{ emoji: '🍐', nume: 'o pară' }, { emoji: '🍎', nume: 'un măr' }, { emoji: '🍌', nume: 'o banană' }], corect: 1, indiciu: 'Fructul are același nume ca pomul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce bea albina din floare?', variante: [{ emoji: '🥛', nume: 'lapte' }, { emoji: '🥤', nume: 'suc la pahar' }, { emoji: '🍯', nume: 'nectar dulce' }], corect: 2, indiciu: 'E un suc dulce, din care se face miere.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Primăvara, pomii se umplu de flori.', corect: true, indiciu: 'Da! Din flori se fac apoi fructele.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce urmează? Floarea, albina aduce polen, apoi…', variante: [{ emoji: '❄️', nume: 'ninge' }, { emoji: '🍎', nume: 'crește fructul' }, { emoji: '🌙', nume: 'vine luna' }], corect: 1, indiciu: 'Floarea se face, încet, un fruct mic.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte albine sunt pe flori?', arata: '🐝🐝🐝🐝', raspuns: 4 },
      { fel: 'misca', emoji: '🐝', text: 'Faceți-vă albinuțe! Bâzâiți încet: bzzz. Zburați pe loc, cu brațele ca aripile. Opriți-vă la o floare și mirosiți-o: mmm!' },
    ],
    // joi: legumele grădinii
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e morcovul?', variante: [{ emoji: '🥕', nume: 'morcovul' }, { emoji: '🍅', nume: 'roșia' }], corect: 0, indiciu: 'E portocaliu și lung.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde e roșia?', variante: [{ emoji: '🥒', nume: 'castravetele' }, { emoji: '🍅', nume: 'roșia' }], corect: 1, indiciu: 'E rotundă și roșie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce legumă crește tot sub pământ, ca morcovul?', variante: [{ emoji: '🍅', nume: 'roșia' }, { emoji: '🥒', nume: 'castravetele' }, { emoji: '🥔', nume: 'cartoful' }], corect: 2, indiciu: 'Din el facem piure.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face grădinarul după ce pune semințele?', variante: [{ emoji: '🎈', nume: 'le dă baloane' }, { emoji: '💧', nume: 'le udă' }, { emoji: '🧊', nume: 'le pune la gheață' }], corect: 1, indiciu: 'Le dă apă, ca să răsară.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Morcovul crește sus, în pom, ca mărul!', corect: false, indiciu: 'Nu! Morcovul crește ascuns sub pământ.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „c”, ca „cartof”?', variante: [{ emoji: '🥕', nume: 'morcovul' }, { emoji: '🍅', nume: 'roșia' }, { emoji: '🥒', nume: 'castravetele' }, { emoji: '🌽', nume: 'porumbul' }], corect: 2, indiciu: 'Spuneți încet: c-c-castravetele.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți morcovi a scos grădinarul?', arata: '🥕🥕🥕🥕🥕🥕🥕🥕🥕', raspuns: 9 },
      { fel: 'misca', emoji: '🥕', text: 'Să scoatem morcovi! Prindeți frunzele cu ambele mâini. Trageți tare: hei-rup! Încă o dată: hei-rup! A ieșit! Puneți-l în coș.' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce îi dăm plantei când pământul e uscat?', variante: [{ emoji: '💧', nume: 'apă' }, { emoji: '🍫', nume: 'ciocolată' }], corect: 0, indiciu: 'O udăm cu stropitoarea.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine bâzâie pe flori?', variante: [{ emoji: '🐟', nume: 'peștele' }, { emoji: '🐝', nume: 'albina' }], corect: 1, indiciu: 'Face miere și duce polenul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce parte a plantei e colorată și miroase frumos?', variante: [{ emoji: '🍃', nume: 'frunza' }, { emoji: '🌿', nume: 'tulpina' }, { emoji: '🌸', nume: 'floarea' }], corect: 2, indiciu: 'Albina vine la ea după nectar.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce legumă crește deasupra pământului, pe plantă?', variante: [{ emoji: '🥕', nume: 'morcovul' }, { emoji: '🍅', nume: 'roșia' }, { emoji: '🥔', nume: 'cartoful' }], corect: 1, indiciu: 'E roșie și rotundă.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Din floarea de măr crește o pară!', corect: false, indiciu: 'Nu! Din floarea de măr se face un măr.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce a fost mărul înainte să fie măr?', variante: [{ emoji: '🌸', nume: 'o floare' }, { emoji: '🥚', nume: 'un ou' }, { emoji: '🐛', nume: 'o omidă' }, { emoji: '❄️', nume: 'un fulg' }], corect: 0, indiciu: 'Primăvara, pomul era plin de ele.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte flori a plantat grădinarul?', arata: '🌻🌻🌻', raspuns: 3 },
      { fel: 'misca', emoji: '🌷', text: 'Jocul plantei care crește! Ghemuiți-vă: sunteți semințe. Creșteți încet, cât o tulpină. Deschideți brațele: frunze. Faceți o floare cu mâinile, deasupra capului!' },
    ],
  ],

  // ───────────────────────────── Gâzele ─────────────────────────────
  gazele: [
    // luni: drumul fluturelui
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e fluturele?', variante: [{ emoji: '🦋', nume: 'fluturele' }, { emoji: '🐛', nume: 'omida' }], corect: 0, indiciu: 'Are aripi mari și colorate.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce mănâncă omida?', variante: [{ emoji: '🍕', nume: 'pizza' }, { emoji: '🍃', nume: 'frunze' }], corect: 1, indiciu: 'Sunt verzi și cresc pe crengi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde pune fluturele oul?', variante: [{ emoji: '🍃', nume: 'pe o frunză' }, { emoji: '🌊', nume: 'în mare' }, { emoji: '🏠', nume: 'pe acoperiș' }], corect: 0, indiciu: 'Acolo omida găsește repede mâncare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine a fost omidă, mai demult?', variante: [{ emoji: '🐟', nume: 'peștele' }, { emoji: '🦋', nume: 'fluturele' }, { emoji: '🐦', nume: 'pasărea' }], corect: 1, indiciu: 'Acum are aripi colorate și zboară.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Omida are aripi și zboară ca un avion!', corect: false, indiciu: 'Nu! Omida merge încet pe frunze.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce urmează? Ou, omidă, crisalidă, apoi…', variante: [{ emoji: '🐣', nume: 'un pui' }, { emoji: '🐸', nume: 'o broscuță' }, { emoji: '🦋', nume: 'un fluture' }], corect: 2, indiciu: 'Din crisalidă iese cineva cu aripi colorate.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți fluturi zboară în grădină?', arata: '🦋🦋🦋🦋🦋', raspuns: 5 },
      { fel: 'misca', emoji: '🦋', text: 'Faceți-vă omizi: mergeți încet pe loc, ghemuiți. Acum stați nemișcați, în crisalidă. Unu, doi, trei! Ieșiți fluturi și bateți ușor din aripi!' },
    ],
    // marți: albina și mierea
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine face miere?', variante: [{ emoji: '🐝', nume: 'albina' }, { emoji: '🐌', nume: 'melcul' }], corect: 0, indiciu: 'Bâzâie și zboară din floare în floare.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce e dulce și galben, făcut de albine?', variante: [{ emoji: '🧂', nume: 'sarea' }, { emoji: '🍯', nume: 'mierea' }], corect: 1, indiciu: 'O punem în ceai.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde duc albinele nectarul?', variante: [{ emoji: '🌊', nume: 'în râu' }, { emoji: '🏠', nume: 'acasă, în stup' }, { emoji: '🚗', nume: 'în mașină' }], corect: 1, indiciu: 'Acolo nectarul se face miere.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce sunt căsuțele în care albinele țin mierea?', variante: [{ emoji: '🕯️', nume: 'din ceară' }, { emoji: '🧱', nume: 'din cărămizi' }, { emoji: '📄', nume: 'din hârtie' }], corect: 0, indiciu: 'Din ea se fac și lumânări.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Albinele locuiesc multe împreună, într-un stup.', corect: true, indiciu: 'Da! Un stup e casa lor.' },
      { fel: 'alege', nivel: 3, intrebare: 'Câte flori vizitează o albină într-o zi?', variante: [{ emoji: '🌸', nume: 'o singură floare' }, { emoji: '🌷', nume: 'două flori' }, { emoji: '💐', nume: 'foarte multe flori' }], corect: 2, indiciu: 'Albina e harnică și zboară toată ziua.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte borcane de miere vedeți?', arata: '🍯🍯🍯🍯🍯🍯🍯🍯🍯🍯', raspuns: 10 },
      { fel: 'misca', emoji: '🐝', text: 'Dansul albinelor! Bâzâiți: bzzz. Învârtiți-vă încet pe loc, o dată. Dați din aripi repede, apoi încet. Șșș, albinele se odihnesc în stup.' },
    ],
    // miercuri: furnicile, împreună
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e furnica?', variante: [{ emoji: '🐘', nume: 'elefantul' }, { emoji: '🐜', nume: 'furnica' }], corect: 1, indiciu: 'E foarte mică și harnică.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine este mai mic?', variante: [{ emoji: '🐜', nume: 'furnica' }, { emoji: '🐄', nume: 'vaca' }], corect: 0, indiciu: 'O vedeți doar dacă vă uitați atent pe jos.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde locuiesc furnicile?', variante: [{ emoji: '🐜', nume: 'în furnicar' }, { emoji: '☁️', nume: 'în nori' }, { emoji: '🌊', nume: 'în mare' }], corect: 0, indiciu: 'Are tuneluri și cămăruțe sub pământ.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum găsesc furnicile drumul spre mâncare?', variante: [{ emoji: '🗺️', nume: 'cu o hartă' }, { emoji: '📱', nume: 'cu telefonul' }, { emoji: '👃', nume: 'după miros' }], corect: 2, indiciu: 'Prima furnică lasă un drum de miros.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'O furnică singură duce în spate o pâine întreagă!', corect: false, indiciu: 'Nu! Furnicile duc împreună o firimitură mare.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce reușesc furnicile să ducă lucruri mari?', variante: [{ emoji: '🎈', nume: 'le leagă de baloane' }, { emoji: '🤝', nume: 'lucrează împreună' }, { emoji: '🚚', nume: 'au un camion' }], corect: 1, indiciu: 'Fiecare ajută puțin, ca o echipă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte furnici merg pe drum? Numărați!', arata: '🐜🐜🐜🐜🐜🐜🐜', raspuns: 7 },
      { fel: 'misca', emoji: '🐜', text: 'Lucrăm împreună, ca furnicile! Fiecare ridică o firimitură nevăzută. Duceți-o pe loc: un pas, doi pași. Puneți-o jos. Bravo, echipă!' },
    ],
    // joi: buburuza și râma
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e buburuza?', variante: [{ emoji: '🐞', nume: 'buburuza' }, { emoji: '🐌', nume: 'melcul' }], corect: 0, indiciu: 'E mică și roșie, cu buline negre.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce fel de pământ e bun pentru plante?', variante: [{ emoji: '🧱', nume: 'tare ca o cărămidă' }, { emoji: '🌱', nume: 'moale și afânat' }], corect: 1, indiciu: 'Râma îl sapă și îl face moale.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ascunde buburuza sub spatele tare?', variante: [{ emoji: '🎒', nume: 'un rucsac' }, { emoji: '🍬', nume: 'bomboane' }, { emoji: '🦋', nume: 'aripi subțiri' }], corect: 2, indiciu: 'Le deschide când vrea să zboare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce intră în pământ prin tunelurile râmei?', variante: [{ emoji: '💧', nume: 'apa și aerul' }, { emoji: '🚗', nume: 'mașinile' }, { emoji: '🐘', nume: 'elefanții' }], corect: 0, indiciu: 'Ajung până la rădăcinile plantelor.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Râma face pământul moale și bun pentru plante.', corect: true, indiciu: 'Da! Râma face pământul afânat.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „b”, ca „buburuza”?', variante: [{ emoji: '🐻', nume: 'ursul' }, { emoji: '🦉', nume: 'bufnița' }, { emoji: '🦊', nume: 'vulpea' }], corect: 1, indiciu: 'Spuneți încet: b-b-bufnița.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte buburuze sunt pe frunză?', arata: '🐞🐞🐞🐞🐞🐞', raspuns: 6 },
      { fel: 'misca', emoji: '🐞', text: 'Faceți-vă râme: întindeți brațele, lungi și moi. Mișcați-vă încet, ca un val. Acum sunteți buburuze: deschideți aripile și zburați pe loc!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine zboară cu aripi colorate?', variante: [{ emoji: '🦋', nume: 'fluturele' }, { emoji: '🐌', nume: 'melcul' }], corect: 0, indiciu: 'A fost omidă, apoi crisalidă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce gâză are buline negre?', variante: [{ emoji: '🐝', nume: 'albina' }, { emoji: '🐞', nume: 'buburuza' }], corect: 1, indiciu: 'Are spatele roșu.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce este stupul?', variante: [{ emoji: '🧸', nume: 'o jucărie' }, { emoji: '🏠', nume: 'casa albinelor' }, { emoji: '🍎', nume: 'un fruct' }], corect: 1, indiciu: 'Acolo albinele fac miere.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce lasă furnica pe drum, pentru celelalte?', variante: [{ emoji: '👃', nume: 'un drum de miros' }, { emoji: '🎈', nume: 'baloane' }, { emoji: '🍬', nume: 'bomboane' }], corect: 0, indiciu: 'Celelalte furnici vin după miros.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Fluturii fac miere în stup!', corect: false, indiciu: 'Nu! Albinele fac miere în stup.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Cine nu e gâză?', variante: [{ emoji: '🐞', nume: 'buburuza' }, { emoji: '🐜', nume: 'furnica' }, { emoji: '🐄', nume: 'vaca' }, { emoji: '🐝', nume: 'albina' }], corect: 2, indiciu: 'Ea e mare și trăiește la fermă.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte albine zboară la floare?', arata: '🐝🐝', raspuns: 2 },
      { fel: 'misca', emoji: '🐛', text: 'Jocul gâzelor! Când spun „albina”, bâzâiți. Când spun „fluturele”, bateți din aripi. Când spun „furnica”, mergeți pe loc. Albina! Furnica! Fluturele!' },
    ],
  ],

  // ───────────────────────────── Ocrotim natura ─────────────────────────────
  natura: [
    // luni: gunoiul la coș
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e coșul de gunoi?', variante: [{ emoji: '🗑️', nume: 'coșul' }, { emoji: '🌳', nume: 'copacul' }], corect: 0, indiciu: 'Acolo punem ambalajele.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce aruncăm la coș?', variante: [{ emoji: '🧸', nume: 'ursulețul' }, { emoji: '🍌', nume: 'coaja de banană' }], corect: 1, indiciu: 'Nu se mai mănâncă și nu e jucărie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce înseamnă a ocroti natura?', variante: [{ emoji: '😴', nume: 'a dormi mult' }, { emoji: '🤗', nume: 'a avea grijă de ea' }, { emoji: '🎮', nume: 'a juca jocuri' }], corect: 1, indiciu: 'Avem grijă de copaci, de apă și de animale.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce faci cu ambalajul dacă nu vezi niciun coș?', variante: [{ emoji: '🌳', nume: 'îl lași sub copac' }, { emoji: '🌊', nume: 'îl arunci în lac' }, { emoji: '🎒', nume: 'îl ții în rucsac' }], corect: 2, indiciu: 'Îl păstrezi până găsești un coș.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Plasticul aruncat pe jos rămâne acolo mulți ani.', corect: true, indiciu: 'Da! Plasticul nu se strică repede.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Ce nu e gunoi?', variante: [{ emoji: '🍌', nume: 'coaja de banană' }, { emoji: '🥤', nume: 'paharul gol' }, { emoji: '📰', nume: 'ziarul rupt' }, { emoji: '🌷', nume: 'floarea din grădină' }], corect: 3, indiciu: 'Ea crește în pământ și e frumoasă.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte pahare goale ați pus la coș? Numărați!', arata: '🥤🥤🥤🥤', raspuns: 4 },
      { fel: 'misca', emoji: '🗑️', text: 'Curățăm parcul! Aplecați-vă și ridicați un ambalaj nevăzut. Încă unul! Aruncați-le la coș: hop! Acum întindeți-vă și respirați aer curat.' },
    ],
    // marți: reciclăm
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e semnul de reciclare?', variante: [{ emoji: '⭐', nume: 'steluța' }, { emoji: '♻️', nume: 'semnul de reciclare' }], corect: 1, indiciu: 'Are săgeți verzi care se învârt.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce e făcut din hârtie?', variante: [{ emoji: '📰', nume: 'ziarul' }, { emoji: '🥫', nume: 'conserva' }], corect: 0, indiciu: 'Îl citim și are pagini.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde ajung lucrurile din containerele de reciclare?', variante: [{ emoji: '🏖️', nume: 'la mare' }, { emoji: '🏭', nume: 'la fabrică' }, { emoji: '🎪', nume: 'la circ' }], corect: 1, indiciu: 'Acolo se face ceva nou din ceva vechi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce putem face dintr-o cutie veche de carton?', variante: [{ emoji: '🍎', nume: 'un măr' }, { emoji: '💧', nume: 'o picătură de apă' }, { emoji: '🏠', nume: 'o căsuță de joacă' }], corect: 2, indiciu: 'O colorăm și îi facem o ușă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Din ziarele vechi se fac banane!', corect: false, indiciu: 'Nu! Din hârtie veche se face hârtie nouă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Ce nu se pune la hârtie?', variante: [{ emoji: '🥫', nume: 'conserva' }, { emoji: '📰', nume: 'ziarul' }, { emoji: '📦', nume: 'cutia de carton' }, { emoji: '📄', nume: 'foaia de desen' }], corect: 0, indiciu: 'Ea e din metal, nu din hârtie.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte ziare vechi duceți la reciclat?', arata: '📰📰📰📰📰📰📰📰📰📰', raspuns: 10 },
      { fel: 'misca', emoji: '♻️', text: 'Sortăm împreună! Când spun „hârtie”, ridicați mâinile sus. Când spun „plastic”, puneți mâinile pe cap. Hârtie! Plastic! Hârtie! Plastic!' },
    ],
    // miercuri: păstrăm apa
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e robinetul?', variante: [{ emoji: '🚰', nume: 'robinetul' }, { emoji: '🚪', nume: 'ușa' }], corect: 0, indiciu: 'Din el curge apă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine are nevoie de apă?', variante: [{ emoji: '🧱', nume: 'cărămida' }, { emoji: '🌻', nume: 'floarea' }], corect: 1, indiciu: 'Fără apă, frunzele ei se usucă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum ajunge apa la robinet?', variante: [{ emoji: '🚚', nume: 'cu camionul' }, { emoji: '🎈', nume: 'cu baloanele' }, { emoji: '🚰', nume: 'prin țevi' }], corect: 2, indiciu: 'Vine de departe, pe sub pământ.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem cât ne spălăm pe dinți?', variante: [{ emoji: '🚰', nume: 'închidem robinetul' }, { emoji: '🌊', nume: 'lăsăm apa să curgă' }, { emoji: '🛁', nume: 'umplem cada' }], corect: 0, indiciu: 'Deschidem doar când clătim periuța.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Plantele beau limonadă, nu apă!', corect: false, indiciu: 'Nu! Plantele au nevoie de apă curată.' },
      { fel: 'alege', nivel: 3, intrebare: 'Unde e cea mai puțină apă?', variante: [{ emoji: '🛁', nume: 'o cadă plină' }, { emoji: '🌊', nume: 'un lac mare' }, { emoji: '🥛', nume: 'un pahar' }], corect: 2, indiciu: 'Îl țineți ușor într-o singură mână.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte picături cad din robinet?', arata: '💧💧💧', raspuns: 3 },
      { fel: 'misca', emoji: '🚰', text: 'Ne spălăm pe mâini! Deschideți robinetul: pss. Udați mâinile. Închideți robinetul! Săpuniți-vă bine, între degete. Acum deschideți și clătiți!' },
    ],
    // joi: plantăm un copac
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e copacul?', variante: [{ emoji: '🌳', nume: 'copacul' }, { emoji: '🌷', nume: 'floarea' }], corect: 0, indiciu: 'E înalt și are crengi.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce ne dă copacul vara, când e cald?', variante: [{ emoji: '❄️', nume: 'zăpadă' }, { emoji: '🌳', nume: 'umbră' }], corect: 1, indiciu: 'Stăm sub el când e soare tare.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește un copac tânăr și mic?', variante: [{ emoji: '🐣', nume: 'puiul' }, { emoji: '🌱', nume: 'puietul' }, { emoji: '🌰', nume: 'ghinda' }], corect: 1, indiciu: 'Seamănă cu cuvântul „pui”.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine își face cuib în crengile copacului?', variante: [{ emoji: '🐟', nume: 'peștele' }, { emoji: '🐄', nume: 'vaca' }, { emoji: '🐦', nume: 'pasărea' }], corect: 2, indiciu: 'Are aripi și cântă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Copacii ne dau aer bun de respirat.', corect: true, indiciu: 'Da! De aceea plantăm copaci.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce facem întâi când plantăm un copac?', variante: [{ emoji: '💧', nume: 'îl udăm' }, { emoji: '🕳️', nume: 'săpăm o groapă' }, { emoji: '🌳', nume: 'stăm la umbra lui' }], corect: 1, indiciu: 'Întâi facem loc pentru rădăcini.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți puieți a plantat grupa? Numărați!', arata: '🌱🌱🌱🌱🌱🌱🌱🌱', raspuns: 8 },
      { fel: 'misca', emoji: '🌳', text: 'Faceți-vă copaci! Stați drepți, cu picioarele ca rădăcinile. Ridicați brațele: crengi. Bate vântul: legănați-vă încet. Vine o pasăre: cip-cirip!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde punem paharul gol de iaurt?', variante: [{ emoji: '🗑️', nume: 'la coș' }, { emoji: '🌊', nume: 'în lac' }], corect: 0, indiciu: 'Așa natura rămâne curată.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine ne dă umbră și aer bun?', variante: [{ emoji: '🚗', nume: 'mașina' }, { emoji: '🌳', nume: 'copacul' }], corect: 1, indiciu: 'Are crengi, frunze și rădăcini.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce economisim când închidem robinetul?', variante: [{ emoji: '💧', nume: 'apa' }, { emoji: '🧸', nume: 'jucăriile' }, { emoji: '🍪', nume: 'biscuiții' }], corect: 0, indiciu: 'Ea curge din robinet.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum ajutăm natura?', variante: [{ emoji: '📢', nume: 'strigăm la păsări' }, { emoji: '🌊', nume: 'aruncăm pietre în lac' }, { emoji: '🌱', nume: 'plantăm un puiet' }], corect: 2, indiciu: 'Îl udăm și crește odată cu noi.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Când plantăm un copac, ajutăm natura.', corect: true, indiciu: 'Da! Copacul ne dă umbră și aer bun.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „c”, ca „copac”?', variante: [{ emoji: '🌷', nume: 'floarea' }, { emoji: '🗑️', nume: 'coșul' }, { emoji: '💧', nume: 'apa' }], corect: 1, indiciu: 'Spuneți încet: c-c-coșul.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți copaci a plantat grupa în parc?', arata: '🌳🌳🌳🌳🌳🌳', raspuns: 6 },
      { fel: 'misca', emoji: '🌍', text: 'Suntem prietenii naturii! Ridicați mâna dacă ați aruncat azi ceva la coș. Puneți mâna pe inimă și spuneți: „Ocrotim natura!”' },
    ],
  ],

  // ───────────────────────────── Animale din țări îndepărtate ─────────────────────────────
  'animale-departe': [
    // luni: elefantul și trompa
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e elefantul?', variante: [{ emoji: '🐭', nume: 'șoricelul' }, { emoji: '🐘', nume: 'elefantul' }], corect: 1, indiciu: 'E foarte mare, gri și are trompă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Elefantul e mare sau mic?', variante: [{ emoji: '🐘', nume: 'foarte mare' }, { emoji: '🐜', nume: 'mic ca o furnică' }], corect: 0, indiciu: 'E cel mai mare animal de pe uscat.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face elefantul cu trompa când e cald?', variante: [{ emoji: '🧣', nume: 'își pune fularul' }, { emoji: '💦', nume: 'se stropește cu apă' }, { emoji: '🎈', nume: 'umflă baloane' }], corect: 1, indiciu: 'Trage apă în trompă și și-o dă pe spate.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce este trompa elefantului?', variante: [{ emoji: '👂', nume: 'urechea' }, { emoji: '🦶', nume: 'piciorul' }, { emoji: '👃', nume: 'un nas lung' }], corect: 2, indiciu: 'Cu ea miroase și respiră.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Elefantul miroase florile cu trompa.', corect: true, indiciu: 'Da! Trompa e nasul lui lung.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care animal e cel mai mare?', variante: [{ emoji: '🐕', nume: 'câinele' }, { emoji: '🐈', nume: 'pisica' }, { emoji: '🐇', nume: 'iepurele' }, { emoji: '🐘', nume: 'elefantul' }], corect: 3, indiciu: 'Are trompă și urechi uriașe.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți elefanți merg la apă?', arata: '🐘🐘🐘🐘🐘', raspuns: 5 },
      { fel: 'misca', emoji: '🐘', text: 'Faceți-vă elefanți! Puneți un braț în fața nasului: trompa. Legănați trompa încet. Luați apă și stropiți-vă pe spate: fâș! Pășiți greu pe loc: bum, bum!' },
    ],
    // marți: girafa și gâtul lung
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e girafa?', variante: [{ emoji: '🦒', nume: 'girafa' }, { emoji: '🐘', nume: 'elefantul' }], corect: 0, indiciu: 'Are gâtul foarte lung și pete.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce mănâncă girafa?', variante: [{ emoji: '🐟', nume: 'pești' }, { emoji: '🍃', nume: 'frunze' }], corect: 1, indiciu: 'Le ia din vârful copacilor.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde trăiește girafa?', variante: [{ emoji: '🧊', nume: 'pe gheață' }, { emoji: '🌊', nume: 'în mare' }, { emoji: '🌾', nume: 'în savană' }], corect: 2, indiciu: 'E o câmpie mare, cu iarbă și copaci rari.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce apucă girafa frunzele?', variante: [{ emoji: '👅', nume: 'cu limba lungă' }, { emoji: '🧤', nume: 'cu mănușile' }, { emoji: '🥄', nume: 'cu lingura' }], corect: 0, indiciu: 'O scoate afară, lungă, lungă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Girafa are gâtul scurt, cât un nasture!', corect: false, indiciu: 'Nu! Girafa are gâtul foarte, foarte lung.' },
      { fel: 'alege', nivel: 3, intrebare: 'Cum bea girafa apă din lac?', variante: [{ emoji: '🥤', nume: 'cu un pai lung' }, { emoji: '🦒', nume: 'desface picioarele și se apleacă' }, { emoji: '🚿', nume: 'face duș' }], corect: 1, indiciu: 'Gâtul e lung, dar picioarele sunt și ele lungi.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte girafe sunt în savană? Numărați!', arata: '🦒🦒🦒🦒🦒🦒🦒🦒', raspuns: 8 },
      { fel: 'misca', emoji: '🦒', text: 'Faceți-vă girafe! Întindeți gâtul în sus, cât mai sus. Ridicați-vă pe vârfuri. Culegeți o frunză de sus cu mâna. Mmm! Acum coborâți încet.' },
    ],
    // miercuri: cămila și deșertul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e cămila?', variante: [{ emoji: '🐄', nume: 'vaca' }, { emoji: '🐪', nume: 'cămila' }], corect: 1, indiciu: 'Are o cocoașă mare pe spate.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce e mult în deșert?', variante: [{ emoji: '🏜️', nume: 'nisip' }, { emoji: '❄️', nume: 'zăpadă' }], corect: 0, indiciu: 'E galben și cald, ca la plajă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Câte cocoașe are o cămilă?', variante: [{ emoji: '🔟', nume: 'zece' }, { emoji: '🐫', nume: 'una sau două' }, { emoji: '💯', nume: 'o sută' }], corect: 1, indiciu: 'Sunt puține: le numărați pe degetele unei mâini.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face cămila când găsește apă?', variante: [{ emoji: '🏊', nume: 'înoată' }, { emoji: '😴', nume: 'adoarme' }, { emoji: '💧', nume: 'bea foarte mult' }], corect: 2, indiciu: 'Bea dintr-odată, ca să-i ajungă multe zile.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'În deșert facem oameni de zăpadă!', corect: false, indiciu: 'Nu! În deșert e cald și e mult nisip.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce poate sta cămila multe zile fără hrană?', variante: [{ emoji: '🐫', nume: 'folosește grăsimea din cocoașă' }, { emoji: '🎒', nume: 'are un rucsac' }, { emoji: '🍕', nume: 'comandă pizza' }], corect: 0, indiciu: 'Cocoașa e ca o cămară cu hrană.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte cămile merg prin deșert?', arata: '🐪🐪', raspuns: 2 },
      { fel: 'misca', emoji: '🐪', text: 'Faceți-vă cămile! Puneți mâinile pe spate: cocoașa. Mergeți încet pe loc, prin nisipul fierbinte. Ce cald e! Uite apă: beți mult, gl-gl-gl!' },
    ],
    // joi: pinguinul și frigul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Unde e pinguinul?', variante: [{ emoji: '🐧', nume: 'pinguinul' }, { emoji: '🐪', nume: 'cămila' }], corect: 0, indiciu: 'E alb cu negru și stă pe gheață.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde trăiesc mulți pinguini?', variante: [{ emoji: '🏜️', nume: 'în deșert' }, { emoji: '🧊', nume: 'pe gheață' }], corect: 1, indiciu: 'Acolo e foarte frig.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce îl ține de cald pe pinguin?', variante: [{ emoji: '🧥', nume: 'o haină de iarnă' }, { emoji: '🧣', nume: 'un fular' }, { emoji: '🐧', nume: 'penele dese' }], corect: 2, indiciu: 'Le are pe tot corpul, strânse una lângă alta.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce fac pinguinii când e foarte frig?', variante: [{ emoji: '🐧', nume: 'stau strânși unul lângă altul' }, { emoji: '✈️', nume: 'zboară spre soare' }, { emoji: '🍦', nume: 'mănâncă înghețată' }], corect: 0, indiciu: 'Așa se încălzesc unul pe altul.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Pinguinul are aripi, dar nu zboară.', corect: true, indiciu: 'Da! Cu aripile lui, el înoată.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Cine nu zboară?', variante: [{ emoji: '🐦', nume: 'pasărea' }, { emoji: '🐧', nume: 'pinguinul' }, { emoji: '🦋', nume: 'fluturele' }, { emoji: '🐝', nume: 'albina' }], corect: 1, indiciu: 'Are aripi, dar le folosește în apă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți pinguini stau strânși pe gheață?', arata: '🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧', raspuns: 10 },
      { fel: 'misca', emoji: '🐧', text: 'Faceți-vă pinguini! Lipiți brațele de corp și legănați-vă pe loc. E frig: tremurați, brrr! Acum înotați: dați din aripi, ca din vâsle!' },
    ],
    // vineri: recapitulare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine are gâtul cel mai lung?', variante: [{ emoji: '🐘', nume: 'elefantul' }, { emoji: '🦒', nume: 'girafa' }], corect: 1, indiciu: 'Ajunge la frunzele din vârful copacilor.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine trăiește în deșert?', variante: [{ emoji: '🐪', nume: 'cămila' }, { emoji: '🐧', nume: 'pinguinul' }], corect: 0, indiciu: 'Are cocoașă și îi place căldura.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce apucă elefantul iarba?', variante: [{ emoji: '🦶', nume: 'cu piciorul' }, { emoji: '👂', nume: 'cu urechea' }, { emoji: '🐘', nume: 'cu trompa' }], corect: 2, indiciu: 'E nasul lui cel lung.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine are cocoașă?', variante: [{ emoji: '🦒', nume: 'girafa' }, { emoji: '🐪', nume: 'cămila' }, { emoji: '🐘', nume: 'elefantul' }], corect: 1, indiciu: 'Trăiește în deșert și bea foarte mult.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Elefantul e mic și încape într-un buzunar!', corect: false, indiciu: 'Nu! Elefantul e cel mai mare animal de pe uscat.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește? Cine trăiește unde e frig?', variante: [{ emoji: '🐘', nume: 'elefantul' }, { emoji: '🦒', nume: 'girafa' }, { emoji: '🐪', nume: 'cămila' }, { emoji: '🐧', nume: 'pinguinul' }], corect: 3, indiciu: 'Ceilalți trăiesc în țări calde.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți elefanți se stropesc cu apă?', arata: '🐘🐘🐘🐘🐘🐘', raspuns: 6 },
      { fel: 'misca', emoji: '🌍', text: 'Călătorim departe, pe loc! Mergeți greu, ca elefantul. Întindeți gâtul, ca girafa. Pășiți încet, ca cămila. Legănați-vă ca pinguinul. Bravo, călători!' },
    ],
  ],
};
