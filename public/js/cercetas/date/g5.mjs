// 🏕️ Cercetaș, 5–6 ani: regula rătăcitului cu numele meu, rucsacul mic, animalele pădurii, soarele și semnele
// de pe potecă, natura curată. Fraze scurte, citite de părinte; mini-testul are desene mari.
export const TEME = [
  {
    tema: 'siguranta',
    titlu: 'Regula cercetașului rătăcit',
    clip: 'ratacit',
    fise: [
      { titlu: 'Stop! Stau pe loc', text: 'M-am rătăcit? Mă opresc și stau pe loc. Adultul mă caută acolo unde m-a văzut ultima dată.', scena: '@padure 👧 🌲 😮' },
      { titlu: 'Trei fluierături', text: 'Strig tare sau suflu de trei ori în fluier, apoi ascult. Repet până mă aude cineva.', scena: '@padure 👦 fluier-sport 🌲' },
      { titlu: 'Numele meu', text: 'Știu să spun numele meu și numele mamei și al tatei. Dacă mă pierd într-un loc cu oameni, le spun unui paznic sau unei mame cu copii.', scena: '@oras 🧒 👩 👮' },
    ],
    quiz: [
      { q: 'Te-ai rătăcit. Ce faci?', v: ['stau pe loc', 'plec să caut drumul singur'], e: ['🛑', '🚶'], c: 0 },
      { q: 'De câte ori sufli în fluier?', v: ['de trei ori, apoi ascult', 'niciodată'], e: ['3️⃣', '🚫'], c: 0 },
      { q: 'Te-ai pierdut în magazin. Cui spui?', v: ['unui paznic sau unei mame cu copii', 'nimănui, mă ascund'], e: ['👮', '🙈'], c: 0 },
    ],
  },
  {
    tema: 'rucsac',
    titlu: 'Rucsacul meu mic',
    clip: 'rucsac',
    fise: [
      { titlu: 'Apa întâi', text: 'În rucsacul meu pun întâi sticla cu apă.', scena: '@casa 🧒 🎒 bidon' },
      { titlu: 'Haina de ploaie și gustarea', text: 'Pun și haina de ploaie și o gustare sănătoasă: un măr sau un covrig.', scena: '@casa 👧 🧥 🍎' },
      { titlu: 'Fluierul și lanterna', text: 'Un fluier și o lanternă mică. Rucsacul trebuie să fie ușor, ca să-l duc singur.', scena: '@casa 👦 fluier-sport 🔦' },
    ],
    quiz: [
      { q: 'Ce pui întâi în rucsac?', v: ['sticla cu apă', 'o jucărie mare'], e: ['bidon', '🧸'], c: 0 },
      { q: 'Ce gustare iei la plimbare?', v: ['un măr', 'o acadea mare'], e: ['🍎', '🍭'], c: 0 },
      { q: 'Ce te ajută să fii auzit de departe?', v: ['fluierul', 'pernuța'], e: ['fluier-sport', '🛏️'], c: 0 },
    ],
  },
  {
    tema: 'animale',
    titlu: 'Animalele pădurii',
    clip: 'urs',
    fise: [
      { titlu: 'Ursul', text: 'În pădurile de la munte trăiesc urși. Pe potecă stau lângă adulți și vorbim tare, ca ursul să ne audă și să plece.', scena: '@padure 👨 👧 📣 departe:🐻' },
      { titlu: 'Șarpele', text: 'Văd un șarpe? Mă opresc și mă dau înapoi încet. Nu-l ating.', scena: '@camp 👦 🐍 🪨' },
      { titlu: 'Nu dăm mâncare', text: 'Animalele sălbatice nu primesc mâncare de la noi. Ele își găsesc singure hrana în pădure.', scena: '@padure 🧒 🐿️ 🌰' },
    ],
    quiz: [
      { q: 'Pe potecă, la munte, unde stai?', v: ['lângă adulți', 'singur, înainte'], e: ['👨', '🏃'], c: 0 },
      { q: 'Vezi un șarpe. Ce faci?', v: ['mă dau înapoi încet', 'îl ating cu mâna'], e: ['🔙', '✋'], c: 0 },
      { q: 'Veverița vine aproape. Ce faci?', v: ['o privesc, nu-i dau mâncare', 'îi dau biscuiți'], e: ['👀', '🍪'], c: 0 },
    ],
  },
  {
    tema: 'orientare',
    titlu: 'Soarele și semnele de pe potecă',
    clip: 'marcaje',
    fise: [
      { titlu: 'Soarele răsare și apune', text: 'Dimineața, soarele răsare într-o parte a cerului. Seara apune în partea cealaltă.', scena: '@deal 👧 🌅' },
      { titlu: 'Umbra mea', text: 'Umbra mea e lungă dimineața și seara. La prânz e scurtă.', scena: '@camp 🧒 ☀️ 🌳' },
      { titlu: 'Semnele de pe copaci', text: 'Pe potecile de munte sunt semne colorate pe copaci. Mergem după ele, împreună cu adultul.', scena: '@munte 👨 👦 marcaj-banda-rosu' },
    ],
    quiz: [
      { q: 'Când e umbra ta cea mai scurtă?', v: ['la prânz', 'seara'], e: ['☀️', '🌙'], c: 0 },
      { q: 'Ce ne arată drumul pe potecă?', v: ['semnele colorate de pe copaci', 'norii'], e: ['marcaj-banda-rosu', '☁️'], c: 0 },
      { q: 'Cu cine mergi după semne?', v: ['cu adultul', 'singur'], e: ['👨', '🚶'], c: 0 },
    ],
  },
  {
    tema: 'natura',
    titlu: 'Prietenul naturii',
    clip: 'natura',
    fise: [
      { titlu: 'Ce aducem, ducem înapoi', text: 'Tot ce aducem în pădure ducem înapoi acasă: ambalaje, cojile de măr, sticlele.', scena: '@padure 👧 🎒 🗑️' },
      { titlu: 'Crengile rămân în copac', text: 'Nu rupem crengi și nu scriem pe copaci. Copacul e viu.', scena: '@padure 👦 🌳 🐦' },
      { titlu: 'Liniște lângă cuiburi', text: 'Lângă cuiburi vorbim încet. Puii de pasăre se sperie ușor.', scena: '@padure 🧒 🪺 🐦' },
    ],
    quiz: [
      { q: 'Ce faci cu cojile de măr?', v: ['le iau acasă', 'le arunc în tufiș'], e: ['🎒', '🌿'], c: 0 },
      { q: 'Ce facem cu crengile copacilor?', v: ['le lăsăm în copac', 'le rupem'], e: ['🌳', '✂️'], c: 0 },
      { q: 'Lângă un cuib, cum vorbim?', v: ['încet', 'foarte tare'], e: ['🤫', '📣'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Detectivul de umbre',
  text: 'Într-o zi cu soare, ieșiți de trei ori afară: dimineața, la prânz și după-amiaza.',
  pasi: ['Copilul stă în același loc, iar dumneavoastră marcați cu o crenguță sau cu cretă unde se termină umbra lui.', 'Comparați: când e umbra cea mai lungă? Dar cea mai scurtă?', 'Uitați-vă și unde e soarele pe cer de fiecare dată.', 'Acasă, desenați cele trei umbre.'],
};
