// 🏕️ Cercetaș, 3 ani: fraze foarte scurte, citite de părinte (și de Kooli, când are vocea înregistrată).
// Totul se face lângă un adult. Mini-testul are desene mari (copilul atinge desenul).
export const TEME = [
  {
    tema: 'siguranta',
    titlu: 'Stau lângă mama și tata',
    clip: 'ratacit',
    fise: [
      { titlu: 'Mâna în mână', text: 'Afară, țin mâna mamei sau a tatei. Așa nu ne pierdem.', scena: '@parc 👩 👧 🌳' },
      { titlu: 'Mă joc unde mă vede adultul', text: 'Mă joc aproape, acolo unde mă vede mama sau tata.', scena: '@parc 👨 🧒 🛝' },
      { titlu: 'Nu-l mai văd? Stau pe loc!', text: 'Dacă nu-l mai văd pe adult, stau pe loc și strig tare: „Mama!”. Mama vine la mine.', scena: '@padure 🧒 🌲 😮' },
    ],
    quiz: [
      { q: 'Afară, cu cine ținem mâna?', v: ['cu mama sau cu tata', 'cu un cățel'], e: ['👩', '🐕'], c: 0 },
      { q: 'Nu o mai vezi pe mama. Ce faci?', v: ['stau pe loc și strig „Mama!”', 'fug departe'], e: ['🧒', '🏃'], c: 0 },
      { q: 'Unde te joci?', v: ['aproape, unde mă vede mama', 'departe, singur în pădure'], e: ['🛝', '🌲'], c: 0 },
    ],
  },
  {
    tema: 'vreme',
    titlu: 'Haine pentru afară',
    clip: 'haine',
    fise: [
      { titlu: 'Soare mare', text: 'Când e soare mare, pun pălăria și beau apă.', scena: '@camp 👧 👒 ☀️' },
      { titlu: 'Plouă', text: 'Când plouă, pun cizmele de cauciuc și haina de ploaie.', scena: '@parc 🧒 👢 ☔ 🌧️' },
      { titlu: 'E frig', text: 'Când e frig, pun mănușile și fularul.', scena: '@iarna 👦 🧤 🧣 ❄️' },
    ],
    quiz: [
      { q: 'Plouă. Ce pui în picioare?', v: ['cizmele de cauciuc', 'șlapii'], e: ['👢', '🩴'], c: 0 },
      { q: 'E frig și ninge. Ce pui pe mâini?', v: ['mănușile', 'ochelarii de soare'], e: ['🧤', '🕶️'], c: 0 },
      { q: 'E soare mare. Ce pui pe cap?', v: ['pălăria', 'fularul'], e: ['👒', '🧣'], c: 0 },
    ],
  },
  {
    tema: 'apa-hrana',
    titlu: 'Apă și gustări',
    clip: 'nu-gust',
    fise: [
      { titlu: 'Apa mea', text: 'Beau apă din sticla mea, adusă de acasă.', scena: '@parc 🧒 bidon 🌳' },
      { titlu: 'Ciupercile nu se mănâncă', text: 'Ciupercile și bobițele din pădure nu se mănâncă. Doar ne uităm la ele.', scena: '@padure 👧 🍄 🫐' },
      { titlu: 'Mânuțe curate', text: 'Înainte de gustare, ne spălăm pe mâini.', scena: '@gradina 👦 🧼 💧' },
    ],
    quiz: [
      { q: 'Din ce bei apă afară?', v: ['din sticla mea', 'din baltă'], e: ['bidon', '🌧️'], c: 0 },
      { q: 'Vezi o ciupercă în pădure. Ce faci?', v: ['mă uit la ea, nu o mănânc', 'o mănânc'], e: ['👀', '😋'], c: 0 },
      { q: 'Ce facem înainte de gustare?', v: ['ne spălăm pe mâini', 'ne jucăm în noroi'], e: ['🧼', '🐷'], c: 0 },
    ],
  },
  {
    tema: 'natura',
    titlu: 'Natura curată',
    clip: 'natura',
    fise: [
      { titlu: 'Gunoiul merge acasă', text: 'Ambalajul gustării îl pun în punga noastră și îl ducem acasă, la coș.', scena: '@padure 👩 🧒 🗑️' },
      { titlu: 'Florile le privim', text: 'Florile le privim și le mirosim. Nu le rupem.', scena: '@gradina 👧 🌼 🦋' },
      { titlu: 'Gâzele le lăsăm în pace', text: 'Buburuza se uită la noi. Noi ne uităm la ea, dar nu o prindem.', scena: '@gradina 🧒 🐞 🌿' },
    ],
    quiz: [
      { q: 'Unde pui ambalajul gustării?', v: ['în punga noastră, la coș', 'pe iarbă'], e: ['🗑️', '🌿'], c: 0 },
      { q: 'Ce facem cu florile din pădure?', v: ['le privim', 'le rupem'], e: ['👀', '✂️'], c: 0 },
      { q: 'Vezi o buburuză. Ce faci?', v: ['mă uit la ea', 'o strivesc'], e: ['🐞', '👟'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Plimbarea culorilor',
  text: 'În parc sau în pădure, căutați împreună lucruri colorate: o frunză verde, o floare galbenă, o piatră gri.',
  pasi: ['Țineți-vă de mână tot drumul.', 'Copilul arată culoarea, dumneavoastră spuneți numele lucrului.', 'Nu rupem flori: le facem „poză cu ochii”.', 'Acasă, desenați lucrul care i-a plăcut cel mai mult.'],
};
