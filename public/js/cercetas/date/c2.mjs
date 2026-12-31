// 🏕️ Cercetaș, clasa a II-a: marcajele turistice din munții României, ursul (sfaturile salvamontiștilor și ale
// pădurarilor), căpușele, furtuna și ceața, tabăra (cortul și focul sunt treaba adultului).
export const TEME = [
  {
    tema: 'orientare',
    titlu: 'Marcajele de pe potecă',
    clip: 'marcaje',
    fise: [
      { titlu: 'Semne pe fond alb', text: 'Pe traseele din munții României, drumul e arătat de marcaje: semne colorate pe un dreptunghi alb, pictate pe copaci, stânci sau stâlpi.', scena: '@munte 👨 👧 marcaj-banda-rosu' },
      { titlu: 'Forme și culori', text: 'Marcajul are o formă (bandă, cruce, triunghi sau punct) și o culoare (roșu, albastru sau galben). Fiecare traseu își păstrează semnul de la început până la capăt.', scena: '@padure 👦 marcaj-triunghi-albastru marcaj-punct-galben' },
      { titlu: 'Din marcaj în marcaj', text: 'Mergi de la un marcaj la următorul. Dacă nu mai vezi niciunul de mult, te întorci cu adultul până la ultimul marcaj văzut.', scena: '@munte 👩 🧒 marcaj-cruce-rosu' },
    ],
    quiz: [
      { q: 'Pe ce fond sunt pictate marcajele turistice?', v: ['pe fond alb', 'pe fond negru', 'fără fond'], c: 0 },
      { q: 'Care sunt formele marcajelor?', v: ['bandă, cruce, triunghi, punct', 'inimă, stea, lună', 'săgeți de toate felurile'], c: 0 },
      { q: 'Nu mai vezi niciun marcaj de mult timp. Ce faceți?', v: ['ne întoarcem la ultimul marcaj văzut', 'mergem înainte, la noroc', 'ne despărțim, să căutăm'], c: 0 },
      { q: 'Se schimbă semnul unui traseu pe drum?', v: ['nu, își păstrează semnul până la capăt', 'da, la fiecare copac', 'da, după vreme'], c: 0 },
    ],
  },
  {
    tema: 'animale',
    icon: '🐻',
    titlu: 'Ursul și pădurea',
    clip: 'urs',
    fise: [
      { titlu: 'Casa ursului', text: 'În Carpați trăiesc mulți urși bruni. Pădurea e casa lor, iar noi suntem musafiri.', scena: '@munte 🐻 🌲' },
      { titlu: 'Facem zgomot pe potecă', text: 'Mergem în grup, pe potecă, și vorbim tare. Ursul ne aude de departe și se îndepărtează.', scena: '@padure 👨 👧 👦' },
      { titlu: 'Dacă vedem un urs', text: 'Nu fugim și nu ne apropiem. Stăm lângă adulți, iar adulții ne duc încet înapoi, cu fața spre urs. Nu lăsăm niciodată mâncare sau gunoi în natură.', scena: '@munte 👩 🧒 🌲 departe:🐻' },
    ],
    quiz: [
      { q: 'De ce vorbim tare pe potecă, în pădurea cu urși?', v: ['ca ursul să ne audă și să plece', 'ca să-l chemăm', 'ca să-l speriem să fugă spre noi'], c: 0 },
      { q: 'Vedeți un urs. Ce nu faci niciodată?', v: ['nu fug și nu mă apropii', 'nu stau lângă adulți', 'nu mă îndepărtez'], c: 0 },
      { q: 'De ce nu lăsăm mâncare în natură?', v: ['atrage urșii și alte animale', 'se strică vremea', 'nu e frumos ambalajul'], c: 0 },
      { q: 'Cum mergem prin pădurea cu urși?', v: ['în grup, pe potecă', 'singuri, pe scurtături', 'noaptea, în liniște'], c: 0 },
    ],
  },
  {
    id: 'capuse',
    tema: 'animale',
    icon: 'capusa',
    titlu: 'Verificarea de căpușe',
    clip: 'capuse',
    fise: [
      { titlu: 'Unde stau căpușele', text: 'Căpușele stau în iarba înaltă și în tufișuri și se agață de haine când trecem pe lângă ele.', scena: '@camp 👦 capusa 🌾' },
      { titlu: 'Hainele potrivite', text: 'Port pantaloni lungi, cu șosetele trase peste ei, și haine deschise la culoare, pe care se văd ușor căpușele.', scena: '@padure 👧 👖 🧦' },
      { titlu: 'Verificarea de după tură', text: 'Acasă, un adult mă verifică: după urechi, pe gât, la subraț, la talie și în spatele genunchilor. Dacă găsește o căpușă, o scoate adultul, cu o pensetă potrivită.', scena: '@casa 👩 🧒 capusa' },
    ],
    quiz: [
      { q: 'Unde stau de obicei căpușele?', v: ['în iarba înaltă și în tufișuri', 'în nisipul de la mare', 'pe acoperișuri'], c: 0 },
      { q: 'De ce porți haine deschise la culoare?', v: ['se văd ușor căpușele pe ele', 'sunt mai calde', 'nu contează'], c: 0 },
      { q: 'Unde se uită adultul la verificare?', v: ['după urechi, pe gât, la subraț, în spatele genunchilor', 'doar pe pantofi', 'nicăieri'], c: 0 },
      { q: 'Cine scoate o căpușă?', v: ['un adult, cu o pensetă potrivită', 'eu, cu degetele', 'nimeni, o las acolo'], c: 0 },
    ],
  },
  {
    tema: 'vreme',
    titlu: 'Furtuna și ceața',
    clip: 'furtuna',
    fise: [
      { titlu: 'Plecăm dimineața', text: 'Vara, la munte, furtunile vin des după-amiaza. De aceea plecăm dimineața devreme și ne întoarcem la timp.', scena: '@munte 👨 👦 🌅' },
      { titlu: 'Când tună', text: 'Când tună, coborâm de pe creastă, ne ferim de copacii singuratici și de stâlpi și mergem cu adultul într-o clădire sau într-o mașină.', scena: '@munte 👩 👧 🌩️' },
      { titlu: 'Ceața', text: 'În ceață nu se mai văd marcajele de departe. Stăm aproape unii de alții și nu ieșim de pe potecă.', scena: '@munte 👨 🧒 🌫️' },
    ],
    quiz: [
      { q: 'Când vin des furtunile vara, la munte?', v: ['după-amiaza', 'dimineața devreme', 'niciodată'], c: 0 },
      { q: 'Tună. De ce te ferești?', v: ['de copacii singuratici și de stâlpi', 'de ploaie, doar atât', 'de nimic'], c: 0 },
      { q: 'Unde e bine să fii pe furtună?', v: ['într-o clădire sau într-o mașină', 'sub cel mai înalt copac', 'pe vârful muntelui'], c: 0 },
      { q: 'Ce faceți în ceață?', v: ['stăm aproape și rămânem pe potecă', 'ne despărțim', 'căutăm scurtături'], c: 0 },
    ],
  },
  {
    tema: 'tabara',
    titlu: 'Cortul și focul, cu un adult',
    clip: 'tabara',
    fise: [
      { titlu: 'Locul cortului', text: 'Adultul alege un loc drept, mai ridicat, departe de malul apei și de crengile uscate. Tu îl ajuți să țină cortul.', scena: '@munte 👨 👧 ⛺' },
      { titlu: 'Focul e treaba adultului', text: 'Focul de tabără îl face doar un adult, doar acolo unde este voie, într-o vatră de pietre. Tu stai la doi pași distanță.', scena: '@padure 👩 🧒 🔥' },
      { titlu: 'Stingem cu apă', text: 'Înainte de plecare, adultul stinge focul cu multă apă, până nu mai iese fum. Tu poți aduce găleata.', scena: '@padure 👨 👦 🪣' },
    ],
    quiz: [
      { q: 'Cine face focul de tabără?', v: ['doar un adult', 'copiii, singuri', 'oricine trece pe acolo'], c: 0 },
      { q: 'Unde pune adultul cortul?', v: ['pe un loc drept, departe de malul apei', 'chiar lângă pârâu', 'sub crengi uscate'], c: 0 },
      { q: 'Cât de aproape stai de focul făcut de adult?', v: ['la doi pași distanță', 'chiar lângă flăcări', 'cu mâinile deasupra lui'], c: 0 },
      { q: 'Cum ajuți la stingerea focului?', v: ['aduc găleata cu apă pentru adult', 'pun frunze uscate', 'plec și îl las așa'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Vânătoarea de marcaje',
  text: 'Alegeți un traseu marcat, scurt și ușor (o pădure de lângă oraș sau un traseu de deal). Copilul conduce, după marcaje.',
  pasi: ['Înainte, uitați-vă pe hartă sau pe indicator: ce semn are traseul vostru?', 'Copilul caută următorul marcaj și spune „L-am găsit!”. Dumneavoastră rămâneți mereu lângă el.', 'Dacă nu se mai vede niciun marcaj, vă întoarceți împreună la ultimul.', 'Acasă: verificarea de căpușe, ca la cercetași.'],
};
