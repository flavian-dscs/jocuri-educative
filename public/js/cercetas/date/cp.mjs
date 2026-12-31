// 🏕️ Cercetaș, clasa pregătitoare: regula rătăcitului, telefonul părintelui și 112, hainele în straturi, apa și
// mâncarea (nimic din natură), gâzele și câinii de la stână, urmele animalelor.
export const TEME = [
  {
    tema: 'siguranta',
    titlu: 'Știu ce fac dacă mă rătăcesc',
    clip: 'ratacit',
    fise: [
      { titlu: 'Stop, stau, strig', text: 'M-am rătăcit? Mă opresc, stau pe loc și strig sau fluier de trei ori. Apoi ascult și repet.', scena: '@padure 👧 fluier-sport 🌲' },
      { titlu: 'Numărul de telefon al părintelui', text: 'Învăț pe de rost numărul de telefon al mamei sau al tatei. Îl pot spune oricând unui om de încredere.', scena: '@casa 👩 🧒 📱' },
      { titlu: 'Numărul 112', text: '112 este numărul pentru urgențe: când cineva e rănit sau e în pericol. Nu se sună în joacă.', scena: '@casa 👦 📱 🚑' },
    ],
    quiz: [
      { q: 'Ce faci întâi dacă te rătăcești?', v: ['mă opresc și stau pe loc', 'alerg să-i caut', 'mă ascund'], c: 0 },
      { q: 'Ce număr de telefon înveți pe de rost?', v: ['al mamei sau al tatei', 'al unui magazin', 'nu trebuie să știu niciunul'], c: 0 },
      { q: 'Când se sună la 112?', v: ['când e o urgență adevărată', 'când ne plictisim', 'ca să ascultăm o melodie'], c: 0 },
      { q: 'După ce fluieri de trei ori, ce faci?', v: ['ascult, apoi repet', 'plec mai departe', 'arunc fluierul'], c: 0 },
    ],
  },
  {
    tema: 'vreme',
    titlu: 'Haine în straturi',
    clip: 'haine',
    fise: [
      { titlu: 'Trei straturi', text: 'Mă îmbrac în straturi: un tricou, o bluză caldă și o geacă de ploaie. Când mi-e cald, scot un strat.', scena: '@munte 🧒 👕 🧥' },
      { titlu: 'La munte vremea se schimbă', text: 'Pe munte e mai frig decât jos și vremea se schimbă repede. În rucsac am mereu o haină în plus.', scena: '@munte 👨 👧 ⛅' },
      { titlu: 'Soarele de vară', text: 'Vara, la prânz, stau la umbră. Port șapcă, beau apă des, iar adultul îmi pune cremă de soare.', scena: '@camp 👦 🧢 crema ☀️' },
    ],
    quiz: [
      { q: 'Ce înseamnă să te îmbraci „în straturi”?', v: ['mai multe haine subțiri, una peste alta', 'o singură haină foarte groasă', 'fără haine'], c: 0 },
      { q: 'Cum e vremea pe munte?', v: ['mai rece și se schimbă repede', 'mereu caldă', 'nu plouă niciodată'], c: 0 },
      { q: 'Vara, la prânz, unde e bine să stai?', v: ['la umbră', 'în soarele cel mai puternic', 'pe asfaltul încins'], c: 0 },
      { q: 'Ce ai mereu în plus în rucsac, la munte?', v: ['o haină', 'o jucărie grea', 'o pernă'], c: 0 },
    ],
  },
  {
    tema: 'apa-hrana',
    titlu: 'Apa și mâncarea în natură',
    clip: 'nu-gust',
    fise: [
      { titlu: 'Apa de acasă', text: 'Iau la drum apă de acasă și beau des, chiar dacă nu mi-e sete.', scena: '@deal 👧 bidon ☀️' },
      { titlu: 'Apa din pârâu', text: 'Apa din pârâu pare curată, dar poate avea microbi pe care nu-i vedem. Nu o bem. Bem doar apa adusă.', scena: '@lac 🧒 💧 🎒' },
      { titlu: 'Nimic din pădure în gură', text: 'Ciupercile, bobițele și plantele din natură pot fi otrăvitoare. Nu le gustăm, chiar dacă arată frumos.', scena: '@padure 👦 🍄 🫐' },
    ],
    quiz: [
      { q: 'Ce apă bei la plimbare?', v: ['apa adusă de acasă', 'apa din pârâu', 'apa din baltă'], c: 0 },
      { q: 'De ce nu bem apă din pârâu?', v: ['poate avea microbi pe care nu-i vedem', 'e prea rece', 'e prea dulce'], c: 0 },
      { q: 'Găsești niște bobițe frumoase. Ce faci?', v: ['le las acolo, nu le gust', 'le mănânc pe toate', 'le gust doar puțin'], c: 0 },
      { q: 'Când bei apă la drum?', v: ['des, chiar dacă nu mi-e sete', 'doar seara', 'niciodată'], c: 0 },
    ],
  },
  {
    tema: 'animale',
    titlu: 'Gâze, căpușe și câini de stână',
    clip: 'capuse',
    fise: [
      { titlu: 'Albinele și viespile', text: 'Lângă albine și viespi stau liniștit și mă îndepărtez încet. Dacă mă înțeapă, spun imediat unui adult.', scena: '@gradina 👧 🐝 🌸' },
      { titlu: 'Căpușele', text: 'Căpușele stau în iarba înaltă. Port pantaloni lungi, iar după plimbare un adult mă verifică pe piele.', scena: '@camp 👦 capusa 🌾' },
      { titlu: 'Câinii de la stână', text: 'Lângă o stână sunt câini mari. Nu fug și nu ridic bețe. Mă opresc lângă adult, iar adultul ne duce încet mai departe.', scena: '@munte 👨 🧒 🐕 🐑' },
    ],
    quiz: [
      { q: 'O viespe zboară lângă tine. Ce faci?', v: ['stau liniștit și mă îndepărtez încet', 'o lovesc', 'țip și dau din mâini'], c: 0 },
      { q: 'Unde stau căpușele?', v: ['în iarba înaltă', 'în nori', 'în apă'], c: 0 },
      { q: 'Te latră un câine de stână. Ce faci?', v: ['mă opresc lângă adult, nu fug', 'fug cât pot de tare', 'arunc cu pietre'], c: 0 },
      { q: 'Te-a înțepat o albină. Ce faci?', v: ['spun imediat unui adult', 'nu spun nimănui', 'mă scarpin tare'], c: 0 },
    ],
  },
  {
    tema: 'urme',
    titlu: 'Urmele animalelor',
    clip: 'urme',
    fise: [
      { titlu: 'Cine a trecut pe aici?', text: 'În noroi și în zăpadă rămân urme. Urma căprioarei are două jumătăți, ca o inimioară despicată.', scena: '@iarna 👧 🐾 🦌' },
      { titlu: 'Veverița a mâncat aici', text: 'Un con de brad ros până la miez înseamnă că a trecut pe aici o veveriță.', scena: '@padure 🧒 🐿️ 🌲' },
      { titlu: 'Lupa cercetașului', text: 'Cu lupa privesc gâzele de aproape, fără să le prind și fără să le lovesc.', scena: '@gradina 👦 🔍 🐞' },
    ],
    quiz: [
      { q: 'Unde se văd bine urmele animalelor?', v: ['în noroi și în zăpadă', 'pe asfaltul uscat', 'pe cer'], c: 0 },
      { q: 'Un con ros până la miez: cine a fost aici?', v: ['o veveriță', 'un pește', 'un fluture'], c: 0 },
      { q: 'Cum privești o gâză cu lupa?', v: ['de aproape, fără s-o prind', 'o prind în pumn', 'o strivesc'], c: 0 },
      { q: 'Cum arată urma căprioarei?', v: ['două jumătăți, ca o inimioară', 'ca o labă cu gheare lungi', 'ca un cerc mare'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Numărul magic',
  text: 'Învățați împreună numărul de telefon al unui părinte, ca pe o poezie, pe drum spre parc.',
  pasi: ['Spuneți numărul în grupuri mici de cifre, ca pe un cântec.', 'Copilul îl repetă la fiecare copac sau la fiecare bancă din parc.', 'Acasă, îl scrie (sau îl desenați cu cifre mari) pe o foaie lipită pe frigider.', 'Vorbiți și despre 112: când se sună și când nu.'],
};
