// 🏕️ Cercetaș, clasa I: rucsacul de drumeție, soarele și busola, rătăcitul (și hainele colorate), primul ajutor
// pentru lucruri mici (întotdeauna cu un adult), natura curată și florile ocrotite.
export const TEME = [
  {
    tema: 'rucsac',
    titlu: 'Ce pun în rucsac',
    clip: 'rucsac',
    fise: [
      { titlu: 'Apă și gustare', text: 'Apa e cel mai important lucru din rucsac. Lângă ea pun o gustare: fructe, un sandviș, nuci sau covrigi.', scena: '@casa 👧 🎒 bidon 🍎' },
      { titlu: 'Pentru vreme', text: 'Pun o geacă de ploaie și o bluză caldă. Vara iau și șapcă, iar iarna căciulă și mănuși.', scena: '@casa 👦 🧥 🧢 🧤' },
      { titlu: 'Lucrurile cercetașului', text: 'Un fluier, o lanternă mică și un plasture. Adultul are trusa de prim ajutor și telefonul încărcat.', scena: '@casa 👨 🧒 trusa 🔦' },
    ],
    quiz: [
      { q: 'Care e cel mai important lucru din rucsac?', v: ['apa', 'jucăria preferată', 'tableta'], c: 0 },
      { q: 'Ce iei pentru o ploaie neașteptată?', v: ['o geacă de ploaie', 'ochelari de soare', 'o minge'], c: 0 },
      { q: 'Cine duce telefonul încărcat și trusa de prim ajutor?', v: ['adultul', 'nimeni, nu e nevoie', 'cățelul'], c: 0 },
      { q: 'Care gustare e potrivită pentru drum?', v: ['fructe și un sandviș', 'o înghețată mare', 'o tavă cu prăjituri'], c: 0 },
    ],
  },
  {
    tema: 'orientare',
    titlu: 'Soarele, umbra și busola',
    clip: 'busola',
    fise: [
      { titlu: 'Răsăritul și apusul', text: 'Soarele răsare la est și apune la vest. Dimineața îl vezi într-o parte, seara în partea opusă.', scena: '@deal 👦 🌅' },
      { titlu: 'Soarele la prânz', text: 'În România, la prânz, soarele e spre sud. Umbra ta arată atunci spre nord.', scena: '@camp 👧 ☀️ 🌳' },
      { titlu: 'Busola', text: 'Acul busolei arată mereu spre nord. Cu ea știi încotro mergi, chiar și când nu se vede soarele.', scena: '@padure 🧒 🧭 🌲' },
    ],
    quiz: [
      { q: 'Unde răsare soarele?', v: ['la est', 'la vest', 'la nord'], c: 0 },
      { q: 'Unde apune soarele?', v: ['la vest', 'la est', 'la sud'], c: 0 },
      { q: 'Spre ce arată acul busolei?', v: ['spre nord', 'spre casa ta', 'spre soare'], c: 0 },
      { q: 'La prânz, în România, încotro arată umbra ta?', v: ['spre nord', 'spre sud', 'nu am umbră'], c: 0 },
    ],
  },
  {
    tema: 'siguranta',
    titlu: 'Rătăcit? Te găsesc ușor',
    clip: 'ratacit',
    fise: [
      { titlu: 'Haine colorate', text: 'La drumeție port o haină în culori vii: roșu, galben, portocaliu. Se văd de departe printre copaci.', scena: '@padure 👧 🦺 🌲' },
      { titlu: 'Stau pe loc', text: 'Dacă mă rătăcesc, stau într-un loc deschis, lângă un copac, și fluier de trei ori. Cine stă pe loc e găsit mai repede.', scena: '@padure 👦 🌳 fluier-sport' },
      { titlu: 'Răspund când aud numele', text: 'Când aud pe cineva strigându-mă, răspund tare: „Sunt aici!”. Salvatorii nu se supără: ei vor doar să mă găsească.', scena: '@padure 🧒 👨 📣' },
    ],
    quiz: [
      { q: 'Ce culoare de haină se vede bine în pădure?', v: ['portocaliu sau galben', 'verde închis', 'maro'], c: 0 },
      { q: 'Te-ai rătăcit. De ce e bine să stai pe loc?', v: ['ești găsit mai repede', 'ca să te odihnești o zi', 'nu contează'], c: 0 },
      { q: 'Auzi pe cineva strigându-te. Ce faci?', v: ['răspund tare: „Sunt aici!”', 'tac, de frică să nu mă cert', 'fug mai departe'], c: 0 },
      { q: 'Unde stai ca să fii văzut ușor?', v: ['într-un loc deschis, lângă un copac', 'într-o groapă', 'sub tufișuri dese'], c: 0 },
    ],
  },
  {
    tema: 'prim-ajutor',
    titlu: 'Primul ajutor pentru lucruri mici',
    clip: 'prim-ajutor',
    fise: [
      { titlu: 'O zgârietură', text: 'M-am zgâriat? Spun unui adult. Spălăm zgârietura cu apă curată și punem un plasture.', scena: '@parc 👩 👧 🩹' },
      { titlu: 'O arsură mică', text: 'La o arsură mică, adultul ține locul sub apă rece care curge, cam 10 minute. Nu punem gheață direct pe piele.', scena: '@casa 👨 🧒 🚰' },
      { titlu: 'O înțepătură', text: 'M-a înțepat o albină? Spun imediat unui adult. Un prosop ud și rece pe locul înțepat ajută.', scena: '@gradina 👩 👦 🐝' },
    ],
    quiz: [
      { q: 'Te-ai zgâriat. Ce faci întâi?', v: ['spun unui adult', 'ascund zgârietura', 'pun pământ pe ea'], c: 0 },
      { q: 'Cu ce spălăm o zgârietură?', v: ['cu apă curată', 'cu apă din baltă', 'cu suc'], c: 0 },
      { q: 'La o arsură mică, ce face adultul?', v: ['ține locul sub apă rece care curge', 'pune gheață direct pe piele', 'nu face nimic'], c: 0 },
      { q: 'Ce ajută la o înțepătură de albină?', v: ['un prosop ud și rece', 'o pătură groasă', 'să alergi'], c: 0 },
    ],
  },
  {
    tema: 'natura',
    titlu: 'Natura curată',
    clip: 'natura',
    fise: [
      { titlu: 'Ce aduci, duci înapoi', text: 'Tot gunoiul se întoarce cu noi acasă, chiar și cojile de fructe. Pădurea nu are coșuri de gunoi.', scena: '@padure 👧 🎒 🗑️' },
      { titlu: 'Rămânem pe potecă', text: 'Mergem doar pe potecă. Așa nu călcăm plantele mici și nu speriem animalele.', scena: '@munte 👨 👦 🌿' },
      { titlu: 'Floarea de colț', text: 'Floarea de colț crește sus pe munte și este ocrotită de lege. O privim și o fotografiem, dar nu o culegem.', scena: '@munte 🧒 🏔️ 🌼' },
    ],
    quiz: [
      { q: 'Unde pui cojile de banană în pădure?', v: ['în punga mea, le iau acasă', 'le arunc în iarbă', 'le îngrop sub o piatră'], c: 0 },
      { q: 'De ce mergem doar pe potecă?', v: ['ca să nu călcăm plantele și să nu speriem animalele', 'ca să ne plictisim', 'pentru că așa e mai greu'], c: 0 },
      { q: 'Ce faci când vezi o floare de colț?', v: ['o privesc, nu o culeg', 'o culeg pentru acasă', 'o calc'], c: 0 },
      { q: 'Are pădurea coșuri de gunoi?', v: ['nu, gunoiul îl ducem acasă', 'da, sub fiecare copac', 'da, la fiecare pas'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Rucsacul pregătit de copil',
  text: 'Înaintea unei plimbări, lăsați-l pe copil să-și facă singur rucsacul, după lista cercetașului.',
  pasi: ['Faceți împreună lista: apă, gustare, geacă de ploaie, șapcă sau căciulă, fluier, plasture.', 'Copilul pune lucrurile și bifează lista.', 'Cântăriți rucsacul în mână: dacă e prea greu, scoateți ce nu trebuie.', 'Pe drum, întrebați-l unde e soarele și încotro mergeți.'],
};
