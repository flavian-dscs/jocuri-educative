// 🗓️ Zilele de sărbătoare la grădiniță (G3) și activitatea de sezon pentru cei mici, acasă (/mici): pachete scurte
// (2–3 zile) de intercalat în anul grupei, fără să se sară peste vreo săptămână tematică. Fiecare: ideea fiecărei zile,
// 8 întrebări în forma Jocului grupei, o sortare în coșuri, o activitate de arte; Mărțișorul are și o poveste scurtă,
// cu 4 cartonașe de pus în ordine. Le citește educatoarea (fără voce). Texte originale, fără sărbători religioase.
// Forma întrebărilor: public/js/mici/continut/jocuri-grupa-*.mjs (alege / adevarat / numara / misca).
import './pachete.js';

const S = globalThis.SKOOL_SEZON;
const v = (emoji, nume) => ({ emoji, nume });

export const GRADINITA = {
  // ───────────────────────────── 🌸 Mărțișorul (3 zile, complet) ─────────────────────────────
  martisor: {
    zile: [
      { emoji: '🌱', titlu: 'Vine primăvara', idee: 'Iarna pleacă, primăvara vine: ghiocelul răsare prin zăpadă, iar păsările se întorc acasă.',
        ce_facem: 'Ne uităm pe fereastră (sau ieșim în curte) și căutăm semnele primăverii: muguri, ghiocei, păsări, soare mai cald. Jucăm sortarea „De primăvară sau de iarnă?”.' },
      { emoji: '🧶', titlu: 'Firul alb și firul roșu', idee: 'Mărțișorul are un șnur alb și roșu și o floricică: îl facem cu mâinile noastre.',
        ce_facem: 'Citim povestea „Mira și ghiocelul”, punem cartonașele în ordine, apoi facem mărțișorul grupei (activitatea de arte).' },
      { emoji: '🎁', titlu: 'Dăruim mărțișorul', idee: 'Pe 1 Martie dăruim mărțișorul cuiva drag și îi urăm „O primăvară frumoasă!”.',
        ce_facem: 'Jucăm Jocul grupei, cântăm un cântec de primăvară și ducem acasă mărțișorul făcut de noi.' },
    ],
    intrebari: [
      { fel: 'alege', nivel: 1, intrebare: 'Ce culori are șnurul mărțișorului?', variante: [v('🤍❤️', 'alb și roșu'), v('💚💛', 'verde și galben')], corect: 0, indiciu: 'Un fir ca zăpada și unul ca o căpșună.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care floare răsare prima, prin zăpadă?', variante: [v('🌻', 'floarea-soarelui'), v('🌱', 'ghiocelul')], corect: 1, indiciu: 'Are o floare mică și albă, ca un clopoțel.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce pasăre se întoarce primăvara din țările calde?', variante: [v('🐧', 'pinguinul'), v('🐦', 'rândunica'), v('🦉', 'bufnița')], corect: 1, indiciu: 'Își face cuibul sub streașina casei.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Primăvara se topește zăpada.', corect: true, indiciu: 'Soarele încălzește și zăpada se face apă.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cui dăruim mărțișorul?', variante: [v('👩', 'mamei'), v('🪨', 'unei pietre'), v('🧦', 'unei șosete')], corect: 0, indiciu: 'Îl dăruim oamenilor dragi.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte flori vedeți?', arata: '🌷🌷🌷🌷', raspuns: 4 },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „m”, ca „mărțișor”?', variante: [v('🍎', 'mărul'), v('🐱', 'pisica'), v('☀️', 'soarele')], corect: 0, indiciu: 'Spuneți încet: mmm-ărul.' },
      { fel: 'misca', emoji: '🐻', text: 'Ursul s-a trezit din somnul de iarnă! Întindeți-vă încet, căscați ca un urs și ieșiți din bârlog, pas cu pas. Acum vă uitați la soare și zâmbiți!' },
    ],
    sorteaza: { intrebare: 'Ce e de primăvară și ce e de iarnă?', cosuri: [
      ['🌷 primăvara', '🌱 ghiocelul', '🐦 rândunica', '🌸 pomul înflorit', '🐝 albina', '🦋 fluturele'],
      ['⛄ iarna', '❄️ fulgul de nea', '🛷 sania', '🧤 mănușile', '🧣 fularul', '🎿 schiurile'],
    ] },
    poveste: {
      titlu: 'Mira și ghiocelul',
      text: [
        'Într-o dimineață de sfârșit de februarie, Mira a văzut ceva mic și alb lângă gardul grădiniței. Zăpada se topise puțin, iar dintre picături ieșea un ghiocel. „Bună dimineața, primăvară!”, a șoptit Mira.',
        'Acasă, bunica a scos din sertar două ghemuri: unul alb și unul roșu. „Hai să facem un mărțișor”, i-a spus. Mira a ținut firele, bunica le-a răsucit, iar la capăt au legat o floricică de hârtie, colorată de Mira.',
        'Pe 1 Martie, Mira i-a prins mamei mărțișorul în piept. „O primăvară frumoasă!”, i-a urat. Mama a zâmbit atât de tare, că parcă s-a făcut mai cald în toată casa.',
        'Peste câteva săptămâni, caisul din curte a înflorit. Mira și mama au agățat mărțișorul de o crenguță, ca să aducă flori și fructe. Iar ghiocelul de lângă gard? Avea acum încă trei frați.',
      ],
      ordoneaza: { intrebare: 'Ce s-a întâmplat întâi în poveste?', pasi: ['🌱 Mira vede un ghiocel lângă gard.', '🧶 Mira și bunica fac un mărțișor.', '🎁 Mira îi dăruiește mamei mărțișorul.', '🌸 Mărțișorul ajunge pe ramura caisului înflorit.'] },
      intrebari: ['Ce a văzut Mira lângă gard?', 'Ce culori aveau firele bunicii?', 'Ce i-a urat Mira mamei?', 'Unde au pus la urmă mărțișorul?'],
    },
    arte: {
      titlu: 'Mărțișorul grupei',
      materiale: 'cartonașe cu contur de floare (sau trifoi), creioane colorate sau acuarele, ață albă și roșie tăiată bucăți de 20 cm, lipici, bandă adezivă, foarfece cu vârf rotunjit (doar la grupa mare)',
      pasi: ['Copiii colorează floricica (la grupa mică, educatoarea a decupat-o dinainte).', 'Răsucim împreună firul alb cu cel roșu: un copil ține capetele, altul învârte.', 'Legăm sau lipim floricica la capătul șnurului.', 'Fiecare își duce mărțișorul acasă și îl dăruiește cuiva drag.'],
    },
  },

  // ───────────────────────────── 🇷🇴 1 Decembrie ─────────────────────────────
  '1-decembrie': {
    zile: [
      { emoji: '🇷🇴', titlu: 'Țara noastră', idee: 'Trăim în România. Steagul nostru are trei culori: albastru, galben și roșu.', ce_facem: 'Privim steagul, numim culorile, căutăm în sală lucruri albastre, galbene și roșii (sortarea).' },
      { emoji: '💃', titlu: 'Hora prieteniei', idee: 'De ziua țării ne prindem de mâini în horă și ne bucurăm împreună.', ce_facem: 'Facem o horă, cântăm un cântec despre țară și facem „Steagul din palme” (activitatea de arte).' },
    ],
    intrebari: [
      { fel: 'alege', nivel: 1, intrebare: 'Care este steagul României?', variante: [v('🇷🇴', 'steagul României'), v('🇮🇹', 'alt steag')], corect: 0, indiciu: 'Albastru, galben și roșu.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce culoare este la mijlocul steagului nostru?', variante: [v('🟨', 'galben'), v('🟩', 'verde')], corect: 0, indiciu: 'Culoarea soarelui.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum dansăm hora?', variante: [v('🫱', 'ținându-ne de mâini, în cerc'), v('🏃', 'fugind fiecare singur'), v('🛌', 'stând în pat')], corect: 0, indiciu: 'Toți împreună, mână în mână.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Steagul României are trei culori.', corect: true, indiciu: 'Albastru, galben, roșu: trei.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte steagulețe vedeți?', arata: '🇷🇴🇷🇴🇷🇴', raspuns: 3 },
      { fel: 'alege', nivel: 2, intrebare: 'Ce bluză cu flori cusute purtăm la serbare?', variante: [v('👚', 'ia'), v('🩱', 'costumul de baie'), v('🧥', 'geaca de ploaie')], corect: 0, indiciu: 'E bluza din portul popular.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „r”, ca „România”?', variante: [v('🦆', 'rața'), v('🐱', 'pisica'), v('🐶', 'cățelul')], corect: 0, indiciu: 'Rrr-ața.' },
      { fel: 'misca', emoji: '🇷🇴', text: 'Fluturăm steagulețe închipuite: sus, jos, la dreapta, la stânga! Acum facem o horă mică pe loc: un pas la dreapta, un pas la stânga și bătem din palme de trei ori.' },
    ],
    sorteaza: { intrebare: 'Ce e albastru, ce e galben sau ce e roșu?', cosuri: [
      ['🟦 albastru', '💧 picătura', '🫐 afinele', '🐳 balena', '👖 blugii'],
      ['🟨 galben', '🌻 floarea-soarelui', '🍋 lămâia', '🐥 puiul', '🧀 cașcavalul'],
      ['🟥 roșu', '🍎 mărul', '🍓 căpșuna', '🍅 roșia', '🐞 buburuza'],
    ] },
    arte: { titlu: 'Steagul din palme', materiale: 'o foaie mare, acuarele sau tempera albastră, galbenă și roșie, șervețele umede', pasi: ['Împărțim foaia în trei coloane.', 'Fiecare copil își pune palma pictată într-o coloană: albastru, galben, roșu.', 'Agățăm steagul grupei la intrare.'] },
  },

  // ───────────────────────────── 🤝 24 Ianuarie ─────────────────────────────
  '24-ianuarie': {
    zile: [
      { emoji: '🤝', titlu: 'Mână în mână', idee: 'Când ne ținem de mână și ne ajutăm, suntem uniți. Demult, pe 24 ianuarie, două țări s-au unit într-una.', ce_facem: 'Vorbim despre prietenie, jucăm sortarea „Ce ne face prieteni?”.' },
      { emoji: '💃', titlu: 'Hora Unirii', idee: 'Facem o horă mare: în horă e loc pentru toți.', ce_facem: 'Învățăm pașii horei, jucăm Jocul grupei și facem „Hora de hârtie”.' },
    ],
    intrebari: [
      { fel: 'alege', nivel: 1, intrebare: 'Ce facem în horă?', variante: [v('🫱', 'ne ținem de mâini'), v('😠', 'ne certăm')], corect: 0, indiciu: 'Mână în mână.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce formă are hora?', variante: [v('⭕', 'cerc'), v('🔺', 'triunghi')], corect: 0, indiciu: 'Stăm toți în jur, ca o roată.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Împreună reușim mai ușor.', corect: true, indiciu: 'Unirea face puterea!' },
      { fel: 'alege', nivel: 2, intrebare: 'Un prieten a căzut. Ce facem?', variante: [v('🤝', 'îl ajutăm să se ridice'), v('😂', 'râdem'), v('🏃', 'fugim')], corect: 0, indiciu: 'Prietenii se ajută.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câți copii sunt în horă?', arata: '🧒🧒🧒🧒🧒', raspuns: 5 },
      { fel: 'alege', nivel: 2, intrebare: 'Cu câte mâini ne prindem în horă?', variante: [v('✌️', 'cu două'), v('☝️', 'cu una'), v('🖐️', 'cu cinci')], corect: 0, indiciu: 'O mână la stânga, una la dreapta.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „h”, ca „horă”?', variante: [v('🐹', 'hamsterul'), v('🐻', 'ursul'), v('🦊', 'vulpea')], corect: 0, indiciu: 'Hhh-amsterul.' },
      { fel: 'misca', emoji: '💃', text: 'Ne prindem de mâini: trei pași la dreapta, trei pași la stânga, apoi toți spre mijloc, cu mâinile sus: „Hei!” Și înapoi, încet, încet.' },
    ],
    sorteaza: { intrebare: 'Ce ne face prieteni și ce ne supără?', cosuri: [
      ['😊 ne face prieteni', '🤝 dăm mâna', '🧸 împărțim jucăriile', '🫂 ne îmbrățișăm', '🎁 facem o surpriză'],
      ['😢 ne supără', '📢 țipăm la altul', '🧱 stricăm turnul altuia', '🙅 nu primim pe nimeni la joc', '🙉 nu ascultăm'],
    ] },
    arte: { titlu: 'Hora de hârtie', materiale: 'benzi lungi de hârtie îndoite ca un acordeon, conturul unui copil cu mâinile întinse, creioane colorate, foarfece cu vârf rotunjit (grupa mare)', pasi: ['Educatoarea (sau copiii de la grupa mare) decupează conturul prin toate straturile.', 'Desfacem banda: apare un șir de copii care se țin de mână.', 'Fiecare copil colorează unul; lipim capetele și iese o horă.'] },
  },

  // ───────────────────────────── 💐 8 Martie ─────────────────────────────
  '8-martie': {
    zile: [
      { emoji: '💌', titlu: 'O felicitare pentru mama', idee: 'Le spunem mamelor și bunicilor cât de dragi ne sunt: facem o felicitare cu flori.', ce_facem: 'Facem „Felicitarea cu lalele” și ne gândim ce vrem să-i spunem celei căreia o dăruim.' },
      { emoji: '💐', titlu: 'Flori și fapte bune', idee: 'Cel mai frumos dar e o faptă bună: ajutăm acasă și spunem „mulțumesc”.', ce_facem: 'Jucăm sortarea „Ce o bucură?” și Jocul grupei.' },
    ],
    intrebari: [
      { fel: 'alege', nivel: 1, intrebare: 'Ce dăruim mamei pe 8 Martie?', variante: [v('💐', 'un buchet de flori'), v('🪨', 'o piatră')], corect: 0, indiciu: 'Flori de primăvară.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce desenăm pe felicitare?', variante: [v('🌷', 'o floare'), v('🗑️', 'un coș de gunoi')], corect: 0, indiciu: 'Ceva frumos și colorat.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Când ne ajută cineva, spunem „mulțumesc”.', corect: true, indiciu: 'Mulțumim mereu.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cum ajutăm acasă?', variante: [v('🧸', 'strângem jucăriile'), v('🖍️', 'desenăm pe perete'), v('📢', 'țipăm')], corect: 0, indiciu: 'Fiecare lucru la locul lui.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte lalele are buchetul?', arata: '🌷🌷🌷🌷🌷', raspuns: 5 },
      { fel: 'alege', nivel: 2, intrebare: 'Unde punem florile, ca să nu se ofilească?', variante: [v('🏺', 'în vază, cu apă'), v('🧦', 'într-o șosetă'), v('📦', 'într-o cutie închisă')], corect: 0, indiciu: 'Florile beau apă.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „f”, ca „floare”?', variante: [v('🦋', 'fluturele'), v('🐝', 'albina'), v('🐞', 'buburuza')], corect: 0, indiciu: 'Fff-luturele.' },
      { fel: 'misca', emoji: '🌷', text: 'Suntem flori: ne ghemuim mici, mici, ca o sămânță. Soarele încălzește… creștem încet și ne deschidem petalele, cu brațele sus! Ne legănăm în vânt.' },
    ],
    sorteaza: { intrebare: 'Ce o bucură și ce o supără?', cosuri: [
      ['👍 o bucură', '🙏 spunem „mulțumesc”', '🧸 strângem jucăriile', '💌 îi facem o felicitare', '🫂 o îmbrățișăm'],
      ['👎 o supără', '📢 țipăm', '👕 aruncăm hainele pe jos', '🙉 nu ascultăm', '🚪 trântim ușa'],
    ] },
    arte: { titlu: 'Felicitarea cu lalele', materiale: 'carton colorat îndoit în două, acuarele, creioane verzi', pasi: ['Cu degetul înmuiat în culoare, copiii pun trei amprente: petalele lalelei.', 'Trag cu creionul verde tulpina și frunzele.', 'Educatoarea scrie înăuntru urarea pe care o spune copilul.'] },
  },

  // ───────────────────────────── 🌍 Ziua Pământului ─────────────────────────────
  'ziua-pamantului': {
    zile: [
      { emoji: '🌍', titlu: 'Planeta noastră', idee: 'Trăim pe Pământ, casa noastră a tuturor: oameni, animale și plante.', ce_facem: 'Privim globul pământesc: albastrul e apa, verdele e uscatul. Facem „Pământul din hârtie”.' },
      { emoji: '♻️', titlu: 'Mici ajutoare ale naturii', idee: 'Avem grijă de Pământ: aruncăm gunoiul la coș, închidem robinetul și udăm plantele.', ce_facem: 'Jucăm sortarea „Bine sau rău pentru natură?”, punem în ordine cum crește un copac și plantăm o sămânță în ghiveci.' },
    ],
    intrebari: [
      { fel: 'alege', nivel: 1, intrebare: 'Unde aruncăm hârtia?', variante: [v('🗑️', 'la coș'), v('🌳', 'sub copac')], corect: 0, indiciu: 'Gunoiul are locul lui.' },
      { fel: 'alege', nivel: 1, intrebare: 'Care este planeta noastră?', variante: [v('🌍', 'Pământul'), v('🌙', 'Luna')], corect: 0, indiciu: 'Are apă albastră și pământ verde.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Lăsăm apa să curgă cât ne spălăm pe dinți.', corect: false, indiciu: 'Închidem robinetul: așa economisim apa.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce plantăm ca să avem aer curat?', variante: [v('🌳', 'un copac'), v('🧱', 'o cărămidă'), v('🥤', 'un pahar')], corect: 0, indiciu: 'Are frunze verzi.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte sticle duceți la reciclat?', arata: '🍾🍾🍾', raspuns: 3 },
      { fel: 'alege', nivel: 2, intrebare: 'Cine locuiește în pădure?', variante: [v('🦔', 'ariciul'), v('🐠', 'peștișorul'), v('🐄', 'vaca')], corect: 0, indiciu: 'Are țepi și doarme iarna.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „p”, ca „Pământ”?', variante: [v('🐧', 'pinguinul'), v('🦁', 'leul'), v('🐮', 'vaca')], corect: 0, indiciu: 'Ppp-inguinul.' },
      { fel: 'misca', emoji: '🌳', text: 'Suntem copaci: picioarele sunt rădăcini, brațele sunt crengi. Bate vântul: ne legănăm ușor. Plouă: ne scuturăm frunzele. Iese soarele: ne întindem spre el!' },
    ],
    sorteaza: { intrebare: 'Ce e bine pentru natură și ce nu?', cosuri: [
      ['💚 bine pentru natură', '🚲 mergem cu bicicleta', '🌱 plantăm flori', '🗑️ gunoiul la coș', '💧 închidem robinetul'],
      ['💔 rău pentru natură', '🚯 gunoi aruncat pe jos', '💡 lumina lăsată aprinsă', '🥤 pahare aruncate în iarbă', '🌼 florile rupte'],
    ] },
    ordoneaza: { intrebare: 'Cum crește un copac?', pasi: ['🌰 Punem o sămânță în pământ.', '💧 O udăm.', '🌱 Iese o plantă mică.', '🌳 Crește un copac mare.'] },
    arte: { titlu: 'Pământul din hârtie', materiale: 'un cerc mare de carton, bucăți de hârtie albastră și verde, lipici', pasi: ['Copiii rup hârtia în bucăți mici (bun pentru degete!).', 'Lipesc albastru pentru apă și verde pentru uscat.', 'Scriem pe margine ce facem noi pentru Pământ.'] },
  },

  // ───────────────────────────── 🎈 1 Iunie ─────────────────────────────
  '1-iunie': {
    zile: [
      { emoji: '🎈', titlu: 'Ziua noastră', idee: 'E ziua tuturor copiilor: ne jucăm, râdem și ne bucurăm împreună.', ce_facem: 'Fiecare spune ce îi place să se joace; facem „Baloanele grupei”.' },
      { emoji: '🖍️', titlu: 'Jocurile copilăriei', idee: 'Ne jucăm ca bunicii: șotron, coarda, de-a v-ați ascunselea.', ce_facem: 'Desenăm un șotron cu creta în curte, jucăm sortarea „Afară sau în casă?” și Jocul grupei.' },
    ],
    intrebari: [
      { fel: 'alege', nivel: 1, intrebare: 'Ce umflăm de Ziua Copilului?', variante: [v('🎈', 'baloane'), v('🥔', 'cartofi')], corect: 0, indiciu: 'Sunt colorate și zboară.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce anotimp începe pe 1 iunie?', variante: [v('☀️', 'vara'), v('⛄', 'iarna')], corect: 0, indiciu: 'E cald și e soare.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Toți copiii au dreptul să se joace.', corect: true, indiciu: 'Joaca e un drept al fiecărui copil.' },
      { fel: 'alege', nivel: 2, intrebare: 'Cu ce desenăm șotronul pe asfalt?', variante: [v('🖍️', 'cu creta'), v('🍝', 'cu spaghete'), v('🧦', 'cu o șosetă')], corect: 0, indiciu: 'Se șterge la prima ploaie.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte baloane vedeți?', arata: '🎈🎈🎈🎈', raspuns: 4 },
      { fel: 'alege', nivel: 2, intrebare: 'Un copil stă singur. Ce facem?', variante: [v('🤝', 'îl chemăm la joacă'), v('🙈', 'ne prefacem că nu-l vedem'), v('🏃', 'fugim de el')], corect: 0, indiciu: 'La joacă e loc pentru toți.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „b”, ca „balon”?', variante: [v('🍌', 'banana'), v('🍎', 'mărul'), v('🍐', 'para')], corect: 0, indiciu: 'Bbb-anana.' },
      { fel: 'misca', emoji: '🦘', text: 'Sărim ca la șotron: un picior, două picioare, un picior, două picioare! Acum sărim coarda închipuită: hop, hop, hop!' },
    ],
    sorteaza: { intrebare: 'Cu ce ne jucăm afară și cu ce în casă?', cosuri: [
      ['🌳 afară', '⚽ mingea', '🪁 zmeul', '🛝 toboganul', '🚲 bicicleta'],
      ['🏠 în casă', '🧩 puzzle-ul', '🧸 ursulețul', '🎲 zarul', '📚 cartea'],
    ] },
    arte: { titlu: 'Baloanele grupei', materiale: 'foi colorate, acuarele, sfoară, bandă adezivă', pasi: ['Fiecare copil pictează un balon mare, în culoarea lui preferată.', 'Educatoarea decupează baloanele și leagă sforile.', 'Facem pe perete un buchet de baloane: al grupei întregi.'] },
  },

  // ───────────────────────────── 🍎 Ziua Recoltei ─────────────────────────────
  'ziua-recoltei': {
    zile: [
      { emoji: '🧺', titlu: 'Coșul cu roade', idee: 'Toamna culegem fructe și legume: mere, struguri, dovleci, cartofi.', ce_facem: 'Aducem în sală un coș cu fructe și legume adevărate; le numim, le pipăim, le mirosim. Jucăm sortarea „În pom sau în pământ?”.' },
      { emoji: '🍞', titlu: 'De la grâu la pâine', idee: 'Pâinea de pe masă vine din grâul semănat de agricultori. Le mulțumim!', ce_facem: 'Punem în ordine drumul pâinii, facem „Ștampile din legume” și jucăm Jocul grupei.' },
    ],
    intrebari: [
      { fel: 'alege', nivel: 1, intrebare: 'Care este un fruct?', variante: [v('🍎', 'mărul'), v('🥕', 'morcovul')], corect: 0, indiciu: 'Crește în pom.' },
      { fel: 'alege', nivel: 1, intrebare: 'Ce legumă mare și portocalie culegem toamna?', variante: [v('🎃', 'dovleacul'), v('🥒', 'castravetele')], corect: 0, indiciu: 'E mare și rotund.' },
      { fel: 'adevarat', nivel: 1, afirmatie: 'Strugurii cresc în vie.', corect: true, indiciu: 'Toamna e culesul viei.' },
      { fel: 'alege', nivel: 2, intrebare: 'Ce adună veverița pentru iarnă?', variante: [v('🌰', 'nuci și alune'), v('🍦', 'înghețată'), v('🧦', 'șosete')], corect: 0, indiciu: 'Le ascunde în scorbură.' },
      { fel: 'numara', nivel: 1, intrebare: 'Câte mere sunt în coș?', arata: '🍎🍎🍎🍎🍎', raspuns: 5 },
      { fel: 'alege', nivel: 2, intrebare: 'Ce crește în pământ?', variante: [v('🥔', 'cartoful'), v('🍐', 'para'), v('🍒', 'cireașa')], corect: 0, indiciu: 'Îl scoatem cu sapa.' },
      { fel: 'alege', nivel: 3, intrebare: 'Care cuvânt începe cu sunetul „p”, ca „pară”?', variante: [v('🍑', 'piersica'), v('🍇', 'strugurii'), v('🍋', 'lămâia')], corect: 0, indiciu: 'Ppp-iersica.' },
      { fel: 'misca', emoji: '🍎', text: 'Culegem mere: ne ridicăm pe vârfuri, întindem mâna sus, sus… și punem mărul ușor în coș. Încă unul la stânga! Și unul la dreapta!' },
    ],
    sorteaza: { intrebare: 'Ce crește în pom și ce crește în pământ?', cosuri: [
      ['🌳 în pom', '🍎 mărul', '🍐 para', '🍑 piersica', '🌰 nuca'],
      ['🟫 în pământ', '🥔 cartoful', '🥕 morcovul', '🧅 ceapa', '🧄 usturoiul'],
    ] },
    ordoneaza: { intrebare: 'Cum ajunge pâinea pe masă?', pasi: ['🌾 Agricultorul seamănă grâul.', '🚜 Grâul copt se strânge de pe câmp.', '⚙️ La moară, boabele se fac făină.', '🍞 Brutarul coace pâinea.'] },
    arte: { titlu: 'Ștampile din legume', materiale: 'jumătăți de cartof, de măr și de ardei, acuarele groase, foi mari', pasi: ['Educatoarea taie legumele în jumătăți.', 'Copiii le înmoaie în culoare și le apasă pe foaie.', 'Mărul tăiat face o stea, ardeiul face o floare: ce mai iese?'] },
  },
};

