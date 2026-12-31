// 🏕️ Cercetaș, 4 ani: regula „Dacă m-am rătăcit”, animalele și gâzele, vremea, urmele din natură.
// Fraze scurte, citite de părinte; mini-testul are desene mari.
export const TEME = [
  {
    tema: 'siguranta',
    titlu: 'Dacă m-am rătăcit',
    clip: 'ratacit',
    fise: [
      { titlu: 'Mă opresc', text: 'Nu-l mai văd pe adult? Mă opresc. Nu fug și nu mă ascund.', scena: '@padure 👦 🌲 😮' },
      { titlu: 'Strig sau fluier', text: 'Strig tare numele mamei sau suflu în fluier. Așa mă aude.', scena: '@padure 👧 fluier-sport 🌳' },
      { titlu: 'Îmbrățișez un copac', text: 'Stau lângă un copac, ca și cum l-aș îmbrățișa, până vine adultul la mine.', scena: '@parc 🧒 🌳 🍂' },
    ],
    quiz: [
      { q: 'Te-ai rătăcit. Ce faci întâi?', v: ['mă opresc', 'fug repede'], e: ['🛑', '🏃'], c: 0 },
      { q: 'Cu ce te poate auzi adultul de departe?', v: ['cu fluierul', 'cu o bomboană'], e: ['fluier-sport', '🍬'], c: 0 },
      { q: 'Lângă ce stai până vine adultul?', v: ['lângă un copac', 'în apă'], e: ['🌳', '🌊'], c: 0 },
    ],
  },
  {
    tema: 'animale',
    titlu: 'Gâze și animale',
    clip: 'capuse',
    fise: [
      { titlu: 'Albina', text: 'Vine o albină? Stau liniștit și nu dau din mâini. Albina pleacă singură.', scena: '@gradina 👧 🐝 🌻' },
      { titlu: 'Animalele pădurii', text: 'Animalele din pădure le privim de departe. Nu le atingem și nu le dăm de mâncare.', scena: '@padure 👨 🧒 🦌' },
      { titlu: 'Căpușele', text: 'După plimbare, mama sau tata se uită pe pielea mea, să nu am vreo căpușă.', scena: '@casa 👩 👦 capusa' },
    ],
    quiz: [
      { q: 'Vine o albină. Ce faci?', v: ['stau liniștit', 'dau din mâini'], e: ['😌', '👋'], c: 0 },
      { q: 'Vezi o căprioară în pădure. Ce faci?', v: ['o privesc de departe', 'alerg s-o prind'], e: ['👀', '🏃'], c: 0 },
      { q: 'Cine se uită după plimbare dacă ai vreo căpușă?', v: ['mama sau tata', 'nimeni'], e: ['👩', '🤷'], c: 0 },
    ],
  },
  {
    tema: 'vreme',
    titlu: 'Soare, ploaie și tunete',
    clip: 'haine',
    fise: [
      { titlu: 'La umbră', text: 'Când e foarte cald, ne jucăm la umbră și bem apă des.', scena: '@parc 👧 🌳 bidon ☀️' },
      { titlu: 'Crema de soare', text: 'Adultul îmi pune cremă de soare, ca să nu mă ardă soarele.', scena: '@mare 👩 🧒 crema' },
      { titlu: 'Când tună', text: 'Când tună, mergem repede cu adultul în casă sau în mașină.', scena: '@sat 👨 👦 🏠 🌩️' },
    ],
    quiz: [
      { q: 'E foarte cald. Unde te joci?', v: ['la umbră', 'în soarele mare'], e: ['🌳', '🔆'], c: 0 },
      { q: 'Cine îți pune crema de soare?', v: ['adultul', 'cățelul'], e: ['👩', '🐶'], c: 0 },
      { q: 'Tună și fulgeră. Unde mergem?', v: ['în casă, cu adultul', 'sub un copac singur'], e: ['🏠', '🌳'], c: 0 },
    ],
  },
  {
    tema: 'urme',
    titlu: 'Urme și comori',
    clip: 'urme',
    fise: [
      { titlu: 'Urme de lăbuțe', text: 'În noroi sau în zăpadă vedem urme. Cine a trecut pe aici?', scena: '@iarna 👦 🐾 🦊' },
      { titlu: 'Frunze diferite', text: 'Frunzele au forme diferite. Le privim pe cele căzute pe jos.', scena: '@parc 👧 🍁 🍂' },
      { titlu: 'Ascultăm păsările', text: 'Stăm liniștiți și ascultăm. Câte păsări cântă?', scena: '@padure 🧒 🐦 🌳' },
    ],
    quiz: [
      { q: 'Unde vedem urme de lăbuțe?', v: ['în zăpadă', 'pe cer'], e: ['⛄', '🌤️'], c: 0 },
      { q: 'Ce frunze luăm să le privim?', v: ['frunzele căzute pe jos', 'frunzele rupte din copac'], e: ['🍂', '✂️'], c: 0 },
      { q: 'Cum auzim păsările?', v: ['stăm liniștiți', 'țipăm tare'], e: ['🤫', '📣'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Exercițiul „Copacul meu”',
  text: 'Exersați regula „Dacă m-am rătăcit” ca pe o joacă, într-un parc liniștit.',
  pasi: ['Alegeți împreună „copacul nostru”.', 'La semnalul „Stop!”, copilul se oprește, strigă „Mama!” (sau suflă în fluier) și stă lângă copac.', 'Dumneavoastră veniți la el și îl lăudați: „Ai făcut exact ca un cercetaș!”.', 'Repetați de 2–3 ori, mereu sub ochii dumneavoastră.'],
};
