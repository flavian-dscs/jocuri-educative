// 🎲 Jocul grupei: tema anuală „Când, cum și de ce se întâmplă?”. 8 întrebări pe zi, pe aceleași subiecte ca „Ideea zilei”.
// Le citește educatoarea; copiii răspund atingând imaginile, cu degetul mare sau cu o mișcare. Texte originale.
export const JOCURI = {
  // ───────────── Toamna (ideea-zilei-1.mjs) ─────────────
  'toamna': [
    // luni: frunzele (se îngălbenesc)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e frunza căzută din copac?', variante: [{ emoji: '🍂', nume: 'frunza uscată' }, { emoji: '🌸', nume: 'floarea' }], corect: 0, indiciu: 'E galbenă și foșnește sub picioare.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde stau frunzele, înainte să cadă?', variante: [{ emoji: '🌊', nume: 'în mare' }, { emoji: '🌳', nume: 'în copac' }], corect: 1, indiciu: 'Stau sus, pe crengi.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce culoare au frunzele vara?', variante: [{ emoji: '🔵', nume: 'albastre' }, { emoji: '🟢', nume: 'verzi' }, { emoji: '⚫', nume: 'negre' }], corect: 1, indiciu: 'Au culoarea ierbii din parc.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce fac frunzele toamna?', variante: [{ emoji: '🔔', nume: 'sună ca un clopoțel' }, { emoji: '🍦', nume: 'se fac înghețată' }, { emoji: '🍂', nume: 'se îngălbenesc' }], corect: 2, indiciu: 'Se fac galbene, apoi cad.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Toamna, frunzele se fac albastre ca cerul.', corect: false, indiciu: 'Se fac galbene, roșii și maro.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește cu toamna?', variante: [{ emoji: '🍂', nume: 'frunza uscată' }, { emoji: '🍁', nume: 'frunza roșie' }, { emoji: '⛄', nume: 'omul de zăpadă' }, { emoji: '🌰', nume: 'castana' }], corect: 2, indiciu: 'El vine iarna, când ninge.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte frunze au căzut? Numărați cu voce tare!', arata: '🍂🍂🍂🍂🍂', raspuns: 5 },
      { fel: 'misca', emoji: '🍂', text: 'Fiți frunze! Rotiți-vă încet pe loc și coborâți ușor jos.' },
    ],
    // marți: fructe și legume (recoltă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care sunt strugurii?', variante: [{ emoji: '🍐', nume: 'para' }, { emoji: '🍇', nume: 'strugurii' }], corect: 1, indiciu: 'Au multe boabe mici, într-un ciorchine.' },
      { fel: 'alege', nivel: 1, intrebare: 'Arătați para!', variante: [{ emoji: '🍐', nume: 'para' }, { emoji: '🍓', nume: 'căpșuna' }], corect: 0, indiciu: 'E galbenă-verzuie și are o codiță.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește culesul fructelor și legumelor?', variante: [{ emoji: '🎂', nume: 'ziua de naștere' }, { emoji: '🧺', nume: 'recolta' }, { emoji: '🎨', nume: 'pictura' }], corect: 1, indiciu: 'Punem în coș ce am cules.' },
      { fel: 'alege', nivel: 2, intrebare: 'Care dintre acestea crește în pământ?', variante: [{ emoji: '🍎', nume: 'mărul' }, { emoji: '🍐', nume: 'para' }, { emoji: '🥔', nume: 'cartoful' }], corect: 2, indiciu: 'Îl scoatem din pământ cu sapa.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Toamna culegem mere din pomi.', corect: true, indiciu: 'Merele se coc toamna și le culegem.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce a fost mărul la început, în pom?', variante: [{ emoji: '🌸', nume: 'o floare' }, { emoji: '🥚', nume: 'un ou' }, { emoji: '⭐', nume: 'o stea' }], corect: 0, indiciu: 'Primăvara, pomul era plin de ele.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte mere sunt în coș?', arata: '🍎🍎🍎🍎🍎🍎🍎', raspuns: 7 },
      { fel: 'misca', emoji: '🍎', text: 'Culegem mere! Întindeți mâinile sus și puneți-le ușor în coș.' },
    ],
    // miercuri: păsările călătoare
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e pasărea?', variante: [{ emoji: '🐦', nume: 'pasărea' }, { emoji: '🐟', nume: 'peștele' }], corect: 0, indiciu: 'Are aripi și zboară.' },
      { fel: 'alege', nivel: 1, intrebare: 'Pe unde zboară păsările?', variante: [{ emoji: '🌊', nume: 'prin apă' }, { emoji: '☁️', nume: 'pe cer' }], corect: 1, indiciu: 'Sus, printre nori.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce mănâncă rândunelele?', variante: [{ emoji: '🍦', nume: 'înghețată' }, { emoji: '🐞', nume: 'gâze mici' }, { emoji: '🍬', nume: 'bomboane' }], corect: 1, indiciu: 'Sunt mici și zboară prin aer.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum le spunem păsărilor care pleacă departe?', variante: [{ emoji: '🐔', nume: 'găini' }, { emoji: '🐧', nume: 'pinguini' }, { emoji: '🧳', nume: 'păsări călătoare' }], corect: 2, indiciu: 'Călătoresc departe, ca într-o vacanță lungă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Păsările zboară cu ajutorul aripilor.', corect: true, indiciu: 'Bat din aripi și zboară.' },
      { fel: 'alege', nivel: 3, intrebare: 'Cine nu poate zbura?', variante: [{ emoji: '🦅', nume: 'vulturul' }, { emoji: '🐦', nume: 'vrabia' }, { emoji: '🐌', nume: 'melcul' }, { emoji: '🦋', nume: 'fluturele' }], corect: 2, indiciu: 'Merge încet și are o căsuță în spate.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte păsări zboară în stol?', arata: '🐦🐦🐦🐦🐦🐦', raspuns: 6 },
      { fel: 'misca', emoji: '🐦', text: 'Fiți rândunele! Bateți din aripi pe loc, tot mai repede.' },
    ],
    // joi: haine groase (căldură)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e fularul?', variante: [{ emoji: '🧦', nume: 'șoseta' }, { emoji: '🧣', nume: 'fularul' }], corect: 1, indiciu: 'E lung și îl punem la gât.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce puneți pe mâini când e frig?', variante: [{ emoji: '🧤', nume: 'mănușile' }, { emoji: '👓', nume: 'ochelarii' }], corect: 0, indiciu: 'Au câte un loc pentru fiecare deget.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ține de cald gâtul?', variante: [{ emoji: '🧣', nume: 'fularul' }, { emoji: '🎀', nume: 'fundița' }, { emoji: '🕶️', nume: 'ochelarii de soare' }], corect: 0, indiciu: 'E lung, moale și se înfășoară.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face haina groasă?', variante: [{ emoji: '💡', nume: 'face lumină' }, { emoji: '🎵', nume: 'cântă' }, { emoji: '🧥', nume: 'ține căldura' }], corect: 2, indiciu: 'Ține căldura lângă corpul tău.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Când e frig, ieșim afară în costum de baie.', corect: false, indiciu: 'Pe frig ne punem haina groasă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul «c», ca «căciula»?', variante: [{ emoji: '🧤', nume: 'mănușa' }, { emoji: '👔', nume: 'cămașa' }, { emoji: '🧣', nume: 'fularul' }], corect: 1, indiciu: 'Ascultați: c-c-căciula, c-c-cămașa.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte fulare sunt în cuier?', arata: '🧣🧣🧣', raspuns: 3 },
      { fel: 'misca', emoji: '🧥', text: 'Prefaceți-vă că vă îmbrăcați: geaca, fularul, căciula, mănușile!' },
    ],
    // vineri: recapitulare (natura se pregătește de iarnă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce cade din copaci toamna?', variante: [{ emoji: '🍬', nume: 'bomboanele' }, { emoji: '🍂', nume: 'frunzele' }], corect: 1, indiciu: 'Sunt galbene și foșnesc.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce îmbrăcăm toamna, când e răcoare?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '👙', nume: 'costumul de baie' }], corect: 0, indiciu: 'Are mâneci lungi și ține de cald.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se coace toamna?', variante: [{ emoji: '🧸', nume: 'ursulețul' }, { emoji: '🧊', nume: 'cubul de gheață' }, { emoji: '🍇', nume: 'strugurii' }], corect: 2, indiciu: 'Se mănâncă și au multe boabe.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine pleacă toamna spre țări calde?', variante: [{ emoji: '🐌', nume: 'melcul' }, { emoji: '🐦', nume: 'rândunica' }, { emoji: '🐟', nume: 'peștele' }], corect: 1, indiciu: 'Are aripi și zboară departe.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Toamna, frunzele urcă înapoi în copac.', corect: false, indiciu: 'Frunzele cad jos, nu urcă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce anotimp vine după toamnă?', variante: [{ emoji: '🌷', nume: 'primăvara' }, { emoji: '⛄', nume: 'iarna' }, { emoji: '🏖️', nume: 'vara' }], corect: 1, indiciu: 'Vine frigul și ninge.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte castane ați adunat?', arata: '🌰🌰🌰🌰🌰🌰🌰🌰', raspuns: 8 },
      { fel: 'misca', emoji: '🍂', text: 'Bate vântul de toamnă! Legănați brațele încet, ca niște crengi.' },
    ],
  ],

  // ───────────── Apa (ideea-zilei-1.mjs) ─────────────
  'apa': [
    // luni: plantele beau apă (rădăcină)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e floarea?', variante: [{ emoji: '🐞', nume: 'gărgărița' }, { emoji: '🌻', nume: 'floarea-soarelui' }], corect: 1, indiciu: 'E mare și galbenă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde stă ascunsă rădăcina?', variante: [{ emoji: '🌱', nume: 'în pământ' }, { emoji: '☁️', nume: 'în nori' }], corect: 0, indiciu: 'Stă jos, sub plantă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce bea planta apă?', variante: [{ emoji: '👄', nume: 'cu gura' }, { emoji: '👃', nume: 'cu nasul' }, { emoji: '🌱', nume: 'cu rădăcina' }], corect: 2, indiciu: 'Stă în pământ și trage apa.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde turnăm apa, când udăm floarea?', variante: [{ emoji: '🌸', nume: 'pe petale' }, { emoji: '🌱', nume: 'în pământ' }, { emoji: '🍃', nume: 'pe frunze' }], corect: 1, indiciu: 'Acolo o găsește rădăcina.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Plantele au nevoie de apă, ca și noi.', corect: true, indiciu: 'Fără apă, floarea se lasă în jos.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce are floarea frunzele lăsate în jos?', variante: [{ emoji: '🎵', nume: 'ascultă muzică' }, { emoji: '💧', nume: 'îi e sete' }, { emoji: '🎈', nume: 'vrea un balon' }], corect: 1, indiciu: 'Udă-o și se îndreaptă iar.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte flori sunt în ghiveci?', arata: '🌷🌷🌷', raspuns: 3 },
      { fel: 'misca', emoji: '🌱', text: 'Fiți semințe mici, ghemuite. Pic, pic, apă! Creșteți încet, până sus!' },
    ],
    // marți: ploaia (abur)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e norul de ploaie?', variante: [{ emoji: '☀️', nume: 'soarele' }, { emoji: '🌧️', nume: 'norul cu ploaie' }], corect: 1, indiciu: 'Din el cad picături.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce cade din nori când plouă?', variante: [{ emoji: '💧', nume: 'picături de apă' }, { emoji: '🍬', nume: 'bomboane' }], corect: 0, indiciu: 'Sunt ude: pic, pic!' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește apa caldă care urcă ușor?', variante: [{ emoji: '🧊', nume: 'gheața' }, { emoji: '🌫️', nume: 'aburul' }, { emoji: '🧱', nume: 'cărămida' }], corect: 1, indiciu: 'Îl vezi pe oglinda de la baie.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce încălzește apa din bălți și râuri?', variante: [{ emoji: '🌙', nume: 'luna' }, { emoji: '🧊', nume: 'gheața' }, { emoji: '☀️', nume: 'soarele' }], corect: 2, indiciu: 'Strălucește sus, pe cer, ziua.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Când plouă, din nori cad mere.', corect: false, indiciu: 'Din nori cad picături de apă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Picăturile din nor se fac grele. Ce urmează?', variante: [{ emoji: '🌙', nume: 'vine noaptea' }, { emoji: '🌧️', nume: 'plouă' }, { emoji: '🍂', nume: 'cad frunzele' }], corect: 1, indiciu: 'Pic, pic! Picăturile cad pe pământ.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte picături au căzut pe geam?', arata: '💧💧💧💧', raspuns: 4 },
      { fel: 'misca', emoji: '🌧️', text: 'Faceți ploaia cu degetele pe genunchi: pic, pic, tot mai repede!' },
    ],
    // miercuri: apa și săpunul (spumă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e săpunul?', variante: [{ emoji: '🧀', nume: 'brânza' }, { emoji: '🧼', nume: 'săpunul' }], corect: 1, indiciu: 'Face spumă pe mâini.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce curge din robinet?', variante: [{ emoji: '💧', nume: 'apa' }, { emoji: '🥛', nume: 'laptele' }], corect: 0, indiciu: 'Cu ea ne spălăm pe mâini.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face săpunul pe mâinile ude?', variante: [{ emoji: '🍫', nume: 'ciocolată' }, { emoji: '🎶', nume: 'cântece' }, { emoji: '🧽', nume: 'multă spumă' }], corect: 2, indiciu: 'E albă și pufoasă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Când ne spălăm pe mâini?', variante: [{ emoji: '😴', nume: 'în timp ce dormim' }, { emoji: '🍽️', nume: 'înainte să mâncăm' }, { emoji: '📺', nume: 'la televizor' }], corect: 1, indiciu: 'Înainte să ne așezăm la masă.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Microbii sunt atât de mici, că nu-i vedem.', corect: true, indiciu: 'Sunt prea mici pentru ochii noștri.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu ne trebuie la spălatul pe mâini?', variante: [{ emoji: '🧼', nume: 'săpunul' }, { emoji: '🧦', nume: 'șoseta' }, { emoji: '💧', nume: 'apa' }], corect: 1, indiciu: 'Pe aceasta o punem în picior.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte săpunuri sunt pe raft?', arata: '🧼🧼🧼🧼🧼🧼🧼🧼🧼', raspuns: 9 },
      { fel: 'misca', emoji: '🧼', text: 'Spălați-vă pe mâini de joacă! Frecați palmele și numărați până la zece!' },
    ],
    // joi: peștii (branhii)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e peștele?', variante: [{ emoji: '🐈', nume: 'pisica' }, { emoji: '🐟', nume: 'peștele' }], corect: 1, indiciu: 'Are solzi și înoată.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde înoată peștișorul din casă?', variante: [{ emoji: '🐠', nume: 'în acvariu' }, { emoji: '🛏️', nume: 'în pat' }], corect: 0, indiciu: 'E o cutie de sticlă, plină cu apă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce ia peștele aerul din apă?', variante: [{ emoji: '👃', nume: 'cu nasul' }, { emoji: '🐟', nume: 'cu branhiile' }, { emoji: '👂', nume: 'cu urechile' }], corect: 1, indiciu: 'Le are în părțile capului.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine mai trăiește în apă?', variante: [{ emoji: '🐄', nume: 'vaca' }, { emoji: '🐓', nume: 'cocoșul' }, { emoji: '🐙', nume: 'caracatița' }], corect: 2, indiciu: 'Are opt brațe lungi.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Peștele merge pe picioare prin pădure.', corect: false, indiciu: 'Peștele nu are picioare, el înoată.' },
      { fel: 'alege', nivel: 3, intrebare: 'Cine este cel mai mare din mare?', variante: [{ emoji: '🐟', nume: 'peștișorul' }, { emoji: '🐳', nume: 'balena' }, { emoji: '🦀', nume: 'crabul' }, { emoji: '🐚', nume: 'scoica' }], corect: 1, indiciu: 'E uriașă și scoate apă pe spate.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți pești înoată în acvariu?', arata: '🐟🐟🐟🐟🐟', raspuns: 5 },
      { fel: 'misca', emoji: '🐟', text: 'Fiți pești! Faceți gura rotundă și înotați cu mâinile, pe loc.' },
    ],
    // vineri: recapitulare (plantele, animalele și oamenii au nevoie de apă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce bem când ne e sete?', variante: [{ emoji: '🍪', nume: 'un biscuit' }, { emoji: '💧', nume: 'apa' }], corect: 1, indiciu: 'Curge din robinet.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care e umbrela?', variante: [{ emoji: '☂️', nume: 'umbrela' }, { emoji: '🎈', nume: 'balonul' }], corect: 0, indiciu: 'Ne ține uscați când plouă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine bea apă prin rădăcini?', variante: [{ emoji: '🐈', nume: 'pisica' }, { emoji: '🌻', nume: 'floarea' }, { emoji: '🐟', nume: 'peștele' }], corect: 1, indiciu: 'Crește în pământ și o udăm.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde se adună picăturile de apă, sus?', variante: [{ emoji: '🌳', nume: 'în copaci' }, { emoji: '🏠', nume: 'în case' }, { emoji: '☁️', nume: 'în nori' }], corect: 2, indiciu: 'Plutesc pe cer, albi sau gri.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Plantele, animalele și oamenii au nevoie de apă.', corect: true, indiciu: 'Toți avem nevoie de apă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Cine nu trăiește în apă?', variante: [{ emoji: '🐿️', nume: 'veverița' }, { emoji: '🐟', nume: 'peștele' }, { emoji: '🐙', nume: 'caracatița' }, { emoji: '🦀', nume: 'crabul' }], corect: 0, indiciu: 'Sare prin copaci și strânge alune.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte picături de ploaie numărați?', arata: '💧💧💧💧💧💧💧💧💧💧', raspuns: 10 },
      { fel: 'misca', emoji: '💧', text: 'Ridicați-vă pe vârfuri, apoi coborâți încet, ca picăturile de ploaie!' },
    ],
  ],

  // ───────────── Iarna (ideea-zilei-2.mjs) ─────────────
  'iarna': [
    // luni: de ce e frig (anotimp)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care imagine arată iarna?', variante: [{ emoji: '🌻', nume: 'vara' }, { emoji: '❄️', nume: 'iarna' }], corect: 1, indiciu: 'Iarna cad fulgi de zăpadă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce simțim afară, iarna?', variante: [{ emoji: '🥶', nume: 'frigul' }, { emoji: '🥵', nume: 'căldura mare' }], corect: 0, indiciu: 'Brrr! Ne îngheață nasul.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce anotimp vine după iarnă?', variante: [{ emoji: '🍂', nume: 'toamna' }, { emoji: '🌷', nume: 'primăvara' }, { emoji: '🏖️', nume: 'vara' }], corect: 1, indiciu: 'Atunci apar primele flori.' },
      { fel: 'alege', nivel: 2, intrebare: 'Iarna, unde stă soarele pe cer?', variante: [{ emoji: '⬆️', nume: 'mai sus' }, { emoji: '🌊', nume: 'în mare' }, { emoji: '⬇️', nume: 'mai jos' }], corect: 2, indiciu: 'Iarna, soarele nu urcă prea sus.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Iarna mergem la plajă în costum de baie.', corect: false, indiciu: 'Iarna e frig și ninge.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care e anotimpul cel mai rece?', variante: [{ emoji: '🌷', nume: 'primăvara' }, { emoji: '🏖️', nume: 'vara' }, { emoji: '🍂', nume: 'toamna' }, { emoji: '❄️', nume: 'iarna' }], corect: 3, indiciu: 'Atunci ninge și apa îngheață.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câți oameni de zăpadă vedeți?', arata: '⛄⛄', raspuns: 2 },
      { fel: 'misca', emoji: '🥶', text: 'Brrr, ce frig! Tremurați puțin, apoi frecați-vă palmele, să vă încălziți.' },
    ],
    // marți: zăpada (fulg)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e fulgul de zăpadă?', variante: [{ emoji: '❄️', nume: 'fulgul' }, { emoji: '🍁', nume: 'frunza' }], corect: 0, indiciu: 'E alb, mic și rece.' },
      { fel: 'alege', nivel: 1, intrebare: 'De unde cad fulgii?', variante: [{ emoji: '🛁', nume: 'din cadă' }, { emoji: '☁️', nume: 'din nori' }], corect: 1, indiciu: 'Cad de sus, de pe cer.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se întâmplă cu fulgul pe palma caldă?', variante: [{ emoji: '🎈', nume: 'se umflă' }, { emoji: '🍬', nume: 'se face bomboană' }, { emoji: '💧', nume: 'se topește' }], corect: 2, indiciu: 'Se face o picătură de apă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce ne jucăm iarna, în zăpadă?', variante: [{ emoji: '🛷', nume: 'sania' }, { emoji: '⛱️', nume: 'umbrela de plajă' }, { emoji: '🩰', nume: 'papucii de balet' }], corect: 0, indiciu: 'Alunecă la vale, pe zăpadă.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Zăpada e rece, pentru că e apă înghețată.', corect: true, indiciu: 'Zăpada e ca gheața din congelator.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul «f», ca «fulgul»?', variante: [{ emoji: '🧤', nume: 'mănușa' }, { emoji: '⛄', nume: 'omul de zăpadă' }, { emoji: '🧣', nume: 'fularul' }], corect: 2, indiciu: 'Ascultați: f-f-fulg, f-f-fular.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte sănii sunt pe deal?', arata: '🛷🛷🛷🛷🛷🛷', raspuns: 6 },
      { fel: 'misca', emoji: '❄️', text: 'Ninge! Mișcați degetele prin aer, de sus până jos, încet.' },
    ],
    // miercuri: îmbrăcați în straturi (strat)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e geaca groasă?', variante: [{ emoji: '👕', nume: 'tricoul' }, { emoji: '🧥', nume: 'geaca' }], corect: 1, indiciu: 'Are mâneci lungi și ține de cald.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce încălțăm pe zăpadă?', variante: [{ emoji: '👢', nume: 'cizmele' }, { emoji: '🩰', nume: 'papucii de balet' }], corect: 0, indiciu: 'Sunt înalte și calde.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce punem primul, sub toate hainele?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '🎽', nume: 'maieul' }, { emoji: '🧣', nume: 'fularul' }], corect: 1, indiciu: 'Stă lângă piele, sub bluză.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce rămâne cald între straturi?', variante: [{ emoji: '🧊', nume: 'gheața' }, { emoji: '🍦', nume: 'înghețata' }, { emoji: '💨', nume: 'aerul' }], corect: 2, indiciu: 'Nu se vede, dar e peste tot.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Iarna, ne punem mănușile în picioare.', corect: false, indiciu: 'Mănușile se pun pe mâini.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce îmbrăcăm ultima, peste toate?', variante: [{ emoji: '🧥', nume: 'geaca' }, { emoji: '🎽', nume: 'maieul' }, { emoji: '👚', nume: 'bluza' }], corect: 0, indiciu: 'E cea mai groasă și stă deasupra.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte cizme sunt la ușă?', arata: '👢👢👢👢👢👢👢', raspuns: 7 },
      { fel: 'misca', emoji: '🧥', text: 'Ne îmbrăcăm în straturi! Prefaceți-vă: maieul, bluza, geaca. Gata!' },
    ],
    // joi: zăpada se topește
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce se topește la soare?', variante: [{ emoji: '🏠', nume: 'casa' }, { emoji: '⛄', nume: 'omul de zăpadă' }], corect: 1, indiciu: 'E făcut din zăpadă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde se topește mai repede zăpada?', variante: [{ emoji: '☀️', nume: 'la soare' }, { emoji: '🌳', nume: 'la umbră' }], corect: 0, indiciu: 'Acolo e mai cald.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se mai topește când e cald?', variante: [{ emoji: '🍞', nume: 'pâinea' }, { emoji: '🍦', nume: 'înghețata' }, { emoji: '🧸', nume: 'ursulețul' }], corect: 1, indiciu: 'E rece și dulce.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde se duce apa din zăpadă?', variante: [{ emoji: '🌱', nume: 'în pământ' }, { emoji: '🌙', nume: 'pe lună' }, { emoji: '🎒', nume: 'în ghiozdan' }], corect: 0, indiciu: 'Udă rădăcinile plantelor.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Un cub de gheață, la soare, se face apă.', corect: true, indiciu: 'Gheața se topește la căldură.' },
      { fel: 'alege', nivel: 3, intrebare: 'Omul de zăpadă stă la soare. Ce se întâmplă?', variante: [{ emoji: '🎈', nume: 'se umflă ca un balon' }, { emoji: '🎶', nume: 'începe să cânte' }, { emoji: '💧', nume: 'se topește' }], corect: 2, indiciu: 'Se face tot mai mic.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte cuburi de gheață sunt în bol?', arata: '🧊🧊🧊🧊', raspuns: 4 },
      { fel: 'misca', emoji: '⛄', text: 'Fiți oameni de zăpadă! Stați drepți, apoi topiți-vă încet până jos.' },
    ],
    // vineri: recapitulare (iarna e frig și ninge, dar ne îmbrăcăm gros și ne jucăm)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e sania?', variante: [{ emoji: '🚲', nume: 'bicicleta' }, { emoji: '🛷', nume: 'sania' }], corect: 1, indiciu: 'Alunecă pe zăpadă.' },
      { fel: 'alege', nivel: 1, intrebare: 'Din ce e făcut omul de zăpadă?', variante: [{ emoji: '❄️', nume: 'din zăpadă' }, { emoji: '🍫', nume: 'din ciocolată' }], corect: 0, indiciu: 'E alb și rece.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce putem face iarna, afară?', variante: [{ emoji: '🌷', nume: 'culegem lalele' }, { emoji: '⛄', nume: 'un om de zăpadă' }, { emoji: '🍉', nume: 'culegem pepeni' }], corect: 1, indiciu: 'Rostogolim bulgări mari de zăpadă.' },
      { fel: 'alege', nivel: 2, intrebare: 'De ce ne punem căciula și mănușile?', variante: [{ emoji: '🧤', nume: 'ca să ne fie cald' }, { emoji: '🎈', nume: 'ca să zburăm' }, { emoji: '🎵', nume: 'ca să cântăm' }], corect: 0, indiciu: 'Hainele țin căldura lângă noi.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Iarna, omul de zăpadă face plajă la soare.', corect: false, indiciu: 'La soare, omul de zăpadă se topește!' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește cu iarna?', variante: [{ emoji: '❄️', nume: 'fulgul' }, { emoji: '🛷', nume: 'sania' }, { emoji: '🍉', nume: 'pepenele' }, { emoji: '🧣', nume: 'fularul' }], corect: 2, indiciu: 'Îl mâncăm vara, când e cald.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte perechi de mănuși se usucă?', arata: '🧤🧤🧤🧤🧤🧤🧤🧤', raspuns: 8 },
      { fel: 'misca', emoji: '⛄', text: 'Faceți de joacă un om de zăpadă: trei bulgări, unul peste altul!' },
    ],
  ],

  // ───────────── Primăvara (ideea-zilei-3.mjs) ─────────────
  'primavara': [
    // luni: primăvara se încălzește
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care imagine arată primăvara?', variante: [{ emoji: '⛄', nume: 'iarna' }, { emoji: '🌷', nume: 'primăvara' }], corect: 1, indiciu: 'Primăvara apar florile.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cum e soarele pe obraz, primăvara?', variante: [{ emoji: '🌞', nume: 'cald' }, { emoji: '🧊', nume: 'rece ca gheața' }], corect: 0, indiciu: 'Ne încălzește ușor.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se întâmplă primăvara cu zăpada?', variante: [{ emoji: '❄️', nume: 'crește mare' }, { emoji: '💧', nume: 'se topește' }, { emoji: '🍬', nume: 'se face dulce' }], corect: 1, indiciu: 'Se face apă, la căldură.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce se face mai lungă primăvara?', variante: [{ emoji: '🌙', nume: 'noaptea' }, { emoji: '🧦', nume: 'șoseta' }, { emoji: '☀️', nume: 'ziua' }], corect: 2, indiciu: 'Soarele stă mai mult pe cer.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Primăvara e mai cald decât iarna.', corect: true, indiciu: 'Soarele încălzește mai tare primăvara.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce anotimp urmează după primăvară?', variante: [{ emoji: '❄️', nume: 'iarna' }, { emoji: '🏖️', nume: 'vara' }, { emoji: '🍂', nume: 'toamna' }], corect: 1, indiciu: 'E cel mai cald anotimp, cu vacanța mare.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câți sori zâmbesc pe cer?', arata: '🌞', raspuns: 1 },
      { fel: 'misca', emoji: '🌞', text: 'Întindeți-vă spre soare, ca florile: pe vârfuri, sus, sus!' },
    ],
    // marți: mugurii și florile (mugur)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e floarea?', variante: [{ emoji: '🌷', nume: 'laleaua' }, { emoji: '🍄', nume: 'ciuperca' }], corect: 0, indiciu: 'Are petale colorate.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde cresc mugurii?', variante: [{ emoji: '🚗', nume: 'pe mașină' }, { emoji: '🌳', nume: 'pe crengi' }], corect: 1, indiciu: 'Cresc pe copaci.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce seamănă un mugur?', variante: [{ emoji: '🎁', nume: 'un pachețel' }, { emoji: '🚂', nume: 'un tren' }, { emoji: '🏠', nume: 'o casă' }], corect: 0, indiciu: 'E strâns bine, cu ceva ascuns înăuntru.' },
      { fel: 'alege', nivel: 2, intrebare: 'Care e o floare de primăvară?', variante: [{ emoji: '⛄', nume: 'omul de zăpadă' }, { emoji: '🌸', nume: 'floarea de cireș' }, { emoji: '🍂', nume: 'frunza uscată' }], corect: 1, indiciu: 'E roz și crește pe pom.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Mugurii cresc în frigider, lângă lapte.', corect: false, indiciu: 'Mugurii cresc pe crengile copacilor.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul «m», ca «mugurul»?', variante: [{ emoji: '🐝', nume: 'albina' }, { emoji: '🌷', nume: 'laleaua' }, { emoji: '🍎', nume: 'mărul' }], corect: 2, indiciu: 'Ascultați: m-m-mugur, m-m-măr.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte lalele au înflorit?', arata: '🌷🌷🌷🌷🌷', raspuns: 5 },
      { fel: 'misca', emoji: '🌸', text: 'Fiți muguri! Strângeți-vă ghem, apoi deschideți-vă încet, ca o floare.' },
    ],
    // miercuri: păsările se întorc (barză)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Cine zboară pe cer?', variante: [{ emoji: '🐢', nume: 'broasca țestoasă' }, { emoji: '🐦', nume: 'pasărea' }], corect: 1, indiciu: 'Are aripi și pene.' },
      { fel: 'alege', nivel: 1, intrebare: 'Cine cântă primăvara în copaci?', variante: [{ emoji: '🐦', nume: 'păsările' }, { emoji: '🐄', nume: 'vaca' }], corect: 0, indiciu: 'Fac cip-cirip!' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce găsim primăvara în cuibul păsării?', variante: [{ emoji: '🥚', nume: 'ouă' }, { emoji: '🎂', nume: 'un tort' }, { emoji: '⛄', nume: 'un om de zăpadă' }], corect: 0, indiciu: 'Din ele ies puișori.' },
      { fel: 'alege', nivel: 2, intrebare: 'De ce se întorc păsările primăvara?', variante: [{ emoji: '❄️', nume: 'vor zăpadă' }, { emoji: '🎉', nume: 'e o petrecere' }, { emoji: '🐞', nume: 'găsesc iar hrană' }], corect: 2, indiciu: 'Când e cald, apar gâzele.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Barza și rândunica se întorc primăvara la noi.', corect: true, indiciu: 'Vin înapoi când se face cald.' },
      { fel: 'alege', nivel: 3, intrebare: 'Mai întâi e oul. Ce urmează?', variante: [{ emoji: '🐦', nume: 'pasărea mare' }, { emoji: '🐣', nume: 'puiul mic' }, { emoji: '🌷', nume: 'o lalea' }], corect: 1, indiciu: 'Din ou iese întâi un pui mic.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câți pui galbeni vedeți?', arata: '🐥🐥🐥🐥🐥🐥🐥', raspuns: 7 },
      { fel: 'misca', emoji: '🐦', text: 'Stați într-un picior, ca barza! Numărăm împreună până la zece.' },
    ],
    // joi: ploaia și curcubeul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e curcubeul?', variante: [{ emoji: '🌈', nume: 'curcubeul' }, { emoji: '⭐', nume: 'steaua' }], corect: 0, indiciu: 'E un arc cu multe culori.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce încălțăm când plouă?', variante: [{ emoji: '👡', nume: 'sandalele' }, { emoji: '👢', nume: 'cizmele de cauciuc' }], corect: 1, indiciu: 'Sunt înalte și nu lasă apa.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face ploaia de primăvară?', variante: [{ emoji: '🍰', nume: 'coace prăjituri' }, { emoji: '🎨', nume: 'pictează casele' }, { emoji: '🌱', nume: 'udă florile' }], corect: 2, indiciu: 'Plantele beau apa ei.' },
      { fel: 'alege', nivel: 2, intrebare: 'Unde vedem curcubeul?', variante: [{ emoji: '👟', nume: 'în pantof' }, { emoji: '🌤️', nume: 'pe cer' }, { emoji: '🛏️', nume: 'sub pat' }], corect: 1, indiciu: 'Sus, după ploaie, când iese soarele.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Curcubeul are o singură culoare: gri.', corect: false, indiciu: 'Curcubeul are multe culori frumoase.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce culoare nu e în curcubeu?', variante: [{ emoji: '🔴', nume: 'roșu' }, { emoji: '⚫', nume: 'negru' }, { emoji: '🟢', nume: 'verde' }, { emoji: '🔵', nume: 'albastru' }], corect: 1, indiciu: 'Curcubeul e luminos, nu întunecat.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte umbrele vedeți în parc?', arata: '☔☔☔☔☔☔', raspuns: 6 },
      { fel: 'misca', emoji: '🌈', text: 'Desenați în aer un curcubeu mare, cu tot brațul! Acum cu celălalt!' },
    ],
    // vineri: recapitulare (mai cald, cresc flori, se întorc păsările)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e albina?', variante: [{ emoji: '🐝', nume: 'albina' }, { emoji: '🐜', nume: 'furnica' }], corect: 0, indiciu: 'Zboară la flori și face bzzz.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce apare pe cer după ploaie cu soare?', variante: [{ emoji: '🌙', nume: 'luna' }, { emoji: '🌈', nume: 'curcubeul' }], corect: 1, indiciu: 'Are multe culori.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine se întoarce primăvara de departe?', variante: [{ emoji: '🐌', nume: 'melcul' }, { emoji: '🐟', nume: 'peștele' }, { emoji: '🐦', nume: 'rândunica' }], corect: 2, indiciu: 'Zboară drum lung, lung.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce fac copacii primăvara?', variante: [{ emoji: '🍃', nume: 'fac frunze noi' }, { emoji: '🍂', nume: 'își pierd frunzele' }, { emoji: '❄️', nume: 'se acoperă de zăpadă' }], corect: 0, indiciu: 'Mugurii se deschid.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Primăvara, ziua e mai lungă decât iarna.', corect: true, indiciu: 'Soarele stă mai mult pe cer.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se potrivește cu primăvara?', variante: [{ emoji: '🌷', nume: 'laleaua' }, { emoji: '🐝', nume: 'albina' }, { emoji: '🛷', nume: 'sania' }, { emoji: '🌱', nume: 'firul de iarbă' }], corect: 2, indiciu: 'Ne trebuie iarna, pe zăpadă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte albine zboară la flori?', arata: '🐝🐝🐝🐝🐝🐝🐝🐝🐝🐝', raspuns: 10 },
      { fel: 'misca', emoji: '🐝', text: 'Fiți albine! Bâzâiți încet și fluturați brațele pe loc: bzzz!' },
    ],
  ],

  // ───────────── Ziua și noaptea (ideea-zilei-3.mjs) ─────────────
  'cerul': [
    // luni: zi și noapte (planetă)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e Pământul?', variante: [{ emoji: '🌍', nume: 'Pământul' }, { emoji: '⚽', nume: 'mingea' }], corect: 0, indiciu: 'E albastru și verde, cu mări și țări.' },
      { fel: 'alege', nivel: 1, intrebare: 'Când e întuneric afară?', variante: [{ emoji: '🌞', nume: 'ziua' }, { emoji: '🌙', nume: 'noaptea' }], corect: 1, indiciu: 'Atunci se vede luna.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce formă are Pământul?', variante: [{ emoji: '🔺', nume: 'un triunghi' }, { emoji: '⚽', nume: 'rotund ca mingea' }, { emoji: '🟦', nume: 'un pătrat' }], corect: 1, indiciu: 'E o planetă mare și rotundă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face Pământul tot timpul?', variante: [{ emoji: '🐸', nume: 'sare ca broasca' }, { emoji: '🛑', nume: 'stă nemișcat' }, { emoji: '🌀', nume: 'se rotește' }], corect: 2, indiciu: 'Se învârte ca un titirez.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Când la noi e noapte, la alți copii e zi.', corect: true, indiciu: 'Partea cealaltă a Pământului e spre soare.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce vine după seară?', variante: [{ emoji: '🌞', nume: 'prânzul' }, { emoji: '🌅', nume: 'dimineața' }, { emoji: '🌙', nume: 'noaptea' }], corect: 2, indiciu: 'Seara se face întuneric, apoi dormim.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte lanterne vedeți?', arata: '🔦🔦🔦', raspuns: 3 },
      { fel: 'misca', emoji: '🌍', text: 'Rotiți-vă încet pe loc, ca Pământul. Unu, doi, trei, stop!' },
    ],
    // marți: soarele (raze)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e soarele?', variante: [{ emoji: '🍊', nume: 'portocala' }, { emoji: '🌞', nume: 'soarele' }], corect: 1, indiciu: 'Strălucește sus, pe cer.' },
      { fel: 'alege', nivel: 1, intrebare: 'Unde e mai cald?', variante: [{ emoji: '☀️', nume: 'la soare' }, { emoji: '🌳', nume: 'la umbră' }], corect: 0, indiciu: 'Acolo te încălzesc razele.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce crește cu ajutorul soarelui?', variante: [{ emoji: '🧱', nume: 'cărămida' }, { emoji: '🌻', nume: 'floarea-soarelui' }, { emoji: '🚗', nume: 'mașina' }], corect: 1, indiciu: 'E o plantă cu petale galbene.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește lumina care vine de la soare?', variante: [{ emoji: '🌊', nume: 'valurile' }, { emoji: '🍂', nume: 'frunzele' }, { emoji: '☀️', nume: 'razele' }], corect: 2, indiciu: 'Pornesc din soare și ajung la noi.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Soarele e rece ca înghețata.', corect: false, indiciu: 'Soarele e foarte fierbinte.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce e cel mai mare?', variante: [{ emoji: '🌞', nume: 'soarele' }, { emoji: '🌍', nume: 'Pământul' }, { emoji: '⚽', nume: 'mingea' }, { emoji: '🏠', nume: 'casa' }], corect: 0, indiciu: 'Pare mic, pentru că e foarte departe.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte flori galbene privesc spre soare?', arata: '🌻🌻🌻🌻', raspuns: 4 },
      { fel: 'misca', emoji: '🌞', text: 'Faceți razele soarelui: deschideți brațele larg, apoi strângeți-le iar!' },
    ],
    // miercuri: luna pe cer (lună plină)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e luna?', variante: [{ emoji: '🍌', nume: 'banana' }, { emoji: '🌙', nume: 'luna' }], corect: 1, indiciu: 'Se vede noaptea, pe cer.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care e luna plină?', variante: [{ emoji: '🌕', nume: 'luna plină' }, { emoji: '🌙', nume: 'luna subțire' }], corect: 0, indiciu: 'E rotundă de tot.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce e făcută luna?', variante: [{ emoji: '🧀', nume: 'din cașcaval' }, { emoji: '⛰️', nume: 'din piatră' }, { emoji: '☁️', nume: 'din vată' }], corect: 1, indiciu: 'E tare, ca un munte.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face luna în jurul Pământului?', variante: [{ emoji: '😴', nume: 'doarme' }, { emoji: '🎵', nume: 'cântă' }, { emoji: '🌀', nume: 'se învârte' }], corect: 2, indiciu: 'Merge încet, în cerc, pe lângă noi.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Luna se aprinde seara, de la un întrerupător.', corect: false, indiciu: 'Luna e luminată de soare.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce formă nu are luna niciodată?', variante: [{ emoji: '🌕', nume: 'rotundă' }, { emoji: '🌙', nume: 'ca o banană' }, { emoji: '🌗', nume: 'jumătate' }, { emoji: '🔺', nume: 'triunghi' }], corect: 3, indiciu: 'Luna e rotundă, ca o minge.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte luni pline vedeți pe tablă?', arata: '🌕🌕🌕🌕🌕🌕🌕🌕', raspuns: 8 },
      { fel: 'misca', emoji: '🌙', text: 'Faceți cu brațele o lună plină, rotundă, apoi una subțire!' },
    ],
    // joi: stelele departe (stea)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e steaua?', variante: [{ emoji: '⭐', nume: 'steaua' }, { emoji: '🌸', nume: 'floarea' }], corect: 0, indiciu: 'Sclipește pe cer, noaptea.' },
      { fel: 'alege', nivel: 1, intrebare: 'Când vedem stelele?', variante: [{ emoji: '🌞', nume: 'ziua' }, { emoji: '🌙', nume: 'noaptea' }], corect: 1, indiciu: 'Când e întuneric afară.' },
      { fel: 'alege', nivel: 2, intrebare: 'Care e steaua cea mai apropiată de noi?', variante: [{ emoji: '🌙', nume: 'luna' }, { emoji: '☀️', nume: 'soarele' }, { emoji: '🌍', nume: 'Pământul' }], corect: 1, indiciu: 'Ne încălzește ziua.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce fac stelele pe cer?', variante: [{ emoji: '🎶', nume: 'cântă' }, { emoji: '🌧️', nume: 'plouă' }, { emoji: '✨', nume: 'sclipesc' }], corect: 2, indiciu: 'Strălucesc ca niște luminițe.' },
      { fel: 'adevarat', nivel: 2, afirmatie: 'Și soarele nostru este o stea.', corect: true, indiciu: 'E steaua cea mai apropiată de noi.' },
      { fel: 'alege', nivel: 3, intrebare: 'De ce nu vedem stelele ziua?', variante: [{ emoji: '☀️', nume: 'soarele luminează prea tare' }, { emoji: '😴', nume: 'stelele dorm' }, { emoji: '🧳', nume: 'stelele pleacă în vacanță' }], corect: 0, indiciu: 'Lumina soarelui le acoperă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte stele sclipesc pe cer?', arata: '⭐⭐⭐⭐⭐⭐⭐⭐⭐', raspuns: 9 },
      { fel: 'misca', emoji: '⭐', text: 'Fiți stele: brațele și picioarele larg! Acum ghem! Iar stea!' },
    ],
    // vineri: recapitulare (ziua soarele, noaptea luna și stelele)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Arătați ziua!', variante: [{ emoji: '🌞', nume: 'ziua' }, { emoji: '🌙', nume: 'noaptea' }], corect: 0, indiciu: 'Ziua e soare și lumină.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care e Pământul nostru?', variante: [{ emoji: '🍊', nume: 'portocala' }, { emoji: '🌍', nume: 'Pământul' }], corect: 1, indiciu: 'Are mări albastre și pământ verde.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine are lumina lui?', variante: [{ emoji: '☀️', nume: 'soarele' }, { emoji: '🌙', nume: 'luna' }, { emoji: '🌍', nume: 'Pământul' }], corect: 0, indiciu: 'El luminează și luna.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce vedem noaptea, pe cerul senin?', variante: [{ emoji: '🌈', nume: 'curcubeul' }, { emoji: '🌞', nume: 'soarele' }, { emoji: '⭐', nume: 'stelele' }], corect: 2, indiciu: 'Sunt multe și sclipesc.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Noaptea, soarele se duce să doarmă în pat.', corect: false, indiciu: 'Pământul se rotește, iar soarele strălucește mereu.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu se vede pe cer?', variante: [{ emoji: '⭐', nume: 'steaua' }, { emoji: '🌻', nume: 'floarea' }, { emoji: '🌙', nume: 'luna' }, { emoji: '☀️', nume: 'soarele' }], corect: 1, indiciu: 'Ea crește în grădină.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte rachete zboară spre lună?', arata: '🚀🚀🚀🚀🚀', raspuns: 5 },
      { fel: 'misca', emoji: '🌙', text: 'Când spun «ziua», săriți pe loc! Când spun «noaptea», ghemuiți-vă!' },
    ],
  ],

  // ───────────── Cum e vremea? (ideea-zilei-5.mjs) ─────────────
  'vremea': [
    // luni: soare și nori (înnorat)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e norul?', variante: [{ emoji: '🌞', nume: 'soarele' }, { emoji: '☁️', nume: 'norul' }], corect: 1, indiciu: 'E pufos și plutește pe cer.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce se ascunde după nori?', variante: [{ emoji: '🌞', nume: 'soarele' }, { emoji: '🐟', nume: 'peștele' }], corect: 0, indiciu: 'E sus, pe cer, și strălucește.' },
      { fel: 'alege', nivel: 2, intrebare: 'Din ce sunt făcuți norii?', variante: [{ emoji: '🍭', nume: 'din acadele' }, { emoji: '💧', nume: 'din picături de apă' }, { emoji: '🧱', nume: 'din cărămizi' }], corect: 1, indiciu: 'Din ei cade ploaia.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine mută norii pe cer?', variante: [{ emoji: '🐌', nume: 'melcul' }, { emoji: '🚗', nume: 'mașina' }, { emoji: '💨', nume: 'vântul' }], corect: 2, indiciu: 'Bate și suflă: fâș!' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Când e înnorat, soarele pleacă în vacanță.', corect: false, indiciu: 'Soarele e tot acolo, deasupra norilor.' },
      { fel: 'alege', nivel: 3, intrebare: 'Vin nori groși și gri. Ce poate urma?', variante: [{ emoji: '🌧️', nume: 'ploaia' }, { emoji: '🍦', nume: 'o ploaie de înghețată' }, { emoji: '🎈', nume: 'o ploaie de baloane' }], corect: 0, indiciu: 'Norii gri sunt plini de picături.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câți nori ascund soarele?', arata: '⛅⛅⛅⛅', raspuns: 4 },
      { fel: 'misca', emoji: '☁️', text: 'Fiți nori! Pluțiți încet pe loc, cu brațele moi, ca vata.' },
    ],
    // marți: vântul (adiere)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce imagine arată vântul?', variante: [{ emoji: '💨', nume: 'vântul' }, { emoji: '🌈', nume: 'curcubeul' }], corect: 0, indiciu: 'Suflă: fâș!' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce zboară sus când bate vântul?', variante: [{ emoji: '🪁', nume: 'zmeul' }, { emoji: '🐘', nume: 'elefantul' }], corect: 0, indiciu: 'E o jucărie ușoară, legată cu o sfoară.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum se numește un vânt slab și blând?', variante: [{ emoji: '🧊', nume: 'gheața' }, { emoji: '🍃', nume: 'adierea' }, { emoji: '⛄', nume: 'ninsoarea' }], corect: 1, indiciu: 'Mișcă ușor frunzele.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum știm că bate vântul?', variante: [{ emoji: '🌙', nume: 'apare luna' }, { emoji: '🎂', nume: 'se face tortul' }, { emoji: '🍂', nume: 'frunzele se mișcă' }], corect: 2, indiciu: 'Vedem ce mișcă vântul.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Vântul nu se vede, dar îl simțim.', corect: true, indiciu: 'Îl simțim pe obraz și în păr.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul «v», ca «vântul»?', variante: [{ emoji: '🐈', nume: 'pisica' }, { emoji: '🐄', nume: 'vaca' }, { emoji: '🐑', nume: 'oaia' }], corect: 1, indiciu: 'Ascultați: v-v-vânt, v-v-vacă.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte frunze duce vântul?', arata: '🍃🍃🍃🍃🍃🍃🍃', raspuns: 7 },
      { fel: 'misca', emoji: '💨', text: 'Fiți copaci în vânt! Legănați-vă încet, apoi mai tare.' },
    ],
    // miercuri: termometrul
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e termometrul?', variante: [{ emoji: '🖍️', nume: 'creionul' }, { emoji: '🌡️', nume: 'termometrul' }], corect: 1, indiciu: 'Ne arată dacă e cald sau frig.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce simțim vara, la soare?', variante: [{ emoji: '🥵', nume: 'căldura' }, { emoji: '🥶', nume: 'frigul' }], corect: 0, indiciu: 'Vara e cel mai cald.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face lichidul din termometru când e cald?', variante: [{ emoji: '⬇️', nume: 'coboară' }, { emoji: '🍦', nume: 'se face înghețată' }, { emoji: '⬆️', nume: 'urcă' }], corect: 2, indiciu: 'Se ridică în tub.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce face lichidul din termometru când e frig?', variante: [{ emoji: '⬇️', nume: 'coboară' }, { emoji: '⬆️', nume: 'urcă' }, { emoji: '🎈', nume: 'zboară' }], corect: 0, indiciu: 'Merge în jos, în tub.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Termometrul ne spune ce mâncăm la prânz.', corect: false, indiciu: 'Termometrul arată dacă e cald sau frig.' },
      { fel: 'alege', nivel: 3, intrebare: 'Unde e cel mai frig?', variante: [{ emoji: '🏖️', nume: 'la plajă' }, { emoji: '🧊', nume: 'în congelator' }, { emoji: '🛁', nume: 'în cada caldă' }, { emoji: '🍲', nume: 'în supa caldă' }], corect: 1, indiciu: 'Acolo ținem gheața.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte înghețate s-au topit la căldură?', arata: '🍦🍦🍦', raspuns: 3 },
      { fel: 'misca', emoji: '🌡️', text: 'Fiți termometre! La «cald», urcați mâinile sus. La «frig», coborâți-le!' },
    ],
    // joi: ne pregătim pentru vreme (pelerină)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Ce purtăm pe soare puternic?', variante: [{ emoji: '🧢', nume: 'șapca' }, { emoji: '🧤', nume: 'mănușile' }], corect: 0, indiciu: 'Ne apără capul de soare.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce ne punem când e frig și vânt?', variante: [{ emoji: '👙', nume: 'costumul de baie' }, { emoji: '🧥', nume: 'geaca' }], corect: 1, indiciu: 'E groasă și ține de cald.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce facem întâi, înainte să ieșim afară?', variante: [{ emoji: '😴', nume: 'ne culcăm' }, { emoji: '👀', nume: 'ne uităm cum e vremea' }, { emoji: '🎈', nume: 'umflăm baloane' }], corect: 1, indiciu: 'Privim pe fereastră.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ninge afară. Ce încălțăm?', variante: [{ emoji: '👢', nume: 'cizmele' }, { emoji: '👡', nume: 'sandalele' }, { emoji: '🩰', nume: 'papucii de balet' }], corect: 0, indiciu: 'Sunt înalte și calde.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Pe ploaie, pelerina ne ține uscați.', corect: true, indiciu: 'Apa alunecă pe pelerină.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu ne trebuie pe zăpadă?', variante: [{ emoji: '🧤', nume: 'mănușile' }, { emoji: '🧣', nume: 'fularul' }, { emoji: '⛱️', nume: 'umbrela de plajă' }, { emoji: '👢', nume: 'cizmele' }], corect: 2, indiciu: 'O luăm vara, la mare.' },
      { fel: 'numara', nivel: 2, intrebare: 'Câte șepci sunt în cuier?', arata: '🧢🧢🧢🧢🧢🧢', raspuns: 6 },
      { fel: 'misca', emoji: '☔', text: 'La «plouă», deschideți umbrela! La «soare», puneți șapca!' },
    ],
    // vineri: recapitulare (vremea se schimbă mereu)
    [
      { fel: 'alege', nivel: 1, intrebare: 'Care e ploaia?', variante: [{ emoji: '🌞', nume: 'soarele' }, { emoji: '🌧️', nume: 'ploaia' }], corect: 1, indiciu: 'Din nor cad picături.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce bate și nu se vede?', variante: [{ emoji: '💨', nume: 'vântul' }, { emoji: '🐶', nume: 'cățelul' }], corect: 0, indiciu: 'Mișcă frunzele și norii.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce ne arată dacă e cald sau frig?', variante: [{ emoji: '⏰', nume: 'ceasul' }, { emoji: '🌡️', nume: 'termometrul' }, { emoji: '📚', nume: 'cartea' }], corect: 1, indiciu: 'Are un lichid care urcă și coboară.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cine ascunde soarele?', variante: [{ emoji: '☁️', nume: 'norii' }, { emoji: '🐦', nume: 'păsările' }, { emoji: '🎈', nume: 'baloanele' }], corect: 0, indiciu: 'Sunt mulți, groși și gri.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Azi plouă cu bomboane colorate.', corect: false, indiciu: 'Ploaia e apă, nu bomboane.' },
      { fel: 'alege', nivel: 3, intrebare: 'Ce nu e despre vreme?', variante: [{ emoji: '🌧️', nume: 'ploaia' }, { emoji: '💨', nume: 'vântul' }, { emoji: '🧸', nume: 'ursulețul' }, { emoji: '⛅', nume: 'norii' }], corect: 2, indiciu: 'E o jucărie.' },
      { fel: 'numara', nivel: 3, intrebare: 'Câte umbrele închise sunt la ușă?', arata: '🌂🌂🌂🌂🌂🌂🌂🌂', raspuns: 8 },
      { fel: 'misca', emoji: '🌦️', text: 'Vremea se schimbă! Soare: zâmbiți. Ploaie: ghemuiți-vă. Vânt: legănați-vă!' },
    ],
  ],
};