/** „Continuă modelul” (Jocul grupei): trei imagini ale sărbătorii, din care jocul face șirul (AB, AAB, ABC). */
const MODELE = {
  martisor: ['🤍 firul alb', '❤️ firul roșu', '🌸 floricica'], '1-decembrie': ['🟦 albastru', '🟨 galben', '🟥 roșu'],
  '24-ianuarie': ['🧒 băiatul', '👧 fetița', '🤝 mâinile'], '8-martie': ['🌷 laleaua', '💐 buchetul', '💌 felicitarea'],
  'ziua-pamantului': ['🌳 copacul', '💧 picătura', '☀️ soarele'], '1-iunie': ['🎈 balonul', '⚽ mingea', '🪁 zmeul'],
  'ziua-recoltei': ['🍎 mărul', '🍐 para', '🍇 strugurii'],
};

/** Pachetul complet pentru grădiniță: datele pachetului (din pachete.js) și conținutul de mai sus. */
export function pachetGradinita(id) {
  const p = S.pachet(id);
  const c = GRADINITA[id];
  return p && c ? { ...p, ...c, ordoneaza: c.poveste?.ordoneaza || c.ordoneaza || null, model: MODELE[id] || null } : null;
}

/** Pentru Jocul grupei (public/js/centru/joc-grupa.js): o singură „zi” de joc, cu sortarea și (dacă are) ordonarea. */
export function jocul(id) {
  const x = pachetGradinita(id);
  if (!x) return {};
  return {
    titlu: x.nume, emoji: x.icon, numeZile: ['Ziua de sărbătoare'],
    zile: [x.intrebari],
    noi: { zile: [{ ordoneaza: x.ordoneaza, sorteaza: x.sorteaza, model: x.model && { piese: x.model } }], memorie: null },
  };
}

/** Pachetul „al zilei” la grădiniță (pentru Dimineața grupei): primul pachet activ la data dată, cu ideea zilei. */
export function pachetAzi(zi, dinPlan = null) {
  // două deodată (Mărțișorul și 8 Martie): cel a cărui zi e mai aproape
  const [l0, z0] = S.lunaZi(zi);
  const departe = (p) => (p.zi ? Math.abs((p.zi[0] - l0) * 31 + p.zi[1] - z0) : 99);
  const lista = S.active(zi).filter((p) => GRADINITA[p.id] && (!dinPlan || dinPlan.includes(p.id))).sort((a, b) => departe(a) - departe(b));
  const p = lista[0];
  if (!p) return null;
  const x = pachetGradinita(p.id);
  // ziua din pachet: înainte de sărbătoare, prima (pregătirea); din ziua sărbătorii încolo, ultima (ziua darului)
  const [l, z] = S.lunaZi(zi);
  const dupa = p.zi && (l === p.zi[0] ? z >= p.zi[1] : l === p.zi[0] % 12 + 1);
  const k = dupa ? x.zile.length - 1 : 0;
  return { ...x, ziua: x.zile[k], k };
}

/** Pentru cei mici, acasă: întrebările cu imagini (alege și numără) ale pachetelor active. */
export function intrebariMici(zi) {
  // același pachet ca butonul (cel mai apropiat de zi): pe 8 martie, întrebările de 8 Martie, nu de Mărțișor (testarea v139)
  const p = pachetAzi(zi) ? S.active(zi).find((x) => x.id === pachetAzi(zi).id) || S.active(zi).find((x) => GRADINITA[x.id]) : S.active(zi).find((x) => GRADINITA[x.id]);
  if (!p) return null;
  return { pachet: p, intrebari: GRADINITA[p.id].intrebari.filter((q) => q.fel === 'alege' || q.fel === 'numara') };
}
