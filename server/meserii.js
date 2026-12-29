'use strict';
// „De-a meseriile”: copilul intră în pielea unuia dintre cei 25 de meseriași (doctor, pompier, mecanic, polițist,
// vânzător, profesor, pilot, șofer de autobuz, bucătar, veterinar, constructor, frizer, fermier, astronaut,
// programator, cofetar, poștaș, pictor, fotbalist, muzician, dentist, bibliotecar, pădurar, marinar, actor) și face o
// tură de lucru din sarcinile meseriei, pe măsura clasei lui (numere până la 10 la pregătitoare, până la 100 la clasa I,
// până la 1000 la a II-a, mai mari la a III-a și a IV-a), plus ce trebuie să știe orice copil (112, semaforul, ce mâncăm
// ca să fim sănătoși).
//  - 50 de niveluri pe meserie, în 5 trepte de câte 10 (meseria de bază, apoi 🥉 bronz, 🥈 argint, 🥇 aur, 💎 diamant).
//    La fiecare treaptă nouă copilul învață o „abilitate” nouă a meseriei (socoteli în doi pași, ochi de expert,
//    grupe și împărțeli, detectivul greșelilor); jumătate din tură e din abilitatea nouă, restul din cele de dinainte.
//    Nivelul 10, 20, 30, 40 și 50 e „🏆 Tura mare”: din toate abilitățile, câte puțin.
//  - mai multe sarcini (5 → 12), numere mai mari (în limita programei clasei), cronometru de la nivelul 4, care se
//    strânge încet în fiecare treaptă și nu scade sub 20 de secunde (+15 s când citește Kooli, în aplicație);
//  - nivelul următor se deschide cu cel puțin 2 stele; nivelurile 1–10 au rămas exact ca înainte (progresul vechi
//    rămâne valabil, iar cine terminase nivelul 10 are acum deschis nivelul 11);
//  - la fiecare tură, copilul poartă uniforma meseriei (casca, chipiul, boneta); la prima tură cu toate corecte
//    primește uniforma în garderobă și insigna meseriei; insigne și la nivelurile 5, 10, 20, 30, 40 și 50;
//  - bănuți pentru ture bune (cel puțin 1 stea), cu plafon pe zi, și un bonus mic la fiecare nivel trecut prima dată
//    (mai mare la sfârșitul fiecărei trepte).
// Răspunsurile corecte stau pe server; telefonul primește doar enunțul și variantele.
const crypto = require('node:crypto');
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');

const PE_TURA = 5; // sarcinile la nivelul 1
// Treptele: câte 10 niveluri; de la a doua, fiecare aduce o abilitate nouă a meseriei.
const TREPTE = [
  { icon: '🧰', nume: 'Meseria de bază', abilitate: 'Sarcinile meseriei', sufix: '' },
  { icon: '🥉', nume: 'Treapta de bronz', abilitate: 'Socoteli în doi pași', sufix: ' de bronz' },
  { icon: '🥈', nume: 'Treapta de argint', abilitate: 'Ochi de expert', sufix: ' de argint' },
  { icon: '🥇', nume: 'Treapta de aur', abilitate: 'Grupe și împărțeli', sufix: ' de aur' },
  { icon: '💎', nume: 'Treapta de diamant', abilitate: 'Detectivul meseriei', sufix: ' de diamant' },
];
const treaptaDe = (nivel) => Math.ceil(nivel / 10); // 1–5
// Cele 50 de niveluri: sarcinile și secundele pe sarcină. Nivelurile 1–10 sunt cele de la început (neschimbate).
// De la treapta a doua: 10, 11, apoi 12 sarcini; cronometrul pornește mai lejer la fiecare treaptă (abilitatea e nouă)
// și scade cu o secundă pe nivel, niciodată sub 20 s; tura mare (nivelul 20, 30…) are 12 sarcini și ceva mai mult timp.
const NIVELE_1_10 = [
  { sarcini: 5, sec: 0 }, { sarcini: 5, sec: 0 }, { sarcini: 6, sec: 0 }, { sarcini: 6, sec: 45 }, { sarcini: 7, sec: 40 },
  { sarcini: 7, sec: 35 }, { sarcini: 8, sec: 30 }, { sarcini: 8, sec: 30 }, { sarcini: 9, sec: 25 }, { sarcini: 10, sec: 25 },
];
const SEC_MIN = 20;
const SEC_START = { 2: 35, 3: 32, 4: 30, 5: 28 };
const SARCINI_TREAPTA = { 2: 10, 3: 11, 4: 12, 5: 12 };
const NIVELE = [
  ...NIVELE_1_10,
  ...Array.from({ length: 40 }, (_, k) => {
    const nivel = 11 + k;
    const t = treaptaDe(nivel);
    const p = nivel - 10 * (t - 1); // 1–10 în treaptă
    if (p === 10) return { sarcini: 12, sec: Math.max(SEC_MIN, SEC_START[t] - 5) };
    return { sarcini: SARCINI_TREAPTA[t], sec: Math.max(SEC_MIN, SEC_START[t] - (p - 1)) };
  }),
].map((n, k) => ({ ...n, treapta: treaptaDe(k + 1), mare: (k + 1) % 10 === 0 }));
const NR_NIVELE = NIVELE.length;
// Titlurile: cele 10 de la început, apoi aceleași cu treapta (Ucenic de bronz … Legendă de diamant).
const TITLURI_BAZA = ['Ucenic', 'Ajutor', 'Începător', 'Harnic', 'Priceput', 'Iscusit', 'Expert', 'Maestru', 'Campion', 'Legendă'];
const TITLURI = NIVELE.map((n, k) => TITLURI_BAZA[k % 10] + TREPTE[n.treapta - 1].sufix);
const titlu = (terminate) => (terminate ? TITLURI[terminate - 1] : 'Nou venit');
const BANI_NIVEL = 5; // bonus la prima trecere a unui nivel (o singură dată pe nivel)
const BANI_TREAPTA = 25; // și încă o dată la ultimul nivel al fiecărei trepte (10, 20, 30, 40, 50)
const BANI_NIVEL_10 = BANI_TREAPTA;
const BANUTI = { pe_tura: 3, ture_pe_zi: 5 };
// insignele de nivel: [nivel, semn]; textul: „⭐ Pompier: nivelul 5 – Priceput”
const INSIGNE_NIVEL = new Map([[5, '⭐'], [10, '🏆'], [20, '🥉'], [30, '🥈'], [40, '🥇'], [50, '💎']]);

const MESERII = [
  { id: 'doctor', icon: '🩺', nume: 'Doctor', loc: 'Cabinetul doctorului', fundal: '🏥', uniforma: 'boneta-doctor', insigna: '🩺 Doctor priceput' },
  { id: 'pompier', icon: '🚒', nume: 'Pompier', loc: 'Remiza de pompieri', fundal: '🔥', uniforma: 'casca-pompier', insigna: '🚒 Pompier curajos' },
  { id: 'mecanic', icon: '🔧', nume: 'Mecanic', loc: 'Atelierul auto', fundal: '🚗', uniforma: 'sapca-mecanic', insigna: '🔧 Mecanic iscusit' },
  { id: 'politist', icon: '👮', nume: 'Polițist', loc: 'Strada orașului', fundal: '🚦', uniforma: 'chipiu-politist', insigna: '👮 Polițist de nădejde' },
  { id: 'vanzator', icon: '🛒', nume: 'Vânzător', loc: 'Magazinul', fundal: '🏪', uniforma: 'cozoroc-vanzator', insigna: '🛒 Vânzător cinstit' },
  { id: 'profesor', icon: '👩‍🏫', nume: 'Profesor', loc: 'Clasa', fundal: '📚', uniforma: 'toca-profesor', insigna: '👩‍🏫 Profesor înțelept' },
  { id: 'pilot', icon: '✈️', nume: 'Pilot', loc: 'Cabina avionului', fundal: '☁️', uniforma: 'chipiu-pilot', insigna: '✈️ Pilot de încredere' },
  { id: 'sofer', icon: '🚌', nume: 'Șofer de autobuz', loc: 'Autobuzul', fundal: '🚏', uniforma: 'sapca-sofer', insigna: '🚌 Șofer atent' },
  { id: 'bucatar', icon: '👨‍🍳', nume: 'Bucătar', loc: 'Bucătăria restaurantului', fundal: '🍳', uniforma: 'toca-bucatar', insigna: '👨‍🍳 Bucătar priceput' },
  { id: 'veterinar', icon: '🐾', nume: 'Veterinar', loc: 'Cabinetul veterinar', fundal: '🐶', uniforma: 'boneta-veterinar', insigna: '🐾 Veterinar blând' },
  { id: 'constructor', icon: '👷', nume: 'Constructor', loc: 'Șantierul', fundal: '🏗️', uniforma: 'casca-constructor', insigna: '👷 Constructor harnic' },
  { id: 'frizer', icon: '💇', nume: 'Frizer', loc: 'Salonul', fundal: '✂️', uniforma: 'bandana-frizer', insigna: '💇 Frizer cu stil' },
  { id: 'fermier', icon: '🚜', nume: 'Fermier', loc: 'Ferma', fundal: '🌾', uniforma: 'palarie-fermier', insigna: '🚜 Fermier harnic' },
  { id: 'astronaut', icon: '🚀', nume: 'Astronaut', loc: 'Stația spațială', fundal: '🪐', uniforma: 'casca-astronaut', insigna: '🚀 Astronaut îndrăzneț' },
  { id: 'programator', icon: '💻', nume: 'Programator', loc: 'Biroul de programatori', fundal: '🖥️', uniforma: 'sapca-programator', insigna: '💻 Programator isteț' },
  { id: 'cofetar', icon: '🧁', nume: 'Cofetar', loc: 'Cofetăria', fundal: '🎂', uniforma: 'boneta-cofetar', insigna: '🧁 Cofetar dulce' },
  { id: 'postas', icon: '📮', nume: 'Poștaș', loc: 'Strada cu case', fundal: '✉️', uniforma: 'chipiu-postas', insigna: '📮 Poștaș de încredere' },
  { id: 'pictor', icon: '🎨', nume: 'Pictor', loc: 'Atelierul pictorului', fundal: '🖼️', uniforma: 'bereta-pictor', insigna: '🎨 Pictor talentat' },
  { id: 'fotbalist', icon: '⚽', nume: 'Fotbalist', loc: 'Stadionul', fundal: '🏟️', uniforma: 'bentita-fotbal', insigna: '⚽ Fotbalist fair-play' },
  { id: 'muzician', icon: '🎵', nume: 'Muzician', loc: 'Sala de concert', fundal: '🎼', uniforma: 'palarie-muzician', insigna: '🎵 Muzician cu ureche' },
  // cele 5 meserii noi (25 în total)
  { id: 'dentist', icon: '🦷', nume: 'Dentist', loc: 'Cabinetul stomatologic', fundal: '🪥', uniforma: 'boneta-dentist', insigna: '🦷 Dentist cu zâmbet' },
  { id: 'bibliotecar', icon: '📚', nume: 'Bibliotecar', loc: 'Biblioteca', fundal: '📖', uniforma: 'bereta-bibliotecar', insigna: '📚 Bibliotecar cititor' },
  { id: 'padurar', icon: '🌲', nume: 'Pădurar', loc: 'Pădurea', fundal: '🌳', uniforma: 'palarie-padurar', insigna: '🌲 Pădurar grijuliu' },
  { id: 'marinar', icon: '⚓', nume: 'Marinar', loc: 'Vaporul', fundal: '🌊', uniforma: 'boneta-marinar', insigna: '⚓ Marinar de nădejde' },
  { id: 'actor', icon: '🎭', nume: 'Actor', loc: 'Teatrul', fundal: '🎟️', uniforma: 'palarie-actor', insigna: '🎭 Actor talentat' },
];
const DUPA_ID = new Map(MESERII.map((m) => [m.id, m]));

// ---------------------------------------------------------------- unelte
// Cât de mari pot fi numerele, pe clasă (rândul) și nivel (coloana), în limita programei:
// pregătitoare 0–10, clasa I până la 100, a II-a până la 1000, a III-a până la 10 000, a IV-a până la 50 000
// (programa merge până la 1 000 000, dar numerele rămân potrivite poveștii: nu 500 000 de pasageri într-un avion).
// Primele 10 coloane sunt cele de la început; de la nivelul 11, rândurile cresc încet și se opresc la plafonul clasei.
const PLAFON = [
  [5, 6, 7, 8, 9, 10, 10, 10, 10, 10, ...Array(40).fill(10)],
  [10, 15, 20, 20, 30, 40, 50, 60, 80, 100, ...Array(40).fill(100)],
  [20, 30, 50, 80, 100, 200, 300, 500, 800, 1000, ...Array(40).fill(1000)],
  [50, 100, 200, 300, 500, 600, 700, 800, 900, 1000,
    1000, 1000, 1500, 1500, 2000, 2000, 2500, 2500, 3000, 3000,
    3500, 4000, 4000, 4500, 5000, 5000, 5500, 6000, 6500, 7000,
    7000, 7500, 8000, 8000, 8500, 9000, 9000, 9500, 10000, 10000, ...Array(10).fill(10000)],
  [100, 200, 500, 1000, 1000, 2000, 3000, 5000, 8000, 10000,
    10000, 10000, 12000, 12000, 15000, 15000, 18000, 20000, 20000, 20000,
    22000, 25000, 25000, 28000, 30000, 30000, 32000, 35000, 35000, 35000,
    38000, 40000, 40000, 42000, 45000, 45000, 48000, 50000, 50000, 50000, ...Array(10).fill(50000)],
];
// plafonul programei, pe clasă (testele verifică să nu fie depășit)
const PROGRAMA = [10, 100, 1000, 10000, 1000000];
const MAX_NIVEL = (nivel) => PLAFON.map((rand) => rand[nivel - 1]);
let MAX = [10, 20, 100, 1000, 1000]; // se schimbă după nivelul turei (vezi cuNivel)
/** Generează sarcinile cu numerele nivelului dat (sincron, deci fără amestec între ture). */
function cuNivel(nivel, f) {
  const inainte = MAX;
  MAX = MAX_NIVEL(nivel);
  try {
    return f();
  } finally {
    MAX = inainte;
  }
}
const nr = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const amesteca = (l, r) => {
  const a = [...l];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const alege = (l, r) => l[Math.floor(r() * l.length)];
/** O sarcină: variantele amestecate, cu indexul celei corecte. */
function sarcina(r, { scena, text, rostit, corect, gresite }) {
  const choices = amesteca([corect, ...gresite.filter((g) => String(g) !== String(corect))].slice(0, 4).map(String), r);
  // fără variante repetate
  const unice = [...new Set(choices)];
  return { scena, text, rostit: rostit || null, choices: unice, corect: unice.indexOf(String(corect)) };
}
/** Variante numerice apropiate de rezultat (niciodată negative). */
function aproape(r, x, cate = 2) {
  const out = new Set();
  for (let k = 0; out.size < cate && k < 50; k++) {
    const d = nr(r, 1, x > 20 ? 10 : 3) * (r() < 0.5 ? -1 : 1);
    if (x + d >= 0 && x + d !== x) out.add(x + d);
  }
  return [...out];
}
/** Adunare sau scădere potrivită clasei: { a, b, rez }. */
function suma(r, g) {
  const m = MAX[g];
  const a = nr(r, 1, Math.floor(m * 0.6));
  const b = nr(r, 1, m - a);
  return { a, b, rez: a + b };
}
function diferenta(r, g) {
  const m = MAX[g];
  const a = nr(r, 3, m);
  const b = nr(r, 1, a - 1);
  return { a, b, rez: a - b };
}
const emoji = (e, n) => Array.from({ length: n }, () => e).join(' ');
// cunoștințe: [întrebare, corect, greșite…], potrivite pentru toți
const cunoaste = (r, l) => {
  const [text, corect, ...gresite] = alege(l, r);
  return { text, corect, gresite };
};

// „20 de găini”, „o găină”, „un câine”: numărul cu substantivul, corect în română
const de = (n) => (n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : '');
const cate = (n, unu, multe, fem = true) => (n === 1 ? `${fem ? 'o' : 'un'} ${unu}` : `${n}${de(n)} ${multe}`);
const lei = (n) => (n === 1 ? '1 leu' : `${n}${de(n)} lei`);
/** Un șir care se repetă (AB AB A… sau ABC ABC…): ce urmează? */
function model(r, g, set) {
  const n = g >= 2 ? 3 : 2;
  const elem = amesteca(set, r).slice(0, n);
  const lung = 2 * n + nr(r, 0, n - 1);
  const sir = Array.from({ length: lung }, (_, i) => elem[i % n]);
  const urm = elem[lung % n];
  return { sir: sir.join(' '), urm, alte: amesteca(set.filter((x) => x !== urm), r).slice(0, 2) };
}

// ---------------------------------------------------------------- sarcinile fiecărei meserii
const SARCINI = {
  doctor: [
    (r) => sarcina(r, { scena: '🤒', ...cunoaste(r, [
      ['Pacientul are febră. Cu ce îi măsori temperatura?', '🌡️ Termometrul', '🔨 Ciocanul', '🧽 Buretele'],
      ['Vrei să asculți inima pacientului. Ce folosești?', '🩺 Stetoscopul', '🪥 Periuța', '✂️ Foarfeca'],
      ['Copilul s-a julit la genunchi. Ce îi pui?', '🩹 Un plasture', '🧦 O șosetă', '🍬 O bomboană'],
      ['Pe cine trimiți pacientul care are o carie?', '🦷 La dentist', '🧑‍🍳 La bucătar', '💇 La frizer'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 8);
        return sarcina(r, { scena: emoji('🧑‍🦱', n), text: 'Câți pacienți așteaptă la cabinet?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, Math.min(g, 2));
      return sarcina(r, { scena: '💊', text: `Pacientul ia ${cate(a, 'pastilă', 'pastile')} dimineața și ${cate(b, 'pastilă', 'pastile')} seara. Câte pastile ia într-o zi?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🪑', text: `În sala de așteptare sunt ${cate(a, 'pacient', 'pacienți', false)}. ${b === 1 ? 'Intră unul' : `Intră ${b}`} la doctor. Câți mai așteaptă?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => g === 0
      ? sarcina(r, { scena: '🌡️', ...cunoaste(r, [['Ce faci când ești răcit?', '🛌 Stau în pat și mă odihnesc', '⛄ Mă joc afară în zăpadă', '🍦 Mănânc înghețată']]) })
      : sarcina(r, { scena: '🌡️', text: 'Care temperatură arată că pacientul are febră?', corect: '39 de grade', gresite: ['36 de grade', '35 de grade'] }),
    (r) => sarcina(r, { scena: '🍎', ...cunoaste(r, [
      ['Ce te ajută să fii sănătos?', '🥦 Legumele și fructele', '🍭 Multe dulciuri', '🥤 Sucul în fiecare zi'],
      ['Când ne spălăm pe mâini?', '🧼 Înainte de masă', '😴 Doar seara', '🙅 Niciodată'],
      ['De câte ori pe zi ne spălăm pe dinți?', 'De două ori', 'O dată pe săptămână', 'Deloc'],
    ]) }),
  ],
  pompier: [
    (r) => sarcina(r, { scena: '☎️', ...cunoaste(r, [
      ['La ce număr suni când e un incendiu?', '112', '123', '999'],
      ['Ce faci dacă vezi fum în casă?', '🏃 Ies afară și chem un adult', '🛏️ Mă ascund sub pat', '🎮 Mă joc mai departe'],
      ['Cu ce stinge pompierul focul?', '💧 Cu apă, din furtun', '🍃 Cu frunze', '📄 Cu hârtie'],
    ]) }),
    (r, g) => {
      const m = Math.min(MAX[g], g >= 2 ? 30 : 10);
      const sus = nr(r, 3, m);
      const scara = nr(r, 1, sus - 1);
      return sarcina(r, { scena: '🏢🔥', text: `Focul este la etajul ${sus}. Scara a ajuns la etajul ${scara}. Câte etaje mai are de urcat?`, corect: sus - scara, gresite: aproape(r, sus - scara) });
    },
    (r, g) => {
      if (g < 2) {
        const n = nr(r, 2, g === 0 ? 7 : 12);
        return sarcina(r, { scena: emoji('🪣', n), text: 'Câte găleți cu apă au pregătit pompierii?', corect: n, gresite: aproape(r, n) });
      }
      const n = nr(r, 2, g >= 3 ? 9 : 5);
      const l = alege([2, 5, 10], r);
      return sarcina(r, { scena: '🪣💧', text: `Fiecare găleată are ${l} litri de apă. Câți litri sunt în ${n} găleți?`, corect: n * l, gresite: aproape(r, n * l) });
    },
    (r, g) => {
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🚒', text: `La remiză sunt ${cate(a, 'pompier', 'pompieri', false)}. Mai ${b === 1 ? 'vine unul' : `vin ${b}`}. Câți pompieri sunt acum?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🧯', ...cunoaste(r, [
      ['Ce nu are voie să facă un copil?', '🔥 Să se joace cu chibriturile', '📚 Să citească', '🎨 Să deseneze'],
      ['Ce poartă pompierul pe cap?', '⛑️ O cască', '🎩 Un joben', '👑 O coroană'],
    ]) }),
  ],
  mecanic: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🛞', n), text: 'Câte roți sunt în atelier?', corect: n, gresite: aproape(r, n) });
      }
      const n = nr(r, 2, g >= 2 ? 9 : 4);
      return sarcina(r, { scena: '🚗', text: g >= 2 ? `O mașină are 4 roți. Câte roți au ${n} mașini?` : `O mașină are 4 roți. Câte roți au ${n} mașini? Adună: 4 + 4…`, corect: 4 * n, gresite: aproape(r, 4 * n) });
    },
    (r) => sarcina(r, { scena: '🧰', ...cunoaste(r, [
      ['Roata s-a dezumflat. Cu ce o umfli?', '🎈 Cu pompa', '🪥 Cu periuța', '🥄 Cu lingura'],
      ['Cu ce strângi un șurub?', '🔧 Cu cheia', '🍴 Cu furculița', '🖍️ Cu creionul'],
      ['Ce formă are roata?', '⚪ Cerc', '🔺 Triunghi', '🟥 Pătrat'],
    ]) }),
    (r, g) => {
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '⛽', text: `Rezervorul are ${cate(a, 'litru', 'litri', false)} de benzină. Mecanicul mai pune ${cate(b, 'litru', 'litri', false)}. Câți litri sunt acum?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🔩', text: `Mecanicul avea ${cate(a, 'șurub', 'șuruburi', false)}. A folosit ${cate(b, 'șurub', 'șuruburi', false)}. Câte i-au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🚦', ...cunoaste(r, [
      ['Ce trebuie să aibă o mașină noaptea?', '💡 Farurile aprinse', '🎈 Baloane', '🌸 Flori'],
      ['Ce purtăm în mașină, ca să fim în siguranță?', '🪢 Centura de siguranță', '🧣 Fularul', '🧤 Mănușile'],
    ]) }),
  ],
  politist: [
    (r) => sarcina(r, { scena: '🚦', ...cunoaste(r, [
      ['Semaforul pentru pietoni e roșu. Ce faci?', '✋ Aștept pe trotuar', '🏃 Traversez în fugă', '⚽ Mă joc pe stradă'],
      ['Pe unde traversăm strada?', '🦓 Pe trecerea de pietoni', '🌳 Printre mașini', '🚗 Pe oriunde'],
      ['La ce culoare a semaforului traversăm?', '🟢 Verde', '🔴 Roșu', '🟡 Galben'],
    ]) }),
    (r, g) => {
      const n = nr(r, 2, g === 0 ? 8 : 15);
      return sarcina(r, { scena: emoji('🚗', Math.min(n, 15)), text: 'Câte mașini au trecut pe stradă?', corect: n, gresite: aproape(r, n) });
    },
    (r) => {
      const copii = [['🧢', 'șapcă roșie', 'ghiozdan albastru'], ['👒', 'pălărie galbenă', 'rochie verde'], ['🧣', 'fular dungat', 'geacă portocalie']];
      const [e, a, b] = alege(copii, r);
      const alti = copii.filter((x) => x[1] !== a).map((x) => `Copilul cu ${x[1]} și ${x[2]}`);
      return sarcina(r, { scena: `${e}🔍`, text: `Un copil s-a rătăcit. Mama spune că poartă ${a} și ${b}. Pe cine cauți?`, corect: `Copilul cu ${a} și ${b}`, gresite: alti });
    },
    (r, g) => {
      if (g === 0) return sarcina(r, { scena: '🚓', ...cunoaste(r, [['Pe cine chemi dacă te-ai rătăcit?', '👮 Un polițist', '🐶 Un cățel', '🦆 O rață']]) });
      const lim = alege([30, 50], r);
      const v = [lim - 10, lim, lim + 20];
      return sarcina(r, { scena: '📟', text: `Pe stradă, viteza maximă este ${lim}. Ce mașină merge prea repede?`, corect: `Mașina cu ${lim + 20}`, gresite: v.slice(0, 2).map((x) => `Mașina cu ${x}`) });
    },
    (r) => sarcina(r, { scena: '🦺', ...cunoaste(r, [
      ['Ce faci dacă un străin te cheamă cu el?', '🙅 Nu merg și spun unui adult', '🍬 Merg dacă îmi dă bomboane', '🤐 Nu spun nimănui'],
      ['Ce te ajută să fii văzut seara pe stradă?', '🦺 Haine cu benzi care strălucesc', '🕶️ Ochelarii de soare', '🖤 Hainele negre'],
    ]) }),
  ],
  vanzator: [
    (r, g) => {
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🍎🥖', text: `Un client cumpără mere de ${lei(a)} și pâine de ${lei(b)}. Cât plătește în total?`, corect: lei(rez), gresite: aproape(r, rez).map(lei) });
    },
    (r, g) => {
      const m = MAX[Math.max(g, 1)];
      const plata = g === 0 ? 10 : alege([10, 20, 50, 100].filter((x) => x <= m), r);
      const pret = nr(r, 1, plata - 1);
      return sarcina(r, { scena: '💵', text: `Produsul costă ${lei(pret)}. Clientul îți dă ${lei(plata)}. Cât rest îi dai?`, corect: lei(plata - pret), gresite: aproape(r, plata - pret).map(lei) });
    },
    (r) => sarcina(r, { scena: '🧺', ...cunoaste(r, [
      ['Pe ce raft pui morcovul?', '🥕 La legume', '🍰 La prăjituri', '🧸 La jucării'],
      ['Pe ce raft pui banana?', '🍌 La fructe', '🥛 La lactate', '🧴 La detergenți'],
      ['Pe ce raft pui laptele?', '🥛 La lactate', '🍎 La fructe', '🖍️ La rechizite'],
    ]) }),
    (r, g) => {
      const p = [nr(r, 2, MAX[g] / 2), 0, 0];
      p[1] = p[0] + nr(r, 1, 5);
      p[2] = p[1] + nr(r, 1, 5);
      const [ieftin] = p;
      return sarcina(r, { scena: '🏷️', text: 'Care produs este cel mai ieftin?', corect: `Mingea de ${lei(ieftin)}`, gresite: [`Păpușa de ${lei(p[1])}`, `Trenulețul de ${lei(p[2])}`] });
    },
    (r, g) => {
      const n = nr(r, 2, g === 0 ? 9 : 15);
      return sarcina(r, { scena: emoji('🥚', Math.min(n, 15)), text: 'Câte ouă sunt pe raft?', corect: n, gresite: aproape(r, n) });
    },
  ],
  profesor: [
    (r, g) => {
      if (g === 0) {
        const [e, cuv, lit, ...gr] = alege([['🍎', 'măr', 'M', 'A', 'S'], ['🐱', 'pisică', 'P', 'M', 'T'], ['🌞', 'soare', 'S', 'O', 'L'], ['🏠', 'casă', 'C', 'A', 'B']], r);
        return sarcina(r, { scena: e, text: `Cu ce literă începe cuvântul „${cuv}”?`, corect: lit, gresite: gr });
      }
      const { a, b, rez } = suma(r, g);
      const gresit = r() < 0.5;
      const scris = gresit ? (rez + 3 <= MAX[g] ? rez + nr(r, 1, 3) : rez - nr(r, 1, 3)) : rez;
      return sarcina(r, { scena: '📝', text: `Un elev a scris: ${a} + ${b} = ${scris}. Este corect?`, corect: gresit ? `Greșit, este ${rez}` : 'Corect', gresite: gresit ? ['Corect', `Greșit, este ${rez + 10}`] : [`Greșit, este ${rez + 1}`, `Greșit, este ${rez - 1}`] });
    },
    (r, g) => g === 0
      ? sarcina(r, { scena: '🔤', ...cunoaste(r, [['Care dintre acestea este o vocală?', 'A', 'B', 'M'], ['Care dintre acestea este o vocală?', 'O', 'T', 'R'], ['Care dintre acestea este o vocală?', 'U', 'S', 'P']]) })
      : sarcina(r, { scena: '✏️', ...cunoaste(r, [
        ['Care cuvânt este scris corect?', 'copii', 'copi', 'coppi'],
        ['Care cuvânt este scris corect?', 'ceapă', 'ciapă', 'cheapă'],
        ['Care cuvânt este scris corect?', 'chibrit', 'cibrit', 'chibrid'],
        ['Care cuvânt este scris corect?', 'ghiozdan', 'giozdan', 'ghiozdam'],
        ['Cum începe corect propoziția?', 'Ana are un câine.', 'ana are un câine.', 'ana Are un câine.'],
      ]) }),
    (r, g) => {
      const { a, b, rez } = suma(r, Math.min(g, 2));
      return sarcina(r, { scena: '👧👦', text: `În clasă sunt ${cate(a, 'fată', 'fete')} și ${cate(b, 'băiat', 'băieți', false)}. Câți elevi sunt în total?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🏫', ...cunoaste(r, [
      ['Ce faci când vrei să spui ceva la oră?', '✋ Ridic mâna', '📢 Strig tare', '🙉 Vorbesc peste ceilalți'],
      ['Un coleg nu înțelege tema. Ce faci?', '🤝 Îl ajut', '😝 Râd de el', '🙈 Mă prefac că nu văd'],
    ]) }),
    (r, g) => {
      const z = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
      const i = nr(r, 0, 5);
      return g === 0
        ? sarcina(r, { scena: '📅', text: `Azi este ${z[i]}. Ce zi este mâine?`, corect: z[i + 1], gresite: [z[(i + 2) % 7], z[(i + 6) % 7]] })
        : sarcina(r, { scena: '📅', text: `Ieri a fost ${z[(i + 6) % 7]}. Ce zi este azi?`, corect: z[i], gresite: [z[(i + 1) % 7], z[(i + 5) % 7]] });
    },
  ],
  pilot: [
    (r, g) => {
      const n = nr(r, 2, g === 0 ? 8 : 12);
      return sarcina(r, { scena: emoji('☁️', n), text: 'Prin câți nori trece avionul?', corect: n, gresite: aproape(r, n) });
    },
    (r) => sarcina(r, { scena: '🧭', ...cunoaste(r, [
      ['Ce zboară pe cer?', '✈️ Avionul', '🚂 Trenul', '🚢 Vaporul'],
      ['Unde aterizează avionul?', '🛬 Pe aeroport', '🏊 În piscină', '🛒 La magazin'],
      ['Ce ne arată busola?', '🧭 Punctele cardinale', '⏰ Ora', '🌡️ Temperatura'],
    ]) }),
    (r, g) => {
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🧳', text: `În avion urcă ${cate(a, 'pasager', 'pasageri', false)}, apoi încă ${cate(b, 'pasager', 'pasageri', false)}. Câți pasageri sunt în avion?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '🗺️', ...cunoaste(r, [['Care este capitala României?', 'București', 'Cluj-Napoca', 'Iași'], ['Ce mare se află lângă România?', 'Marea Neagră', 'Marea Roșie', 'Marea Albă'], ['Ce fluviu trece prin sudul României?', 'Dunărea', 'Nilul', 'Rinul']]) })
      : sarcina(r, { scena: '🛫', ...cunoaste(r, [['Ce avem nevoie ca să zburăm cu avionul?', '🎫 Bilet', '🪣 Găleată', '🧸 Ursuleț'], ['Unde stă pilotul?', '👨‍✈️ În cabină, în față', '🧳 La bagaje', '🪟 Pe aripă']]) }),
    (r, g) => {
      const ore = nr(r, 1, 4);
      const start = nr(r, 6, 12);
      return g === 0
        ? sarcina(r, { scena: '🕐', text: 'Avionul pleacă dimineața. Când e dimineața?', corect: '🌅 Când răsare soarele', gresite: ['🌙 Când e lună pe cer', '🌇 Când apune soarele'] })
        : sarcina(r, { scena: '🕐', text: `Avionul pleacă la ora ${start} și zboară ${ore} ${ore === 1 ? 'oră' : 'ore'}. La ce oră aterizează?`, corect: `La ora ${start + ore}`, gresite: [`La ora ${start + ore + 1}`, `La ora ${start + ore - 1 === start ? start + ore + 2 : start + ore - 1}`] });
    },
  ],
  sofer: [
    (r, g) => {
      const m = Math.min(MAX[g], g === 0 ? 10 : 50);
      const a = nr(r, 3, m - 2);
      const coboara = nr(r, 1, a - 1);
      const urca = nr(r, 0, m - (a - coboara));
      const rez = a - coboara + urca;
      return sarcina(r, { scena: '🚏', text: `În autobuz sunt ${cate(a, 'călător', 'călători', false)}. La stație coboară ${coboara} și urcă ${urca}. Câți călători sunt acum?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🚌', ...cunoaste(r, [
      ['Ce faci în autobuz, când merge?', '🙋 Mă țin de bară', '🤸 Fac tumbe', '🗣️ Îl strig pe șofer'],
      ['Cui îi oferi locul în autobuz?', '👵 Unei bunicuțe', '🧑 Unui tânăr grăbit', '🎒 Ghiozdanului'],
      ['Unde aștepți autobuzul?', '🚏 În stație', '🛣️ În mijlocul drumului', '🌳 În pădure'],
    ]) }),
    (r, g) => {
      const n = nr(r, 3, g === 0 ? 6 : 9);
      const k = nr(r, 1, n);
      const ord = ['prima', 'a doua', 'a treia', 'a patra', 'a cincea', 'a șasea', 'a șaptea', 'a opta', 'a noua'];
      return sarcina(r, { scena: emoji('🚏', n), text: `Ana coboară la stația ${ord[k - 1]}. Câte stații trece autobuzul până acolo, cu tot cu a ei?`, corect: k, gresite: aproape(r, k) });
    },
    (r, g) => {
      if (g < 2) {
        const n = nr(r, 2, g === 0 ? 8 : 14);
        return sarcina(r, { scena: emoji('🎫', Math.min(n, 14)), text: 'Câte bilete a vândut șoferul?', corect: n, gresite: aproape(r, n) });
      }
      const n = nr(r, 2, 9);
      const p = alege([2, 3, 4, 5], r);
      return sarcina(r, { scena: '🎫', text: `Un bilet costă ${lei(p)}. Cât costă ${n} bilete?`, corect: lei(n * p), gresite: aproape(r, n * p).map(lei) });
    },
    (r) => sarcina(r, { scena: '🚦', ...cunoaste(r, [
      ['Semaforul e roșu. Ce face șoferul?', '🛑 Oprește', '💨 Accelerează', '🎵 Claxonează și trece'],
      ['Ce semn arată că pietonii traversează pe acolo?', '🦓 Trecerea de pietoni', '⛽ Benzinăria', '🅿️ Parcarea'],
    ]) }),
  ],
  // ---------------------------------------------------------------- cele 12 meserii noi (20 în total)
  bucatar: [
    (r) => sarcina(r, { scena: '🍲', ...cunoaste(r, [
      ['Ce pui în ciorbă?', '🥕 Morcovi', '🧸 Jucării', '🧦 Șosete'],
      ['Din ce se face omleta?', '🥚 Din ouă', '🍌 Din banane', '🧊 Din gheață'],
      ['Unde păstrăm laptele, ca să nu se strice?', '🧊 În frigider', '☀️ La soare', '🛏️ Sub pat'],
      ['Ce faci înainte să gătești?', '🧼 Mă spăl pe mâini', '🎮 Mă joc pe telefon', '🐶 Mângâi cățelul'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🍅', n), text: 'Câte roșii ai pentru salată?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, Math.min(g, 2));
      return sarcina(r, { scena: '🥚', text: `Pentru clătite îți trebuie ${cate(a, 'ou', 'ouă', false)}, iar pentru prăjitură ${cate(b, 'ou', 'ouă', false)}. Câte ouă îți trebuie în total?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      if (g >= 2) {
        const k = nr(r, 2, 5);
        const n = nr(r, 2, g >= 3 ? 9 : 5);
        return sarcina(r, { scena: '🍽️', text: `Pe fiecare farfurie pui ${cate(k, 'chiftea', 'chiftele')}. Câte chiftele pui pe ${n} farfurii?`, corect: k * n, gresite: aproape(r, k * n) });
      }
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🥞', text: `Ai făcut ${cate(a, 'clătită', 'clătite')}. Copiii au mâncat ${cate(b, 'clătită', 'clătite')}. Câte clătite au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      if (g === 0) return sarcina(r, { scena: '🍋', ...cunoaste(r, [['Ce gust are lămâia?', 'Acru', 'Dulce', 'Sărat'], ['Ce gust are mierea?', 'Dulce', 'Acru', 'Amar'], ['Ce gust are sarea?', 'Sărat', 'Dulce', 'Acru']]) });
      const tot = alege([20, 30, 40, 45, 50, 60], r);
      const a = 5 * nr(r, 1, tot / 5 - 1);
      return sarcina(r, { scena: '⏲️', text: `Prăjitura stă în cuptor ${tot} de minute. A stat deja ${a}${de(a)} minute. Câte minute mai are?`, corect: tot - a, gresite: aproape(r, tot - a) });
    },
    (r) => sarcina(r, { scena: '🔥', ...cunoaste(r, [
      ['Oala e fierbinte. Cu ce o iei de pe aragaz?', '🧤 Cu mănușa de bucătărie', '✋ Cu mâna goală', '📄 Cu o foaie'],
      ['Ce mâncăm ca să creștem sănătoși?', '🥗 Legume, fructe și supă', '🍟 Doar cartofi prăjiți', '🍬 Doar bomboane'],
      ['Ce facem cu resturile de coji de legume?', '♻️ Le punem la compost sau la gunoi', '🪟 Le aruncăm pe geam', '🛋️ Le ascundem sub canapea'],
    ]) }),
  ],
  veterinar: [
    (r) => sarcina(r, { scena: '🐰', ...cunoaste(r, [
      ['Ce mănâncă iepurașul?', '🥕 Morcovi', '🍫 Ciocolată', '🍕 Pizza'],
      ['Ce animal face „ham-ham”?', '🐶 Câinele', '🐱 Pisica', '🐮 Vaca'],
      ['Cum se numește puiul vacii?', 'Vițel', 'Mânz', 'Ied'],
      ['Cum se numește puiul calului?', 'Mânz', 'Vițel', 'Purcel'],
      ['Ce animal are pene?', '🐔 Găina', '🐶 Câinele', '🐟 Peștele'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🐾', n), text: 'Câte lăbuțe vezi?', corect: n, gresite: aproape(r, n) });
      }
      if (g === 1) {
        const n = nr(r, 2, 5);
        return sarcina(r, { scena: emoji('🐔', n), text: `O găină are 2 picioare. Câte picioare au ${n} găini?`, corect: 2 * n, gresite: aproape(r, 2 * n) });
      }
      const n = nr(r, 2, 9);
      return sarcina(r, { scena: '🐕', text: `Un câine are 4 lăbuțe. Câte lăbuțe au ${n} câini?`, corect: 4 * n, gresite: aproape(r, 4 * n) });
    },
    (r, g) => {
      const { a, b, rez } = suma(r, Math.min(g, 1));
      return sarcina(r, { scena: '🐱🐶', text: `Azi au venit la cabinet ${cate(a, 'pisică', 'pisici')} și ${cate(b, 'câine', 'câini', false)}. Câte animale au venit?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const { a, b, rez } = diferenta(r, Math.min(g, 2));
      return sarcina(r, { scena: '🦴', text: `Veterinarul avea ${cate(a, 'recompensă', 'recompense')} pentru cățeii cuminți. A dat ${cate(b, 'recompensă', 'recompense')}. Câte i-au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🐠', ...cunoaste(r, [
      ['Unde trăiește peștișorul?', '💧 În apă', '🌳 În copac', '🏜️ În nisip'],
      ['Cât de des primește cățelul apă proaspătă?', 'În fiecare zi', 'O dată pe lună', 'Niciodată'],
      ['Ce animal sălbatic trăiește în pădure?', '🐻 Ursul', '🐄 Vaca', '🐑 Oaia'],
      ['Cum ne purtăm cu animalele?', '🤗 Cu blândețe', '🦶 Le lovim', '📢 Le speriem'],
    ]) }),
  ],
  constructor: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🧱', n), text: 'Câte cărămizi sunt pe șantier?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🧱', text: `Ieri ai zidit ${cate(a, 'cărămidă', 'cărămizi')}, iar azi ${cate(b, 'cărămidă', 'cărămizi')}. Câte cărămizi ai zidit?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🏠', ...cunoaste(r, [
      ['Ce formă are acoperișul casei?', '🔺 Triunghi', '⚪ Cerc', '⭐ Stea'],
      ['Câte colțuri are un pătrat?', '4', '3', '5'],
      ['Câte laturi are un triunghi?', '3', '4', '2'],
      ['Ce formă are roata betonierei?', '⚪ Cerc', '🟥 Pătrat', '🔺 Triunghi'],
    ]) }),
    (r, g) => {
      if (g >= 2) {
        const n = nr(r, 2, g >= 3 ? 9 : 5);
        const k = nr(r, 2, 6);
        return sarcina(r, { scena: '🏢', text: `Blocul are ${n} etaje. Pe fiecare etaj sunt ${cate(k, 'fereastră', 'ferestre')}. Câte ferestre are blocul?`, corect: n * k, gresite: aproape(r, n * k) });
      }
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🪣', text: `Pe șantier erau ${cate(a, 'sac', 'saci', false)} de ciment. S-au folosit ${cate(b, 'sac', 'saci', false)}. Câți saci au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      if (g === 0) return sarcina(r, { scena: '🔨', ...cunoaste(r, [['Cu ce bați un cui?', '🔨 Cu ciocanul', '🥄 Cu lingura', '🧸 Cu ursulețul'], ['Cu ce urci pe acoperiș?', '🪜 Cu scara', '🛝 Cu toboganul', '🛼 Cu patinele']]) });
      const m = g >= 3 ? 100 : 20;
      const a = nr(r, 6, m);
      const b = nr(r, 2, a - 1);
      return sarcina(r, { scena: '📏', text: `O scândură are ${a}${de(a)} metri, iar alta ${b}${de(b)} metri. Cu câți metri este mai lungă prima?`, corect: a - b, gresite: aproape(r, a - b) });
    },
    (r) => sarcina(r, { scena: '⛑️', ...cunoaste(r, [
      ['Ce poartă constructorul pe cap?', '⛑️ Cască de protecție', '🎀 Fundiță', '👒 Pălărie de plajă'],
      ['Cu ce măsori un perete?', '📏 Cu metrul', '⏰ Cu ceasul', '🌡️ Cu termometrul'],
      ['Se joacă copiii pe un șantier?', '🚫 Nu, e periculos', '✅ Da, oricând', '🌙 Doar noaptea'],
    ]) }),
  ],
  frizer: [
    (r) => sarcina(r, { scena: '💈', ...cunoaste(r, [
      ['Cu ce tunzi părul?', '✂️ Cu foarfeca', '🔨 Cu ciocanul', '🥄 Cu lingura'],
      ['Cu ce usuci părul?', '💨 Cu uscătorul', '🧊 Cu gheața', '📚 Cu o carte'],
      ['Cu ce piepteni părul?', '🪮 Cu pieptenele', '🍴 Cu furculița', '🖌️ Cu pensula'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🪑', n), text: 'Câte scaune sunt în salon?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, Math.min(g, 1));
      return sarcina(r, { scena: '💇', text: `Dimineața au venit ${cate(a, 'client', 'clienți', false)}, iar după-amiaza ${cate(b, 'client', 'clienți', false)}. Câți clienți au venit azi?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const m = Math.min(MAX[g], 10);
      const a = nr(r, 1, m);
      let b = nr(r, 1, m);
      if (b === a) b = a === m ? a - 1 : a + 1;
      return sarcina(r, { scena: '👧👨', text: `La coadă așteaptă ${cate(a, 'copil', 'copii', false)} și ${cate(b, 'adult', 'adulți', false)}. Cine sunt mai mulți?`, corect: a > b ? 'Copiii' : 'Adulții', gresite: [a > b ? 'Adulții' : 'Copiii', 'Sunt la fel de mulți'] });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 8);
        return sarcina(r, { scena: emoji('🪮', n), text: 'Câți piepteni are frizerul?', corect: n, gresite: aproape(r, n) });
      }
      const plata = g === 1 ? alege([10, 20], r) : alege([20, 50, 100], r);
      const pret = nr(r, Math.max(1, plata / 4), plata - 1);
      return sarcina(r, { scena: '💵', text: `Tunsoarea costă ${lei(pret)}. Clientul plătește cu ${lei(plata)}. Cât rest primește?`, corect: lei(plata - pret), gresite: aproape(r, plata - pret).map(lei) });
    },
    (r) => sarcina(r, { scena: '🧴', ...cunoaste(r, [
      ['Cu ce ne spălăm pe cap?', '🧴 Cu șampon', '🧃 Cu suc', '🍯 Cu miere'],
      ['Pieptenele nostru îl folosim…', 'Doar noi', 'Toți colegii', 'Doar cățelul'],
      ['Ce faci ca să ai părul curat?', '🚿 Îl spăl des', '🙈 Nu-l spăl niciodată', '🍝 Pun sos pe el'],
    ]) }),
  ],
  fermier: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🐔', n), text: 'Câte găini sunt în ogradă?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🐔🦆', text: `În ogradă sunt ${cate(a, 'găină', 'găini')} și ${cate(b, 'rață', 'rațe')}. Câte păsări sunt?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🐄', ...cunoaste(r, [
      ['Ce ne dă vaca?', '🥛 Lapte', '🥚 Ouă', '🍯 Miere'],
      ['Ce ne dă găina?', '🥚 Ouă', '🥛 Lapte', '🧶 Lână'],
      ['Ce ne dă oaia?', '🧶 Lână', '🥚 Ouă', '🍯 Miere'],
      ['Ce ne dă albina?', '🍯 Miere', '🥛 Lapte', '🧶 Lână'],
    ]) }),
    (r, g) => {
      if (g >= 2) {
        const n = nr(r, 2, g >= 3 ? 9 : 5);
        const k = nr(r, 2, g >= 3 ? 10 : 5);
        return sarcina(r, { scena: '🧺🍎', text: `Ai ${n} coșuri cu câte ${cate(k, 'măr', 'mere', false)}. Câte mere ai?`, corect: n * k, gresite: aproape(r, n * k) });
      }
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🌳', text: `În pom erau ${cate(a, 'măr', 'mere', false)}. Ai cules ${cate(b, 'măr', 'mere', false)}. Câte mere au rămas în pom?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🌱', ...cunoaste(r, [
      ['În ce anotimp culegem strugurii?', '🍂 Toamna', '❄️ Iarna', '🌸 Primăvara'],
      ['În ce anotimp înfloresc pomii?', '🌸 Primăvara', '🍂 Toamna', '❄️ Iarna'],
      ['Ce îi trebuie unei plante ca să crească?', '💧☀️ Apă și soare', '🍫 Ciocolată', '🧊 Gheață'],
      ['Cu ce ară fermierul câmpul?', '🚜 Cu tractorul', '🚲 Cu bicicleta', '🛴 Cu trotineta'],
    ]) }),
    (r, g) => {
      if (g === 0) return sarcina(r, { scena: '🐔', ...cunoaste(r, [['Câte picioare are o găină?', '2', '4', '6'], ['Câte picioare are o vacă?', '4', '2', '6']]) });
      const n = nr(r, 2, g >= 2 ? 9 : 4);
      return sarcina(r, { scena: emoji('🐑', Math.min(n, 9)), text: `O oaie are 4 picioare. Câte picioare au ${n} oi?`, corect: 4 * n, gresite: aproape(r, 4 * n) });
    },
  ],
  astronaut: [
    (r, g) => {
      const pas = [1, 1, 2, 10, 100][g];
      const s = pas * nr(r, 4, 9);
      return sarcina(r, { scena: '🚀', text: `Numărătoarea inversă: ${s}, ${s - pas}, ${s - 2 * pas}, … Ce număr urmează?`, corect: s - 3 * pas, gresite: [s - 2 * pas, s - 4 * pas, s - 3 * pas + 1] });
    },
    (r) => sarcina(r, { scena: '🌍', ...cunoaste(r, [
      ['Cum se numește planeta noastră?', '🌍 Pământul', '🔴 Marte', '🪐 Saturn'],
      ['Ce stea ne dă lumină ziua?', '☀️ Soarele', '🌙 Luna', '☄️ Cometa'],
      ['Ce vedem noaptea pe cer?', '🌙 Luna și stelele', '🌈 Curcubeul', '☀️ Soarele'],
      ['Cu ce zboară astronautul în spațiu?', '🚀 Cu racheta', '🚲 Cu bicicleta', '⛵ Cu barca'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('⭐', n), text: 'Câte stele vede astronautul pe geam?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🔭', text: `Astronautul a fotografiat ${cate(a, 'stea', 'stele')}, apoi încă ${cate(b, 'stea', 'stele')}. Câte stele a fotografiat?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '🪐', ...cunoaste(r, [['Câte planete are Sistemul Solar?', '8', '5', '12'], ['Care este cea mai mare planetă?', 'Jupiter', 'Marte', 'Mercur'], ['Care planetă are inele mari și frumoase?', 'Saturn', 'Marte', 'Venus'], ['Ce planetă este numită „planeta roșie”?', 'Marte', 'Neptun', 'Pământul']]) })
      : sarcina(r, { scena: '👩‍🚀', ...cunoaste(r, [['Ce poartă astronautul în spațiu?', '👩‍🚀 Costum spațial', '🩳 Pantaloni scurți', '🧥 Geacă de ploaie'], ['Unde trăiesc astronauții în spațiu?', '🛰️ Pe stația spațială', '🏕️ Într-un cort', '🏰 Într-un castel']]) }),
    (r, g) => {
      const { a, b, rez } = diferenta(r, Math.min(g, 2));
      return sarcina(r, { scena: '🥫', text: `Pe stația spațială erau ${cate(a, 'conservă', 'conserve')} cu mâncare. Astronauții au mâncat ${cate(b, 'conservă', 'conserve')}. Câte au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
  ],
  programator: [
    (r, g) => {
      const m = model(r, g, ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠']);
      return sarcina(r, { scena: '🤖', text: `Ce urmează? ${m.sir} …`, rostit: 'Ce culoare urmează în șir?', corect: m.urm, gresite: m.alte });
    },
    (r, g) => {
      const pas = alege([[1], [2, 1], [2, 5, 3], [10, 25, 5], [50, 100, 25]][g], r);
      const a = nr(r, 0, Math.max(0, Math.floor(MAX[g] / 3) - 3 * pas));
      return sarcina(r, { scena: '💻', text: `Ce număr urmează? ${a}, ${a + pas}, ${a + 2 * pas}, …`, corect: a + 3 * pas, gresite: [a + 3 * pas + 1, a + 4 * pas, a + 2 * pas] });
    },
    (r, g) => {
      if (g === 0) {
        const dreapta = r() < 0.5;
        return sarcina(r, { scena: dreapta ? '🤖 ⬜ ⬜ ⭐' : '⭐ ⬜ ⬜ 🤖', text: 'Robotul vrea să ajungă la steluță. Încotro merge?', corect: dreapta ? '➡️ La dreapta' : '⬅️ La stânga', gresite: [dreapta ? '⬅️ La stânga' : '➡️ La dreapta', '⬆️ În sus'] });
      }
      const m = g >= 3 ? 30 : 10;
      const f = nr(r, 3, m);
      const b = nr(r, 1, f - 1);
      return sarcina(r, { scena: '🤖', text: `Robotul face ${cate(f, 'pas', 'pași', false)} înainte, apoi ${cate(b, 'pas', 'pași', false)} înapoi. Cu câți pași a ajuns mai departe de start?`, corect: f - b, gresite: aproape(r, f - b) });
    },
    (r) => sarcina(r, { scena: '⌨️', ...cunoaste(r, [
      ['Cu ce scrii pe calculator?', '⌨️ Cu tastatura', '🖨️ Cu imprimanta', '🔊 Cu boxele'],
      ['Un necunoscut îți scrie pe internet. Ce faci?', '🙋 Spun unui adult', '🏠 Îi spun unde locuiesc', '🤫 Nu spun nimănui'],
      ['Parola ta o spui…', 'Doar părinților', 'Tuturor colegilor', 'Oricui pe internet'],
    ]) }),
    (r) => sarcina(r, { scena: '🧠', ...cunoaste(r, [
      ['Dacă plouă, robotul ia umbrela. Afară plouă. Ce face robotul?', '☂️ Ia umbrela', '🕶️ Ia ochelarii de soare', '🩴 Ia papucii'],
      ['Robotul pune merele în coșul roșu și perele în coșul verde. Unde pune para?', '🟩 În coșul verde', '🟥 În coșul roșu', '🟦 În coșul albastru'],
      ['Ce zi urmează: luni, marți, …?', 'miercuri', 'vineri', 'duminică'],
    ]) }),
  ],
  cofetar: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🧁', n), text: 'Câte brioșe ai copt?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, Math.min(g, 2));
      return sarcina(r, { scena: '🧁🍪', text: `Ai copt ${cate(a, 'brioșă', 'brioșe')} și ${cate(b, 'fursec', 'fursecuri', false)}. Câte prăjituri ai copt?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      if (g >= 2) {
        const n = nr(r, 2, 5);
        const k = nr(r, 2, g >= 3 ? 10 : 5);
        return sarcina(r, { scena: '🍬', text: `Împarți ${n * k}${de(n * k)} bomboane la ${n} copii, în mod egal. Câte bomboane primește fiecare?`, corect: k, gresite: aproape(r, k) });
      }
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🍰', text: `În vitrină erau ${cate(a, 'prăjitură', 'prăjituri')}. S-au vândut ${cate(b, 'prăjitură', 'prăjituri')}. Câte au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => {
      const v = nr(r, 3, 10);
      const p = nr(r, 1, v - 1);
      return sarcina(r, { scena: '🎂', text: `Tortul este pentru o aniversare de ${v} ani. Ai pus ${cate(p, 'lumânare', 'lumânări')}. Câte lumânări mai trebuie?`, corect: v - p, gresite: aproape(r, v - p) });
    },
    (r, g) => g >= 2
      ? sarcina(r, { scena: '🍰', ...cunoaste(r, [['Tortul e tăiat în 4 bucăți egale. Cum se numește o bucată?', 'Un sfert', 'O jumătate', 'O treime'], ['Tortul e tăiat în 2 bucăți egale. Cum se numește o bucată?', 'O jumătate', 'Un sfert', 'Un întreg']]) })
      : sarcina(r, { scena: '🎂', ...cunoaste(r, [['Ce pui pe tort la ziua de naștere?', '🕯️ Lumânări', '🥕 Morcovi', '🧦 Șosete'], ['Ce gust are zahărul?', 'Dulce', 'Sărat', 'Acru']]) }),
    (r) => sarcina(r, { scena: '🥣', ...cunoaste(r, [
      ['Din ce se face aluatul de prăjitură?', '🌾 Din făină, ouă și lapte', '🪨 Din pietre', '🧱 Din cărămizi'],
      ['Unde coace cofetarul prăjiturile?', '🔥 În cuptor', '🧊 În frigider', '🛁 În cadă'],
      ['De ce nu mâncăm prea multe dulciuri?', '🦷 Ne strică dinții', '👂 Ne cresc urechile', '🦶 Ne cresc picioarele'],
    ]) }),
  ],
  postas: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 1, 9);
        return sarcina(r, { scena: '🏠', text: `Poștașul a ajuns la casa cu numărul ${n}. Ce număr are casa următoare?`, corect: n + 1, gresite: [n - 1 || n + 2, n + 2, n + 3].filter((x) => x !== n + 1) });
      }
      if (g <= 2) {
        const k = 2 * nr(r, 1, g === 1 ? 8 : 40);
        return sarcina(r, { scena: '🏘️', text: `Pe partea asta a străzii, casele au numere pare: 2, 4, 6, … Ce număr are casa de după ${k}?`, corect: k + 2, gresite: [k + 1, k + 3, k + 4] });
      }
      const v = [...new Set([nr(r, 100, MAX[g]), nr(r, 100, MAX[g]), nr(r, 100, MAX[g])])];
      while (v.length < 3) v.push(v[v.length - 1] - nr(r, 1, 9));
      const max = Math.max(...v);
      return sarcina(r, { scena: '📦', text: 'Coletul merge la casa cu numărul cel mai mare. Care este?', corect: max, gresite: v.filter((x) => x !== max) });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('✉️', n), text: 'Câte scrisori are poștașul în geantă?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '✉️📦', text: `Poștașul are ${cate(a, 'scrisoare', 'scrisori')} și ${cate(b, 'colet', 'colete', false)}. Câte lucruri are de dus?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '📬', text: `Poștașul avea ${cate(a, 'scrisoare', 'scrisori')}. A pus ${cate(b, 'scrisoare', 'scrisori')} în cutii. Câte mai are?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '📮', ...cunoaste(r, [
      ['Ce scrii pe plic, ca scrisoarea să ajungă?', '🏠 Adresa', '🎨 Un desen', '🍰 O rețetă'],
      ['Ce lipești pe plic?', '📮 Un timbru', '🩹 Un plasture', '🍬 O bomboană'],
      ['Ce aduce poștașul?', '✉️ Scrisori și colete', '🍕 Pizza', '🚒 Apă pentru foc'],
    ]) }),
    (r, g) => {
      if (g >= 2) {
        const n = nr(r, 2, g >= 3 ? 9 : 5);
        const k = nr(r, 2, 9);
        return sarcina(r, { scena: '🛣️', text: `Pe fiecare stradă duce ${cate(k, 'scrisoare', 'scrisori')}. Câte scrisori duce pe ${n} străzi?`, corect: n * k, gresite: aproape(r, n * k) });
      }
      return sarcina(r, { scena: '🐕', ...cunoaste(r, [['Un câine necunoscut latră. Ce faci?', '🧍 Stau liniștit și nu-l ating', '🤚 Îl mângâi repede', '🏃 Fug după el']]) });
    },
  ],
  pictor: [
    (r) => sarcina(r, { scena: '🎨', ...cunoaste(r, [
      ['Galben amestecat cu albastru dă…', '🟢 Verde', '🟣 Mov', '🟠 Portocaliu'],
      ['Roșu amestecat cu galben dă…', '🟠 Portocaliu', '🟢 Verde', '🟤 Maro'],
      ['Roșu amestecat cu albastru dă…', '🟣 Mov', '🟢 Verde', '🟡 Galben'],
      ['Alb amestecat cu roșu dă…', '🩷 Roz', '⚫ Negru', '🟢 Verde'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🖌️', n), text: 'Câte pensule are pictorul?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, Math.min(g, 1));
      return sarcina(r, { scena: '🖍️', text: `Ai ${cate(a, 'tub', 'tuburi', false)} de culoare și mai cumperi ${cate(b, 'tub', 'tuburi', false)}. Câte tuburi ai acum?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🖼️', ...cunoaste(r, [
      ['Ce formă are soarele desenat?', '⚪ Cerc', '🟥 Pătrat', '🔺 Triunghi'],
      ['Ce formă are o felie de pizza?', '🔺 Triunghi', '⚪ Cerc', '🟥 Pătrat'],
      ['Câte laturi are un dreptunghi?', '4', '3', '6'],
    ]) }),
    (r, g) => {
      if (g >= 2) {
        const n = nr(r, 2, g >= 3 ? 9 : 5);
        const k = nr(r, 2, 8);
        return sarcina(r, { scena: '🌷', text: `Pe fiecare tablou ai pictat ${cate(k, 'floare', 'flori')}. Câte flori sunt pe ${n} tablouri?`, corect: n * k, gresite: aproape(r, n * k) });
      }
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🖼️', text: `Ai pictat ${cate(a, 'tablou', 'tablouri', false)}. Ai dăruit ${cate(b, 'tablou', 'tablouri', false)}. Câte tablouri ți-au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🌈', ...cunoaste(r, [
      ['Ce culoare are cerul senin?', '🔵 Albastru', '🟢 Verde', '🟤 Maro'],
      ['Ce culoare are iarba?', '🟢 Verde', '🔴 Roșu', '🟣 Mov'],
      ['Cu ce pictăm?', '🖌️ Cu pensula', '🥄 Cu lingura', '🔧 Cu cheia'],
      ['Ce faci după ce termini de pictat?', '🧽 Spăl pensulele', '🛋️ Pun pensulele pe canapea', '🚿 Pictez peretele'],
    ]) }),
  ],
  fotbalist: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('⚽', n), text: 'Câte mingi sunt la antrenament?', corect: n, gresite: aproape(r, n) });
      }
      if (g === 1) {
        const a = nr(r, 1, 5);
        const b = nr(r, 1, 5);
        return sarcina(r, { scena: '🥅', text: `Ai marcat ${cate(a, 'gol', 'goluri', false)} în prima repriză și ${cate(b, 'gol', 'goluri', false)} în a doua. Câte goluri ai marcat?`, corect: a + b, gresite: aproape(r, a + b) });
      }
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🏟️', text: `La meci au venit ${cate(a, 'spectator', 'spectatori', false)}, apoi încă ${cate(b, 'spectator', 'spectatori', false)}. Câți spectatori sunt?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => {
      const a = nr(r, 0, 5);
      let b = nr(r, 0, 5);
      if (r() < 0.25) b = a;
      return sarcina(r, { scena: '⚽🥅', text: `Scorul este: noi ${a}, adversarii ${b}. Cine câștigă?`, corect: a === b ? 'E egal' : a > b ? 'Noi' : 'Adversarii', gresite: ['Noi', 'Adversarii', 'E egal'] });
    },
    (r, g) => {
      if (g >= 2) {
        const n = nr(r, 2, g >= 3 ? 9 : 5);
        const k = alege([2, 3, 5, 10], r);
        return sarcina(r, { scena: '⏱️', text: `Antrenamentul are ${n} exerciții de câte ${k} minute. Câte minute durează?`, corect: n * k, gresite: aproape(r, n * k) });
      }
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '⚽', text: `Erau ${cate(a, 'minge', 'mingi')} în plasă. ${b === 1 ? 'O minge s-a' : `${b} mingi s-au`} rostogolit afară. Câte mingi au rămas?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🤝', ...cunoaste(r, [
      ['Un coleg a căzut pe teren. Ce faci?', '🤝 Îl ajut să se ridice', '😂 Râd de el', '⚽ Joc mai departe'],
      ['Ai pierdut meciul. Ce faci?', '🤝 Dau mâna cu adversarii', '😡 Mă supăr pe toți', '🦵 Lovesc mingea în ei'],
      ['Ce bei după antrenament?', '💧 Apă', '🥤 Suc acidulat', '☕ Cafea'],
    ]) }),
    (r, g) => {
      if (g === 0) return sarcina(r, { scena: '⚽', ...cunoaste(r, [['Ce formă are mingea?', 'Rotundă', 'Pătrată', 'Triunghiulară'], ['Cu ce lovește fotbalistul mingea?', '🦶 Cu piciorul', '🏓 Cu paleta', '🏏 Cu bâta']]) });
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🏟️', text: `Pe stadion sunt ${cate(a, 'loc', 'locuri', false)}. ${b === 1 ? 'Un loc este ocupat' : `${b}${de(b)} locuri sunt ocupate`}. Câte locuri sunt libere?`, corect: rez, gresite: aproape(r, rez) });
    },
  ],
  muzician: [
    (r) => sarcina(r, { scena: '🎻', ...cunoaste(r, [
      ['La ce instrument cânți cu arcușul?', '🎻 Vioara', '🥁 Toba', '🎺 Trompeta'],
      ['La ce instrument bați cu bețe?', '🥁 Toba', '🎹 Pianul', '🎸 Chitara'],
      ['Care instrument are clape albe și negre?', '🎹 Pianul', '🥁 Toba', '🎻 Vioara'],
      ['În ce instrument sufli?', '🎺 Trompeta', '🥁 Toba', '🎸 Chitara'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🎵', n), text: 'Câte note muzicale zboară?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, Math.min(g, 1));
      return sarcina(r, { scena: '🎻🪈', text: `În orchestră sunt ${cate(a, 'vioară', 'viori')} și ${cate(b, 'flaut', 'flaute', false)}. Câte instrumente sunt?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const m = model(r, g, ['👏', '🥁', '🎵', '🔔', '🎺', '🎸']);
      return sarcina(r, { scena: '🎼', text: `Ce urmează în ritm? ${m.sir} …`, rostit: 'Ce urmează în ritm?', corect: m.urm, gresite: m.alte });
    },
    (r, g) => {
      if (g >= 2) {
        const n = nr(r, 2, g >= 3 ? 6 : 4);
        const k = alege([4, 5, 6, 8], r);
        return sarcina(r, { scena: '📜', text: `Un cântec are ${n} strofe de câte ${k} versuri. Câte versuri are cântecul?`, corect: n * k, gresite: aproape(r, n * k) });
      }
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🎤', text: `Ai învățat ${cate(a, 'cântec', 'cântece', false)}. ${b === 1 ? 'Un cântec l-ai' : `${b} cântece le-ai`} cântat deja la serbare. Câte mai ai de cântat?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r) => sarcina(r, { scena: '🎶', ...cunoaste(r, [
      ['Ce sunet este mai puternic?', '🦁 Leul care rage', '🐭 Șoricelul', '🍃 Frunza'],
      ['Câte note sunt: do, re, mi, fa, sol, la, si?', '7', '5', '10'],
      ['Ce faci la concert, când cântă alții?', '🤫 Ascult în liniște', '📢 Vorbesc tare', '🏃 Alerg prin sală'],
      ['Ce notă urmează: do, re, mi, …?', 'fa', 'sol', 'do'],
    ]) }),
  ],
  // ---------------------------------------------------------------- cele 5 meserii noi (25 în total)
  dentist: [
    (r) => sarcina(r, { scena: '🪥', ...cunoaste(r, [
      ['De câte ori pe zi ne spălăm pe dinți?', 'De două ori: dimineața și seara', 'O dată pe săptămână', 'Doar de ziua mea'],
      ['Cu ce ne spălăm pe dinți?', '🪥 Cu periuța și pasta de dinți', '🧽 Cu buretele de vase', '🧴 Cu șampon'],
      ['Cât timp ne spălăm pe dinți?', '⏱️ Cam două minute', '⚡ O secundă', '🕐 O oră întreagă'],
      ['Ce faci după ce mănânci dulciuri?', '🪥 Mă spăl pe dinți', '🍫 Mai mănânc o ciocolată', '😴 Mă culc imediat'],
      ['Cu ce clătești gura după periaj?', '💧 Cu apă', '🥤 Cu suc', '🥛 Cu lapte cu cacao'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🦷', n), text: 'Câți dinți a numărat dentistul?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, g);
      return g >= 3
        ? sarcina(r, { scena: '🏥', text: `Într-un an, la clinica dentară au venit ${cate(a, 'pacient', 'pacienți', false)} la control și ${cate(b, 'pacient', 'pacienți', false)} cu o carie. Câți pacienți au venit în total?`, corect: rez, gresite: aproape(r, rez) })
        : sarcina(r, { scena: '🧑‍🦱', text: `Dimineața au venit la dentist ${cate(a, 'copil', 'copii', false)}, iar după-amiaza ${cate(b, 'copil', 'copii', false)}. Câți copii au venit azi?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      if (g === 0) return sarcina(r, { scena: '🦷', ...cunoaste(r, [['Ce dinți le cad copiilor, ca să crească alții în loc?', 'Dinții de lapte', 'Dinții de zahăr', 'Dinții de ciocolată'], ['Cine are grijă de dinții noștri?', '🦷 Dentistul', '🔧 Mecanicul', '📮 Poștașul']]) });
      if (g === 1) {
        const k = nr(r, 1, 8);
        return sarcina(r, { scena: '😁', text: `Un copil are 20 de dinți de lapte. I-${k === 1 ? 'a căzut unul' : `au căzut ${k}`}. Câți dinți de lapte mai are?`, corect: 20 - k, gresite: aproape(r, 20 - k) });
      }
      if (g === 2) {
        const k = nr(r, 2, 8);
        const j = nr(r, 1, k);
        return sarcina(r, { scena: '😁', text: `Un copil avea 20 de dinți de lapte. I-au căzut ${k}, iar în locul lor i-${j === 1 ? 'a crescut unul nou' : `au crescut ${j} dinți noi`}. Câți dinți are acum?`, corect: 20 - k + j, gresite: aproape(r, 20 - k + j) });
      }
      const n = nr(r, 2, 9);
      return sarcina(r, { scena: '😁', text: `Un adult are 32 de dinți. Câți dinți au, împreună, ${n} adulți?`, corect: 32 * n, gresite: aproape(r, 32 * n) });
    },
    (r, g) => {
      const bune = ['🍎 Un măr', '🥕 Un morcov', '🧀 O bucată de brânză', '🥛 Un pahar cu lapte', '🥒 Un castravete'];
      const rele = ['🍭 O acadea', '🍬 Caramele lipicioase', '🥤 Suc acidulat', '🍩 O gogoașă glazurată'];
      return g >= 2 && r() < 0.5
        ? sarcina(r, { scena: '🍬🦷', text: 'Care gustare strică dinții dacă o mănânci des?', corect: alege(rele, r), gresite: amesteca(bune, r).slice(0, 2) })
        : sarcina(r, { scena: '🍎🦷', text: 'Care gustare e mai bună pentru dinți?', corect: alege(bune, r), gresite: amesteca(rele, r).slice(0, 2) });
    },
    (r, g) => {
      if (g <= 1) {
        const { a, b, rez } = diferenta(r, g);
        return sarcina(r, { scena: '🪥', text: `Dentistul avea ${cate(a, 'periuță', 'periuțe')} de dăruit. A dăruit ${cate(b, 'periuță', 'periuțe')} copiilor cuminți. Câte periuțe i-au rămas?`, corect: rez, gresite: aproape(r, rez) });
      }
      const n = nr(r, 2, 9);
      if (g === 2) return sarcina(r, { scena: '📅', text: `Mergem la control la dentist de 2 ori pe an. De câte ori mergi în ${n} ani?`, corect: 2 * n, gresite: aproape(r, 2 * n) });
      const p = nr(r, 5, 15);
      return sarcina(r, { scena: '🦷', text: `Un tub de pastă de dinți costă ${lei(p)}. Cât costă ${n} tuburi?`, corect: lei(p * n), gresite: aproape(r, p * n).map(lei) });
    },
  ],
  bibliotecar: [
    (r, g) => {
      if (g === 0) {
        const [e, cuv, lit, ...gr] = alege([['📕', 'carte', 'C', 'R', 'T'], ['🦉', 'bufniță', 'B', 'F', 'N'], ['🐭', 'șoricel', 'Ș', 'S', 'C'], ['🌙', 'lună', 'L', 'N', 'U'], ['🐻', 'urs', 'U', 'R', 'S']], r);
        return sarcina(r, { scena: e, text: `Cu ce literă începe cuvântul „${cuv}”?`, corect: lit, gresite: gr });
      }
      // la clasa a III-a și a IV-a, cuvintele încep cu aceeași literă: hotărăște a doua
      const lista = g >= 3
        ? alege([['cal', 'ceas', 'cireașă', 'copac', 'cutie'], ['mamă', 'melc', 'minge', 'morcov', 'munte'], ['pară', 'pește', 'pisică', 'pom', 'purcel'], ['sanie', 'semn', 'sită', 'soare', 'supă']], r)
        : ['albină', 'balon', 'dulap', 'elefant', 'floare', 'girafă', 'iepure', 'lămâie', 'minge', 'nor', 'oală', 'pisică', 'rață', 'soare', 'urs', 'vulpe', 'zebră'];
      const c = amesteca(lista, r).slice(0, 3);
      const prima = [...c].sort((x, y) => x.localeCompare(y, 'ro'))[0];
      return sarcina(r, { scena: '📚', text: `Pui cărțile pe raft în ordinea alfabetului. Care cuvânt vine primul: ${c.join(', ')}?`, corect: prima, gresite: c.filter((x) => x !== prima) });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('📕', n), text: 'Câte cărți sunt pe raft?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '📚📚', text: `Pe un raft sunt ${cate(a, 'carte', 'cărți')}, iar pe altul ${cate(b, 'carte', 'cărți')}. Câte cărți sunt pe cele două rafturi?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      if (g <= 1) {
        const { a, b, rez } = diferenta(r, g);
        return sarcina(r, { scena: '📖', text: `Cartea are ${cate(a, 'pagină', 'pagini')}. Ai citit ${cate(b, 'pagină', 'pagini')}. Câte pagini mai ai de citit?`, corect: rez, gresite: aproape(r, rez) });
      }
      const k = g === 2 ? nr(r, 2, 10) : nr(r, 12, 60);
      const n = nr(r, 2, g === 2 ? 10 : 9);
      return sarcina(r, { scena: '📖', text: `Citești ${cate(k, 'pagină', 'pagini')} în fiecare zi. Câte pagini citești în ${n}${de(n)} zile?`, corect: k * n, gresite: aproape(r, k * n) });
    },
    (r, g) => sarcina(r, { scena: '🤫', ...cunoaste(r, [
      ['Cum vorbim în bibliotecă?', '🤫 În șoaptă', '📢 Tare, ca la meci', '🎤 Cântând'],
      ['Ce faci cu o carte împrumutată?', '📅 O aduc înapoi la timp', '🎁 O păstrez pentru mine', '✂️ Decupez pozele din ea'],
      ['Ce găsești pe coperta unei cărți?', '📕 Titlul și numele autorului', '🧾 Bonul de la magazin', '🗺️ Harta orașului'],
      ['Ce este o bibliotecă?', '📚 Un loc de unde împrumuți cărți', '🛒 Un magazin de jucării', '🏊 O piscină'],
      ...(g >= 2 ? [
        ['Cine a scris „Amintiri din copilărie”?', 'Ion Creangă', 'Mihai Eminescu', 'Petre Ispirescu'],
        ['Cine a scris poezia „Somnoroase păsărele”?', 'Mihai Eminescu', 'Ion Creangă', 'George Coșbuc'],
        ['Cine a scris povestea „Capra cu trei iezi”?', 'Ion Creangă', 'Mihai Eminescu', 'Tudor Arghezi'],
        ['Cine a scris poezia „Iarna pe uliță”?', 'George Coșbuc', 'Ion Creangă', 'Ion Luca Caragiale'],
      ] : [['Cine scrie o carte?', '✍️ Scriitorul', '🖨️ Imprimanta', '📮 Poștașul']]),
    ]) }),
    (r, g) => {
      if (g === 0) {
        const cuv = alege(['cal', 'urs', 'casă', 'carte', 'minge', 'lună', 'soare', 'pom'], r);
        return sarcina(r, { scena: '🔤', text: `Câte litere are cuvântul „${cuv}”?`, corect: cuv.length, gresite: aproape(r, cuv.length) });
      }
      if (g <= 2) {
        const ALFABET = 'A Ă Â B C D E F G H I Î J K L M N O P Q R S Ș T Ț U V W X Y Z'.split(' ');
        const i = nr(r, 1, ALFABET.length - 3);
        return sarcina(r, { scena: '🔤', text: `Rafturile au litere, în ordinea alfabetului. Ce literă vine după ${ALFABET[i]}?`, corect: ALFABET[i + 1], gresite: [ALFABET[i - 1], ALFABET[i + 2]] });
      }
      const a = nr(r, Math.floor(MAX[g] / 2), MAX[g]);
      const b = nr(r, 1, Math.floor(a / 3));
      const c = nr(r, 1, b);
      return sarcina(r, { scena: '🏛️', text: `Biblioteca are ${cate(a, 'carte', 'cărți')}. Azi cititorii au împrumutat ${cate(b, 'carte', 'cărți')} și au adus înapoi ${cate(c, 'carte', 'cărți')}. Câte cărți sunt acum în bibliotecă?`, corect: a - b + c, gresite: aproape(r, a - b + c) });
    },
  ],
  padurar: [
    (r) => sarcina(r, { scena: '🦊', ...cunoaste(r, [
      ['Ce animal trăiește în pădure?', '🦊 Vulpea', '🐄 Vaca', '🐫 Cămila'],
      ['Ce animal doarme iarna, în bârlog?', '🐻 Ursul', '🦌 Căprioara', '🐗 Mistrețul'],
      ['Ce strânge veverița pentru iarnă?', '🌰 Alune și ghinde', '🍦 Înghețată', '🧦 Șosete'],
      ['Ce pasăre bate cu ciocul în scoarța copacilor?', '🐦 Ciocănitoarea', '🦆 Rața', '🐧 Pinguinul'],
      ['Ce animal are țepi pe spate?', '🦔 Ariciul', '🐰 Iepurele', '🦊 Vulpea'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🌲', n), text: 'Câți brazi vezi în pădure?', corect: n, gresite: aproape(r, n) });
      }
      return sarcina(r, { scena: '🌳', ...cunoaste(r, [
        ['Care copac rămâne verde și iarna?', '🌲 Bradul', '🍁 Arțarul', '🌳 Stejarul'],
        ['Din ce copac cad ghindele?', '🌳 Din stejar', '🌲 Din brad', '🍎 Din măr'],
        ['Ce îi trebuie unui puiet ca să crească?', '💧☀️ Apă, lumină și pământ bun', '🍬 Bomboane', '🧊 Gheață'],
        ['Din ce se face hârtia?', '🪵 Din lemn', '🪨 Din piatră', '🧂 Din sare'],
        ...(g >= 2 ? [
          ['Cum se numesc copacii care își pierd frunzele toamna?', 'Foioase', 'Rășinoase', 'Cactuși'],
          ['Ce copaci au ace în loc de frunze?', '🌲 Rășinoasele, ca bradul și molidul', '🌳 Foioasele, ca stejarul', '🌷 Florile, ca laleaua'],
        ] : []),
      ]) });
    },
    (r, g) => {
      if (g <= 1) {
        const { a, b, rez } = suma(r, g);
        return sarcina(r, { scena: '🌱', text: `Dimineața ai plantat ${cate(a, 'puiet', 'puieți', false)}, iar după-amiaza ${cate(b, 'puiet', 'puieți', false)}. Câți puieți ai plantat azi?`, corect: rez, gresite: aproape(r, rez) });
      }
      const n = nr(r, 2, g === 2 ? 10 : 9);
      const k = g === 2 ? nr(r, 2, 10) : nr(r, 11, g === 3 ? 60 : 99);
      return sarcina(r, { scena: '🌱🌱🌱', text: `Plantezi ${n} rânduri, cu câte ${cate(k, 'puiet', 'puieți', false)} pe fiecare rând. Câți puieți plantezi?`, corect: n * k, gresite: aproape(r, n * k) });
    },
    (r, g) => {
      if (g >= 2 && r() < 0.5) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: '🍂❄️🌸☀️', text: `Un an are 4 anotimpuri. Câte anotimpuri trec în ${n} ani?`, corect: 4 * n, gresite: aproape(r, 4 * n) });
      }
      return sarcina(r, { scena: '🍂', ...cunoaste(r, [
        ['În ce anotimp cad frunzele copacilor?', '🍂 Toamna', '🌸 Primăvara', '☀️ Vara'],
        ['În ce anotimp apar mugurii pe ramuri?', '🌸 Primăvara', '🍂 Toamna', '❄️ Iarna'],
        ['Ce anotimp vine după iarnă?', '🌸 Primăvara', '☀️ Vara', '🍂 Toamna'],
        ['Ce anotimp vine după vară?', '🍂 Toamna', '❄️ Iarna', '🌸 Primăvara'],
        ['Câte anotimpuri are un an?', '4', '2', '6'],
      ]) });
    },
    (r, g) => {
      if (g >= 1 && r() < 0.5) {
        const { a, b, rez } = diferenta(r, g);
        return sarcina(r, { scena: '🌲🌳', text: `Pădurarul a numărat ${cate(a, 'brad', 'brazi', false)} și ${cate(b, 'fag', 'fagi', false)}. Cu câți sunt mai mulți brazi decât fagi?`, corect: rez, gresite: aproape(r, rez) });
      }
      return sarcina(r, { scena: '🌳', ...cunoaste(r, [
        ['Ce faci cu gunoiul după un picnic în pădure?', '🗑️ Îl iau cu mine și îl arunc la coș', '🌳 Îl las sub copac', '🌊 Îl arunc în pârâu'],
        ['Ai voie să aprinzi focul oriunde în pădure?', '🚫 Nu, focul se poate întinde la copaci', '✅ Da, oricând', '🌙 Doar noaptea'],
        ['Ce faci când vezi un pui de animal singur în pădure?', '👀 Îl las în pace, mama lui e aproape', '🤲 Îl iau acasă', '📢 Strig la el'],
        ['Cum ajuți pădurea?', '🌱 Plantez copaci', '🌿 Rup crenguțele', '🗑️ Arunc gunoaie'],
      ]) });
    },
  ],
  marinar: [
    (r) => sarcina(r, { scena: '⚓', ...cunoaste(r, [
      ['Ce aruncă marinarul în apă, ca vaporul să stea pe loc?', '⚓ Ancora', '🎈 Un balon', '🪣 O găleată'],
      ['Ce ne arată farul, noaptea?', '💡 Drumul spre port, cu lumina lui', '🍕 Unde e pizzeria', '🎵 Un cântec'],
      ['Ce poartă marinarii pe vapor, ca să fie în siguranță?', '🦺 Vesta de salvare', '🧣 Fularul', '🩴 Papucii'],
      ['Ce împinge corabia cu pânze?', '💨 Vântul', '🐟 Peștii', '🌙 Luna'],
      ['Ce face marinarul cu frânghia, ca barca să nu plece de la mal?', '🪢 Un nod bine strâns', '🎀 O fundiță de cadou', '🧶 Un ghem'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('⛵', n), text: 'Câte bărci sunt în port?', corect: n, gresite: aproape(r, n) });
      }
      const { a, b, rez } = suma(r, g);
      return sarcina(r, { scena: '🚢📦', text: `Vaporul a încărcat ${cate(a, 'container', 'containere', false)} în primul port și ${cate(b, 'container', 'containere', false)} în al doilea. Câte containere are acum?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      if (g === 0) return sarcina(r, { scena: '🧭', ...cunoaste(r, [['Câte puncte cardinale sunt?', '4', '2', '6'], ['Pe unde răsare soarele?', '🌅 La răsărit (est)', '🌇 La apus (vest)', '🌙 Pe lună'], ['Ce ne arată busola?', '🧭 Unde este nordul', '⏰ Cât e ceasul', '🌡️ Cât de cald e']]) });
      const P = ['nord', 'est', 'sud', 'vest'];
      const i = nr(r, 0, 3);
      if (g === 1) return sarcina(r, { scena: '🧭', text: `Vaporul merge spre ${P[i]} și se întoarce înapoi. Spre ce punct cardinal merge acum?`, corect: `Spre ${P[(i + 2) % 4]}`, gresite: [`Spre ${P[(i + 1) % 4]}`, `Spre ${P[(i + 3) % 4]}`] });
      const dreapta = r() < 0.5;
      return sarcina(r, { scena: '🧭', text: `Stai pe punte cu fața spre ${P[i]}. Ce punct cardinal ai în ${dreapta ? 'dreapta' : 'stânga'}?`, corect: P[(i + (dreapta ? 1 : 3)) % 4], gresite: [P[(i + (dreapta ? 3 : 1)) % 4], P[(i + 2) % 4]] });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '🗺️', ...cunoaste(r, [
        ['În ce mare se varsă Dunărea?', 'În Marea Neagră', 'În Marea Mediterană', 'În Marea Nordului'],
        ['Cum se numește locul unde Dunărea se varsă în mare, plin de stuf și păsări?', 'Delta Dunării', 'Munții Carpați', 'Câmpia Română'],
        ['Care este cel mai mare port al României la Marea Neagră?', 'Constanța', 'Brașov', 'Sibiu'],
        ['Pe ce fluviu se află portul Galați?', 'Pe Dunăre', 'Pe Olt', 'Pe Mureș'],
        ['Câte brațe are Dunărea în deltă?', '3: Chilia, Sulina și Sfântu Gheorghe', '5', '1'],
        ['Ce apă desparte România de Bulgaria pe cea mai mare parte a graniței?', 'Dunărea', 'Prutul', 'Tisa'],
      ]) })
      : sarcina(r, { scena: '🌊', ...cunoaste(r, [
        ['Ce mare se află la marginea României?', 'Marea Neagră', 'Marea Roșie', 'Marea Albă'],
        ['Cum se numește fluviul mare care trece prin sudul României?', 'Dunărea', 'Nilul', 'Amazonul'],
        ['Ce gust are apa mării?', '🧂 Sărat', '🍯 Dulce', '🍋 Acru'],
        ['Unde se opresc vapoarele, ca să descarce marfa?', '⚓ În port', '🏔️ Pe munte', '🛒 La magazin'],
      ]) }),
    (r, g) => {
      if (g === 0) {
        const { a, b, rez } = suma(r, 0);
        return sarcina(r, { scena: '🚩', text: `Pe catarg sunt ${cate(a, 'steag', 'steaguri', false)}. Marinarul mai urcă ${cate(b, 'steag', 'steaguri', false)}. Câte steaguri sunt acum?`, corect: rez, gresite: aproape(r, rez) });
      }
      if (g === 1) {
        const { a, b, rez } = diferenta(r, 1);
        return sarcina(r, { scena: '🪢', text: `Marinarul avea ${cate(a, 'metru', 'metri', false)} de frânghie. A folosit ${cate(b, 'metru', 'metri', false)} pentru noduri. Câți metri i-au rămas?`, corect: rez, gresite: aproape(r, rez) });
      }
      if (g === 2) {
        const k = nr(r, 2, 10);
        const n = nr(r, 2, 10);
        return sarcina(r, { scena: '🗼', text: `Lumina farului clipește o dată la ${k} secunde. De câte ori clipește în ${k * n}${de(k * n)} secunde?`, corect: n, gresite: aproape(r, n) });
      }
      const v = nr(r, 15, 40);
      const h = nr(r, 2, 9);
      return sarcina(r, { scena: '🚢', text: `Vaporul merge cu ${v}${de(v)} kilometri pe oră. Câți kilometri face în ${h} ore?`, corect: v * h, gresite: aproape(r, v * h) });
    },
  ],
  actor: [
    (r, g) => sarcina(r, { scena: '🎭', ...cunoaste(r, [
      ['Unde joacă actorii o piesă de teatru?', '🎭 Pe scenă', '🛁 În cadă', '🚌 În autobuz'],
      ['Ce face publicul la sfârșit, dacă i-a plăcut spectacolul?', '👏 Aplaudă', '😴 Doarme', '📢 Strigă „Hai acasă!”'],
      ['Cum se numește pânza mare din fața scenei, care se deschide la început?', '🟥 Cortina', '🧻 Prosopul', '🗺️ Harta'],
      ['Ce faci cu telefonul la teatru?', '📵 Îl închid', '📞 Vorbesc tare la el', '🔦 Luminez scena cu el'],
      ['Ce citește actorul ca să-și învețe rolul?', '📜 Textul piesei', '🧾 Bonul de la magazin', '🗺️ Harta'],
      ...(g >= 2 ? [
        ['Cine scrie o piesă de teatru?', 'Dramaturgul', 'Pictorul', 'Bucătarul'],
        ['Cine le arată actorilor cum să joace?', 'Regizorul', 'Casierul', 'Șoferul'],
      ] : []),
      ...(g >= 3 ? [['Cine a scris schița „D-l Goe…”?', 'Ion Luca Caragiale', 'Ion Creangă', 'Mihai Eminescu']] : []),
    ]) }),
    (r, g) => {
      const E = [['😀', 'Bucurie'], ['😢', 'Tristețe'], ['😮', 'Uimire'], ['😠', 'Supărare'], ['😨', 'Teamă']];
      if (g >= 2 && r() < 0.6) {
        const [text, corect] = alege([
          ['Personajul primește un cadou frumos. Ce emoție joacă actorul?', 'Bucurie'],
          ['Personajul și-a pierdut ursulețul preferat. Ce emoție joacă actorul?', 'Tristețe'],
          ['Personajul deschide o cutie și găsește un elefant mic de pluș. Ce emoție joacă actorul?', 'Uimire'],
          ['Cineva i-a stricat castelul de nisip personajului. Ce emoție joacă actorul?', 'Supărare'],
          ['Personajul aude un tunet puternic, noaptea. Ce emoție joacă actorul?', 'Teamă'],
        ], r);
        return sarcina(r, { scena: '🎭', text, corect, gresite: amesteca(E.map((x) => x[1]).filter((x) => x !== corect), r).slice(0, 2) });
      }
      const [fata, corect] = alege(E, r);
      return sarcina(r, { scena: fata, text: 'Ce emoție arată fața actorului?', corect, gresite: amesteca(E.map((x) => x[1]).filter((x) => x !== corect), r).slice(0, 2) });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🎟️', n), text: 'Câte bilete ai vândut pentru spectacol?', corect: n, gresite: aproape(r, n) });
      }
      if (g === 1) {
        const { a, b, rez } = suma(r, 1);
        return sarcina(r, { scena: '🧒🧑', text: `La spectacol au venit ${cate(a, 'copil', 'copii', false)} și ${cate(b, 'adult', 'adulți', false)}. Câți spectatori sunt în sală?`, corect: rez, gresite: aproape(r, rez) });
      }
      const n = g === 4 ? nr(r, 11, 25) : nr(r, 2, g === 2 ? 10 : 9);
      const k = g === 2 ? nr(r, 2, 10) : nr(r, 11, g === 3 ? 40 : 30);
      return sarcina(r, { scena: '💺', text: `Sala are ${n}${de(n)} rânduri cu câte ${k}${de(k)} scaune. Câte scaune are sala?`, corect: n * k, gresite: aproape(r, n * k) });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 1, 9);
        return sarcina(r, { scena: '💺', text: `Locurile din sală au numere: 1, 2, 3, … Tu stai pe locul ${n}. Ce număr are locul de după al tău?`, corect: n + 1, gresite: [n + 2, n === 1 ? 3 : n - 1] });
      }
      if (g === 1) {
        const p = nr(r, 5, 40);
        return sarcina(r, { scena: '🎟️', text: `Un bilet la teatru costă ${lei(p)}. Cât costă două bilete?`, corect: lei(2 * p), gresite: aproape(r, 2 * p).map(lei) });
      }
      if (g === 2) {
        const plata = alege([50, 100, 200], r);
        const p = nr(r, Math.floor(plata / 4), plata - 1);
        return sarcina(r, { scena: '💵', text: `Biletul costă ${lei(p)}. Plătești cu ${lei(plata)}. Cât rest primești?`, corect: lei(plata - p), gresite: aproape(r, plata - p).map(lei) });
      }
      const o = nr(r, 17, 19);
      const d = 10 * nr(r, 7, 15);
      const fin = o * 60 + d;
      const ora = (x) => `La ora ${Math.floor(x / 60)}${x % 60 ? ` și ${x % 60}${de(x % 60)} minute` : ' fix'}`;
      return sarcina(r, { scena: '🕖', text: `Spectacolul începe la ora ${o} și durează ${d}${de(d)} minute. La ce oră se termină?`, corect: ora(fin), gresite: [ora(fin + 10), ora(fin - 60)] });
    },
    (r, g) => {
      if (g >= 1 && r() < 0.4) {
        return sarcina(r, { scena: '📜', ...cunoaste(r, [
          ['Ce semn pui la sfârșitul unei întrebări?', '?', '.', ','],
          ['Personajul strigă de bucurie. Ce semn pui la sfârșitul replicii „Am câștigat”?', '!', '?', ','],
          ['Ce semn pui la sfârșitul unei propoziții care doar spune ceva?', '.', '?', '!'],
        ]) });
      }
      const R = [
        ['„Ura! Am câștigat!”', '😀 Vesel, cu bucurie'], ['„Mi-e dor de bunica…”', '😢 Trist, încet'], ['„Liniște, bebelușul doarme!”', '🤫 În șoaptă'],
        ['„Ce surpriză! Nu-mi vine să cred!”', '😮 Uimit'], ['„Hai repede, pleacă trenul!”', '🏃 Grăbit'],
      ];
      const [replica, corect] = alege(R, r);
      return sarcina(r, { scena: '🎭', text: `Personajul tău spune: ${replica} Cum spui replica?`, corect, gresite: amesteca(R.map((x) => x[1]).filter((x) => x !== corect), r).slice(0, 2) });
    },
  ],
};

// ---------------------------------------------------------------- abilitățile treptelor 2–5 (nivelurile 11–50)
// Aceleași socoteli pentru toate meseriile, dar cu lucrurile fiecărei meserii (LEXIC) și cu ce știe un meseriaș
// priceput (EXPERT). Numerele vin tot din MAX (plafonul clasei și al nivelului).
// LEXIC: [emoji, singular, plural, „o” (feminin), „câți” (masculin la plural), cum primești, cum dai/folosești]
const LEXIC = {
  doctor: [['🩹', 'plasture', 'plasturi', false, true, 'primești', 'folosești'], ['💊', 'cutie cu vitamine', 'cutii cu vitamine', true, false, 'primești', 'dai pacienților']],
  pompier: [['🧯', 'extinctor', 'extinctoare', false, false, 'primești', 'duci la altă remiză'], ['⛑️', 'cască', 'căști', true, false, 'primești', 'dai pompierilor noi']],
  mecanic: [['🔩', 'șurub', 'șuruburi', false, false, 'cumperi', 'folosești'], ['🛞', 'roată', 'roți', true, false, 'primești', 'pui pe mașini']],
  politist: [['🦺', 'vestă reflectorizantă', 'veste reflectorizante', true, false, 'primești', 'dai copiilor'], ['🚧', 'con de trafic', 'conuri de trafic', false, false, 'aduci', 'pui pe stradă']],
  vanzator: [['🍎', 'măr', 'mere', false, false, 'primești', 'vinzi'], ['🥖', 'pâine', 'pâini', true, false, 'primești', 'vinzi']],
  profesor: [['✏️', 'creion', 'creioane', false, false, 'cumperi', 'dai elevilor'], ['📓', 'caiet', 'caiete', false, false, 'primești', 'împarți elevilor']],
  pilot: [['🧳', 'valiză', 'valize', true, false, 'încarci', 'descarci'], ['🥤', 'sticlă cu apă', 'sticle cu apă', true, false, 'primești', 'dai pasagerilor']],
  sofer: [['🎫', 'bilet', 'bilete', false, false, 'primești', 'vinzi'], ['🗺️', 'hartă', 'hărți', true, false, 'primești', 'dai călătorilor']],
  bucatar: [['🥚', 'ou', 'ouă', false, false, 'cumperi', 'folosești'], ['🥔', 'cartof', 'cartofi', false, true, 'aduci', 'folosești']],
  veterinar: [['🦴', 'recompensă', 'recompense', true, false, 'cumperi', 'dai cățeilor'], ['🥕', 'morcov', 'morcovi', false, true, 'primești', 'dai iepurașilor']],
  constructor: [['🧱', 'cărămidă', 'cărămizi', true, false, 'primești', 'zidești'], ['🪵', 'scândură', 'scânduri', true, false, 'aduci', 'folosești']],
  frizer: [['🧴', 'sticlă cu șampon', 'sticle cu șampon', true, false, 'cumperi', 'folosești'], ['🪮', 'pieptene', 'piepteni', false, true, 'cumperi', 'dăruiești']],
  fermier: [['🥚', 'ou', 'ouă', false, false, 'aduni', 'vinzi'], ['🌽', 'știulete de porumb', 'știuleți de porumb', false, true, 'culegi', 'dai animalelor']],
  astronaut: [['🥫', 'conservă', 'conserve', true, false, 'primești', 'mănânci'], ['🔋', 'baterie', 'baterii', true, false, 'primești', 'folosești']],
  programator: [['💾', 'fișier', 'fișiere', false, false, 'salvezi', 'ștergi'], ['⌨️', 'linie de cod', 'linii de cod', true, false, 'scrii', 'verifici']],
  cofetar: [['🧁', 'brioșă', 'brioșe', true, false, 'coci', 'vinzi'], ['🍪', 'fursec', 'fursecuri', false, false, 'coci', 'vinzi']],
  postas: [['✉️', 'scrisoare', 'scrisori', true, false, 'primești', 'duci la case'], ['📦', 'colet', 'colete', false, false, 'primești', 'duci la case']],
  pictor: [['🖌️', 'pensulă', 'pensule', true, false, 'cumperi', 'dăruiești'], ['🖼️', 'tablou', 'tablouri', false, false, 'pictezi', 'vinzi']],
  fotbalist: [['⚽', 'minge', 'mingi', true, false, 'primești', 'dăruiești'], ['🎽', 'tricou', 'tricouri', false, false, 'primești', 'dai colegilor']],
  muzician: [['🎼', 'partitură', 'partituri', true, false, 'primești', 'dai orchestrei'], ['🎟️', 'bilet', 'bilete', false, false, 'primești', 'vinzi']],
  dentist: [['🪥', 'periuță', 'periuțe', true, false, 'primești', 'dăruiești copiilor'], ['🦷', 'tub de pastă de dinți', 'tuburi de pastă de dinți', false, false, 'cumperi', 'folosești']],
  bibliotecar: [['📕', 'carte', 'cărți', true, false, 'primești', 'împrumuți cititorilor'], ['🔖', 'semn de carte', 'semne de carte', false, false, 'faci', 'dăruiești']],
  padurar: [['🌱', 'puiet', 'puieți', false, true, 'aduci', 'plantezi'], ['🌰', 'ghindă', 'ghinde', true, false, 'aduni', 'semeni']],
  marinar: [['📦', 'container', 'containere', false, false, 'încarci', 'descarci'], ['🪢', 'frânghie', 'frânghii', true, false, 'primești', 'folosești']],
  actor: [['🎟️', 'bilet', 'bilete', false, false, 'primești', 'vinzi'], ['🎭', 'mască', 'măști', true, false, 'faci', 'dăruiești']],
};
// EXPERT: ce știe un meseriaș priceput; un număr în față = de la ce clasă (0 = pregătitoare)
const EXPERT = {
  doctor: [
    ['Câte ore ar trebui să doarmă noaptea un copil de vârsta ta?', 'Cam 10 ore', 'Două ore', 'Nicio oră'],
    ['Ce ne ajută să respirăm?', '🫁 Plămânii', '🦶 Picioarele', '👂 Urechile'],
    ['Cu ce simțim mirosurile?', '👃 Cu nasul', '👂 Cu urechile', '🦶 Cu tălpile'],
    ['Ce faci când strănuți?', '🤧 Strănut în cot sau într-un șervețel', '😮 Strănut spre colegi', '🙌 Strănut în palme și dau mâna'],
  ],
  pompier: [
    ['Ce face detectorul de fum când simte fum?', '🔔 Sună tare', '🎵 Cântă un cântec', '💡 Se stinge'],
    ['Pe unde ieși dintr-o clădire, la un incendiu?', '🚪 Pe scări, nu cu liftul', '🛗 Cu liftul', '🛏️ Rămân în cameră'],
    ['Ce le spui pompierilor când suni la 112?', '🏠 Adresa și ce s-a întâmplat', '🎂 Când e ziua mea', '🍕 Ce am mâncat'],
    ['Ce culoare are, de obicei, mașina de pompieri?', '🔴 Roșie', '🟢 Verde', '🟣 Mov'],
  ],
  mecanic: [
    ['Ce pun multe mașini în rezervor?', '⛽ Benzină sau motorină', '🥛 Lapte', '🧃 Suc'],
    ['Ce mașini se încarcă de la priză?', '🔌 Mașinile electrice', '🐴 Căruțele', '🛷 Săniile'],
    ['Ce verifică mecanicul la roți?', '🛞 Să aibă destul aer', '🎨 Să fie colorate', '🎵 Să cânte'],
    ['Ce arată vitezometrul mașinii?', '⏱️ Cât de repede merge', '🌡️ Cât de cald e afară', '⏰ Ce oră e'],
  ],
  politist: [
    ['Care este numărul unic de urgență în România?', '112', '911', '000'],
    ['Pe ce parte a drumului merg pietonii când nu e trotuar?', '⬅️ Pe partea stângă, cu fața spre mașini', '➡️ Pe mijlocul drumului', '🌀 Pe oriunde'],
    ['Ce semn de circulație are forma unui octogon roșu?', '🛑 STOP', '⚠️ Atenție', '🅿️ Parcare'],
    ['Unde stau copiii mici în mașină?', '🧒 Pe bancheta din spate, în scaunul special', '🚗 Pe scaunul șoferului', '🪟 Lângă geamul deschis, în picioare'],
  ],
  vanzator: [
    ['Ce primești de la vânzător după ce plătești?', '🧾 Bonul', '🗝️ Cheia magazinului', '🛒 Toate coșurile'],
    [1, 'Câți bani sunt într-un leu?', '100 de bani', '10 bani', '1000 de bani'],
    ['Ce verifici la un aliment înainte să-l cumperi?', '📅 Data de expirare', '🎨 Culoarea etichetei', '🔢 Câte litere are'],
    ['Cum se numesc banii României?', 'Lei', 'Euro', 'Dolari'],
  ],
  profesor: [
    [1, 'Câte litere are alfabetul limbii române?', '31', '26', '20'],
    ['Câte zile are o săptămână?', '7', '5', '10'],
    [1, 'Câte luni are un an?', '12', '10', '7'],
    ['În ce anotimp începe anul școlar?', '🍂 Toamna', '☀️ Vara', '🌸 Primăvara'],
  ],
  pilot: [
    ['Cum se numește drumul pe care avionul prinde viteză ca să decoleze?', 'Pista', 'Trotuarul', 'Peronul'],
    ['Ce face avionul când pleacă de la sol?', '🛫 Decolează', '🛬 Aterizează', '⚓ Ancorează'],
    ['Ce își pun pasagerii când avionul decolează?', '🪢 Centura de siguranță', '🧤 Mănușile', '🎩 Pălăria'],
    ['Cine îi spune pilotului când poate să decoleze și să aterizeze?', '🗼 Controlorul de trafic aerian', '👨‍🍳 Bucătarul', '💇 Frizerul'],
  ],
  sofer: [
    ['Ce înseamnă culoarea galbenă la semafor?', '⚠️ Atenție, culoarea se schimbă', '🏁 Accelerează', '🎉 Petrecere'],
    ['Când urcăm în autobuz?', '🚪 După ce oprește în stație și deschide ușile', '🏃 Din mers', '🪟 Pe geam'],
    ['Ce faci cu biletul după ce urci?', '✅ Îl validez', '🗑️ Îl arunc', '🍬 Îl mănânc'],
    ['Unde ai voie să parchezi?', '🅿️ În parcare', '🦓 Pe trecerea de pietoni', '🚏 În stația de autobuz'],
  ],
  bucatar: [
    [2, 'La câte grade fierbe apa?', 'La 100 de grade', 'La 10 grade', 'La 1000 de grade'],
    ['Ce fruct are multă vitamina C?', '🍊 Portocala', '🍬 Bomboana', '🧂 Sarea'],
    ['Din ce se face făina pentru pâine?', '🌾 Din grâu', '🌹 Din trandafiri', '🌵 Din cactuși'],
    ['Cine taie legumele cu cuțitul ascuțit?', '🧑‍🍳 Un adult, cu grijă', '🧒 Copiii mici, singuri', '🐱 Pisica'],
  ],
  veterinar: [
    ['Care dintre aceste animale este un mamifer?', '🐄 Vaca', '🐔 Găina', '🐟 Peștele'],
    ['Ce animal face ouă?', '🐔 Găina', '🐄 Vaca', '🐕 Câinele'],
    ['Câte picioare are o insectă?', '6', '4', '8'],
    ['Ce animal își schimbă pielea când crește?', '🐍 Șarpele', '🐶 Câinele', '🐴 Calul'],
  ],
  constructor: [
    ['Din ce se face cărămida?', '🟫 Din lut ars', '🧊 Din gheață', '🍞 Din pâine'],
    ['Ce unealtă arată dacă un perete e drept?', '📏 Nivela, cu bula de aer', '🥄 Lingura', '🎈 Balonul'],
    [2, 'Câți centimetri are un metru?', '100', '10', '1000'],
    ['Ce construiesc mai întâi constructorii, când fac o casă?', '🧱 Fundația', '🏠 Acoperișul', '🪟 Perdelele'],
  ],
  frizer: [
    ['Cu ce udă frizerul părul înainte de tuns?', '💦 Cu pulverizatorul cu apă', '🧯 Cu extinctorul', '🍯 Cu miere'],
    ['De ce curăță frizerul foarfeca și pieptenele?', '🦠 Ca să nu se transmită microbii', '🎨 Ca să-și schimbe culoarea', '🎵 Ca să sune frumos'],
    ['Cum se numește părul de pe fața unui bărbat?', '🧔 Barbă', '🦁 Coamă', '🪶 Pene'],
    ['Ce ne apără capul de soare vara?', '👒 Pălăria', '🧊 Gheața', '🧦 Șoseta'],
  ],
  fermier: [
    ['Ce mănâncă vaca?', '🌿 Iarbă și fân', '🍫 Ciocolată', '🍕 Pizza'],
    ['Unde dorm găinile?', '🏠 În coteț', '🛏️ În pat', '🌊 În lac'],
    ['Ce se face din lapte?', '🧀 Brânză și iaurt', '🍞 Pâine', '🥜 Alune'],
    ['Din ce se face uleiul de floarea-soarelui?', '🌻 Din semințele florii-soarelui', '🍎 Din mere', '🥛 Din lapte'],
  ],
  astronaut: [
    ['În jurul cărei planete se învârte Luna?', '🌍 În jurul Pământului', '🪐 În jurul lui Saturn', '🔴 În jurul lui Marte'],
    ['Cât îi trebuie Pământului ca să facă un ocol în jurul Soarelui?', 'Un an', 'O zi', 'O oră'],
    [2, 'De ce avem zi și noapte?', '🌍 Pentru că Pământul se învârte în jurul lui', '🌙 Pentru că Luna stinge Soarele', '☁️ Pentru că vin norii'],
    ['De ce plutesc astronauții în stația spațială?', '🪶 Pentru că acolo par fără greutate', '🎈 Pentru că țin baloane', '🧲 Pentru că au magneți'],
  ],
  programator: [
    ['Ce înseamnă să salvezi un fișier?', '💾 Să-l păstrezi în calculator', '🗑️ Să-l ștergi', '🎨 Să-l colorezi'],
    ['Ce este un algoritm?', '📋 Pașii, în ordine, ca să faci ceva', '🍕 Un fel de mâncare', '🐉 Un dragon'],
    ['O parolă bună este…', '🔐 Lungă și greu de ghicit', '🔢 1234', '👤 Numele meu'],
    ['Ce face mouse-ul calculatorului?', '🖱️ Mișcă săgeata pe ecran', '🧀 Mănâncă brânză', '🔊 Dă sunetul mai tare'],
  ],
  cofetar: [
    ['Din ce se face ciocolata?', '🫘 Din boabe de cacao', '🥕 Din morcovi', '🧂 Din sare'],
    ['Ce face drojdia în aluat?', '🎈 Îl face să crească', '🧊 Îl îngheață', '🎨 Îl colorează'],
    ['Ce pune cofetarul ca prăjitura să fie dulce?', '🍬 Zahăr', '🧂 Sare', '🌶️ Ardei iute'],
    ['Cu ce bate cofetarul albușurile spumă?', '🥄 Cu telul sau cu mixerul', '🔨 Cu ciocanul', '🪥 Cu periuța'],
  ],
  postas: [
    ['Ce este codul poștal?', '🔢 Un număr care arată zona adresei', '🎂 Ziua poștașului', '🔐 Parola cutiei poștale'],
    ['Unde pui o scrisoare ca s-o ia poștașul?', '📮 În cutia poștală', '🧺 În coșul de rufe', '🧊 În frigider'],
    ['Cine este expeditorul unei scrisori?', '✍️ Cel care o trimite', '📬 Cel care o primește', '📮 Cutia poștală'],
    ['Cum se numește cel care primește scrisoarea?', 'Destinatarul', 'Expeditorul', 'Timbrul'],
  ],
  pictor: [
    ['Care sunt culorile primare?', '🔴🟡🔵 Roșu, galben și albastru', '🟢🟣🟠 Verde, mov și portocaliu', '⚫⚪🟤 Negru, alb și maro'],
    ['Pe ce își sprijină pictorul pânza?', '🖼️ Pe șevalet', '🛏️ Pe pat', '🚲 Pe bicicletă'],
    ['Pe ce amestecă pictorul culorile?', '🎨 Pe paletă', '🍽️ Pe farfuria de supă', '📱 Pe telefon'],
    ['Cum se numește un tablou cu chipul unui om?', '🖼️ Portret', '🏞️ Peisaj', '🍎 Natură statică'],
  ],
  fotbalist: [
    [1, 'Câți jucători are o echipă de fotbal pe teren?', '11', '5', '20'],
    ['Cine are voie să prindă mingea cu mâna, în careul lui?', '🧤 Portarul', '⚽ Atacantul', '🏃 Fundașul'],
    ['Ce arată arbitrul cu cartonașul galben?', '🟨 Un avertisment', '🏆 Că ai câștigat', '🍔 Pauza de masă'],
    [1, 'Cât durează o repriză la un meci de fotbal al adulților?', '45 de minute', '10 minute', '2 ore'],
  ],
  muzician: [
    ['Câte corzi are o chitară obișnuită?', '6', '2', '10'],
    ['Cine conduce orchestra?', '🎼 Dirijorul', '👮 Polițistul', '🧑‍🍳 Bucătarul'],
    ['Cum se numește un grup de oameni care cântă împreună?', '🎤 Cor', '⚽ Echipă', '🐝 Roi'],
    ['Cum se numește imnul României?', '„Deșteaptă-te, române!”', '„Mulți ani trăiască”', '„Unde-i unul, nu-i putere”'],
  ],
  dentist: [
    ['Ce dinți cresc după cei de lapte?', 'Dinții permanenți', 'Dinții de zahăr', 'Tot dinți de lapte'],
    ['De câte ori pe an mergem la control la dentist?', 'De două ori pe an', 'O dată la zece ani', 'Niciodată'],
    ['Ce curăță printre dinți, unde periuța nu ajunge?', '🧵 Ața dentară', '🧶 Lâna', '🍝 Spaghetele'],
    ['Cum se numește gaura pe care o fac microbii în dinte?', '🦷 Carie', '🕳️ Tunel', '🌋 Vulcan'],
  ],
  bibliotecar: [
    ['Cum se numește lista cu toate cărțile unei biblioteci?', '🗂️ Catalogul', '🍽️ Meniul', '🧾 Bonul'],
    ['Cine desenează pozele dintr-o carte?', '🎨 Ilustratorul', '📖 Cititorul', '📮 Poștașul'],
    ['Ce este un dicționar?', '📘 O carte cu cuvinte și ce înseamnă ele', '🍰 O carte de rețete', '🗺️ O hartă'],
    ['Cum ții o carte, ca să n-o strici?', '🙌 Cu mâinile curate, fără să-i îndoi paginile', '🍝 Mănânc deasupra ei', '✏️ Scriu pe pagini'],
  ],
  padurar: [
    ['Cum afli câți ani are un copac tăiat?', '🪵 Număr inelele din trunchi', '🍃 Număr frunzele', '🐦 Întreb păsările'],
    ['Ce copac face jir?', '🌳 Fagul', '🌲 Bradul', '🍎 Mărul'],
    ['Ce face pădurea pentru noi?', '🌬️ Ne dă aer curat', '🍬 Ne dă bomboane', '📺 Ne dă televizor'],
    ['Ce animal din pădurile României are coarne mari și ramificate?', '🦌 Cerbul', '🐻 Ursul', '🦊 Vulpea'],
  ],
  marinar: [
    ['Cum se numește partea din față a vaporului?', 'Prova', 'Pupa', 'Catargul'],
    ['Cum se numește partea din spate a vaporului?', 'Pupa', 'Prova', 'Ancora'],
    ['Cine conduce un vapor?', '👨‍✈️ Căpitanul', '👨‍🍳 Bucătarul', '🧹 Măturătorul'],
    ['Ce clădire înaltă, cu lumină sus, ajută vapoarele noaptea?', '🗼 Farul', '🏰 Castelul', '🏫 Școala'],
  ],
  actor: [
    ['Cum se numește o piesă veselă, care te face să râzi?', '😂 Comedie', '😢 Dramă', '📰 Știre'],
    ['Cum se numesc păpușile mânuite cu ațe?', '🪆 Marionete', '🧸 Ursuleți', '🤖 Roboți'],
    ['Unde se îmbracă actorii în costume?', '🚪 În culise, în cabină', '🎭 Pe scenă, în fața publicului', '🚌 În autobuz'],
    ['Cine îi șoptește actorului textul, dacă l-a uitat?', '🤫 Sufleorul', '🎟️ Casierul', '🚒 Pompierul'],
  ],
};

const ZILE = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
const mare = (t) => t[0].toUpperCase() + t.slice(1);
/** Lucrul meseriei, cu formele lui: „3 plasturi”, „Câți plasturi”. */
function lucru(m, r) {
  const [e, sg, pl, fem, masc, plus, minus] = alege(LEXIC[m.id], r);
  return { e, pl, plus, minus, masc, n: (k) => cate(k, sg, pl, fem), cati: masc ? 'Câți' : 'Câte', multi: masc ? 'mulți' : 'multe', putini: masc ? 'puțini' : 'puține', cele: masc ? 'cei' : 'cele' };
}
/** Trei numere diferite, apropiate (la clasele mari diferă puțin, ca să fie de gândit), între 1 și MAX. */
function trei(r, g) {
  const m = MAX[g];
  const pas = Math.max(3, Math.floor(m / 10));
  const a = nr(r, 1, m);
  const out = new Set([a]);
  for (let k = 0; out.size < 3 && k < 60; k++) {
    const x = a + nr(r, -pas, pas);
    if (x >= 1 && x <= m) out.add(x);
  }
  for (let x = 1; out.size < 3; x++) out.add(x);
  return [...out];
}
// la a III-a, înmulțim numere mai mici decât 1000 cu o cifră; la a IV-a, și numere mai mari
const factorMare = (g) => Math.max(12, Math.min(g === 3 ? 999 : 9999, Math.floor(MAX[g] / 9)));
const ora = (min) => `ora ${Math.floor(min / 60)}${min % 60 ? ` și ${min % 60}${de(min % 60)} minute` : ' fix'}`;

// fiecare abilitate: (meseria, r, clasa) → sarcina
const ABILITATI = [
  // 🥉 treapta 2: socoteli în doi pași
  [
    (m, r, g) => {
      const x = lucru(m, r);
      const M = MAX[g];
      const a = nr(r, 2, Math.max(2, Math.floor(M * 0.5)));
      const b = nr(r, 2, Math.max(2, Math.floor((M - a) * 0.8)));
      const c = nr(r, 2, a + b - 1);
      const rez = a + b - c;
      return sarcina(r, { scena: x.e, text: `Ai ${x.n(a)}. ${mare(x.plus)} încă ${b}, apoi ${x.minus} ${c}. ${x.cati} ${x.pl} ai acum?`, corect: rez, gresite: aproape(r, rez) });
    },
    (m, r, g) => {
      const x = lucru(m, r);
      const M = MAX[g];
      const a = nr(r, 1, Math.max(1, Math.floor(M * 0.6)));
      const b = nr(r, 1, Math.max(1, M - a));
      return sarcina(r, { scena: x.e, text: `Ai ${x.n(a)}. ${x.cati} ${x.pl} îți mai trebuie ca să ai ${a + b}?`, corect: b, gresite: aproape(r, b) });
    },
  ],
  // 🥈 treapta 3: ochi de expert (compari, ordonezi și știi lucrurile meseriei)
  [
    (m, r, g) => {
      const x = lucru(m, r);
      const v = trei(r, g);
      if (g >= 1 && r() < 0.4) {
        const sus = [...v].sort((p, q) => p - q);
        const variante = [sus, [sus[1], sus[0], sus[2]], [sus[2], sus[1], sus[0]], [sus[0], sus[2], sus[1]]].map((s) => s.join(', '));
        return sarcina(r, { scena: x.e, text: `Trei colegi au numărat ${x.pl}: ${v.join(', ')}. Cum scrii numerele în ordine, de la cel mai mic la cel mai mare?`, corect: variante[0], gresite: amesteca(variante.slice(1), r).slice(0, 2) });
      }
      const multe = r() < 0.5;
      const k = v.indexOf(multe ? Math.max(...v) : Math.min(...v));
      return sarcina(r, { scena: x.e, text: `Luni ai avut ${x.n(v[0])}, marți ${v[1]}, iar miercuri ${v[2]}. În ce zi ai avut ${x.cele} mai ${multe ? x.multi : x.putini}?`, corect: mare(ZILE[k]), gresite: [0, 1, 2].filter((i) => i !== k).map((i) => mare(ZILE[i])) });
    },
    (m, r, g) => {
      const lista = EXPERT[m.id].filter((e) => typeof e[0] !== 'number' || e[0] <= g).map((e) => (typeof e[0] === 'number' ? e.slice(1) : e));
      return sarcina(r, { scena: m.icon, ...cunoaste(r, lista) });
    },
  ],
  // 🥇 treapta 4: grupe și împărțeli
  [
    (m, r, g) => {
      const x = lucru(m, r);
      let n;
      let k;
      if (g === 0) [n, k] = alege([[2, 2], [3, 2], [4, 2], [5, 2], [2, 3], [3, 3], [2, 4], [2, 5]], r);
      else if (g === 1) [n, k] = [nr(r, 2, 5), alege([2, 3, 4, 5, 10], r)];
      else if (g === 2) [n, k] = [nr(r, 2, 10), nr(r, 2, 10)];
      else [n, k] = [nr(r, 2, 9), nr(r, 11, factorMare(g))];
      return sarcina(r, { scena: x.e, text: `În fiecare zi ${x.plus} ${x.n(k)}. ${x.cati} ${x.pl} ${x.plus} în ${n}${de(n)} zile?`, corect: n * k, gresite: aproape(r, n * k) });
    },
    (m, r, g) => {
      const x = lucru(m, r);
      if (g <= 1) {
        // „cu atât mai mult / mai puțin” (fără împărțire la clasele mici)
        const M = MAX[g];
        const d = nr(r, 1, g === 0 ? 3 : 20);
        const a = nr(r, d + 1, Math.max(d + 1, M - d));
        const maiMult = r() < 0.5;
        const rez = maiMult ? a + d : a - d;
        return sarcina(r, { scena: x.e, text: `Ai ${x.n(a)}. Colegul tău are cu ${d} mai ${maiMult ? x.multi : x.putini}. ${x.cati} ${x.pl} are colegul?`, corect: rez, gresite: aproape(r, rez) });
      }
      const n = nr(r, 2, g === 2 ? 10 : 9);
      const k = g === 2 ? nr(r, 2, 10) : nr(r, 11, factorMare(g));
      return sarcina(r, { scena: x.e, text: `${mare(x.minus)} ${x.n(n * k)} în ${n}${de(n)} zile, la fel de ${x.multi} în fiecare zi. ${x.cati} ${x.pl} ${x.minus} pe zi?`, corect: k, gresite: aproape(r, k) });
    },
  ],
  // 💎 treapta 5: detectivul meseriei (verifici socoteala unui coleg, timpul turei)
  [
    (m, r, g) => {
      const x = lucru(m, r);
      const M = MAX[g];
      const op = alege(g >= 2 ? ['+', '−', '×'] : g >= 1 ? ['+', '−'] : ['+'], r);
      let a;
      let b;
      let rez;
      if (op === '+') {
        a = nr(r, 1, Math.max(1, Math.floor(M * 0.6)));
        b = nr(r, 1, Math.max(1, M - a));
        rez = a + b;
      } else if (op === '−') {
        a = nr(r, 3, M);
        b = nr(r, 1, a - 1);
        rez = a - b;
      } else {
        a = nr(r, 2, g === 2 ? 10 : 9);
        b = g === 2 ? nr(r, 2, 10) : nr(r, 11, factorMare(g));
        rez = a * b;
      }
      const bine = r() < 0.4;
      // rezultate greșite apropiate, tot în plafonul clasei (la pregătitoare, nici 11)
      const alte = aproape(r, rez, 4).filter((y) => y <= Math.max(M, rez)).slice(0, 2);
      for (let y = rez - 1; alte.length < 2; y--) if (y >= 0 && !alte.includes(y)) alte.push(y);
      const scris = bine ? rez : alte[0];
      return sarcina(r, {
        scena: `${x.e}🔍`,
        text: `Un coleg a socotit ${x.cati.toLowerCase()} ${x.pl} sunt: ${a} ${op} ${b} = ${scris}. Are dreptate?`,
        corect: bine ? 'Da, are dreptate' : `Nu, sunt ${rez}`,
        gresite: bine ? alte.map((y) => `Nu, sunt ${y}`) : ['Da, are dreptate', `Nu, sunt ${alte[1]}`],
      });
    },
    (m, r, g) => {
      if (g === 0) {
        const i = nr(r, 1, 6);
        return sarcina(r, { scena: '📅', text: `Azi lucrezi ${ZILE[i]}. Ce zi a fost ieri?`, corect: mare(ZILE[i - 1]), gresite: [mare(ZILE[(i + 1) % 7]), mare(ZILE[(i + 2) % 7])] });
      }
      if (g === 1) {
        const s = nr(r, 7, 12);
        const h = nr(r, 2, 5);
        return sarcina(r, { scena: '🕗', text: `Tura ta începe la ora ${s} și ține ${h} ore. La ce oră se termină?`, corect: `La ora ${s + h}`, gresite: [`La ora ${s + h + 1}`, `La ora ${s + h - 1}`] });
      }
      if (g === 2) {
        const s = nr(r, 7, 12);
        const h = nr(r, 2, 5);
        return sarcina(r, { scena: '🕗', text: `Tura ta începe la ora ${s} și jumătate și ține ${h} ore. La ce oră se termină?`, corect: `La ora ${s + h} și jumătate`, gresite: [`La ora ${s + h + 1} și jumătate`, `La ora ${s + h}`] });
      }
      if (g === 4 && r() < 0.4) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: '📅', text: `O lucrare mare ține ${n} săptămâni. Câte zile sunt?`, corect: 7 * n, gresite: aproape(r, 7 * n) });
      }
      const s = 60 * nr(r, 7, 12) + alege([0, 10, 15, 20, 30, 40], r);
      const d = alege([20, 25, 30, 35, 40, 45, 50], r);
      return sarcina(r, { scena: '⏱️', text: `Începi o sarcină la ${ora(s)} și lucrezi ${d}${de(d)} minute. La ce oră termini?`, corect: `La ${ora(s + d)}`, gresite: [`La ${ora(s + d + 10)}`, `La ${ora(s + d + 60)}`] });
    },
  ],
];

/** Grupurile de sarcini până la treapta nivelului: [sarcinile meseriei, abilitatea treptei 2, …]. */
function grupuri(m, nivel) {
  const t = treaptaDe(nivel);
  return [SARCINI[m.id], ...ABILITATI.slice(0, t - 1).map((lista) => lista.map((f) => (r, g) => f(m, r, g)))];
}

// ---------------------------------------------------------------- tura de lucru
const ture = new Map(); // id → { student, meserie, sarcini, raspunsuri, creat }
const VIATA_TURA = 60 * 60 * 1000;
function curata() {
  const acum = Date.now();
  for (const [k, t] of ture) if (acum - t.creat > VIATA_TURA) ture.delete(k);
}

const F = () => require('./familie');
/** „Fără cronometru” (A3): implicit la pregătitoare și clasa I, sau ales de părinte → nicio limită pe sarcină. */
const faraTimp = (s) => !!require('./setari-copil').pentru(s.id, F().gradeOf(s)).fara_timp;
const ziRo = () => F().ziRo();

function progres(studentId) {
  const m = new Map(all('SELECT meserie, stele, ture FROM meserii WHERE student_id = ?', studentId).map((x) => [x.meserie, x]));
  return m;
}
/** Stelele de la fiecare nivel al unei meserii: [stele nivel 1, …, stele nivel 50]. */
function nivele(studentId, meserie) {
  const st = Array(NR_NIVELE).fill(0);
  for (const x of all('SELECT nivel, stele FROM meserii_nivele WHERE student_id = ? AND meserie = ?', studentId, meserie)) if (x.nivel >= 1 && x.nivel <= NR_NIVELE) st[x.nivel - 1] = x.stele;
  return st;
}
/** Câte niveluri sunt trecute la rând (cu cel puțin 2 stele) și care e nivelul deschis acum. */
function stadiu(st) {
  let terminate = 0;
  while (terminate < NR_NIVELE && st[terminate] >= 2) terminate++;
  return { terminate, deschis: Math.min(NR_NIVELE, terminate + 1), titlu: titlu(terminate) };
}

/** Ecranul cu meseriile: nivelul fiecăreia, stelele pe niveluri și uniformele câștigate. */
function pentruCopil(s) {
  const p = progres(s.id);
  const azi = one('SELECT n FROM meserii_zi WHERE student_id = ? AND zi = ?', s.id, ziRo())?.n || 0;
  const fara = faraTimp(s);
  const toate = new Map();
  for (const x of all('SELECT meserie, nivel, stele FROM meserii_nivele WHERE student_id = ?', s.id)) {
    if (!toate.has(x.meserie)) toate.set(x.meserie, Array(NR_NIVELE).fill(0));
    if (x.nivel >= 1 && x.nivel <= NR_NIVELE) toate.get(x.meserie)[x.nivel - 1] = x.stele;
  }
  return {
    meserii: MESERII.map((m) => {
      const st = toate.get(m.id) || Array(NR_NIVELE).fill(0);
      return { id: m.id, icon: m.icon, nume: m.nume, loc: m.loc, fundal: m.fundal, uniforma: m.uniforma, stele: p.get(m.id)?.stele || 0, ture: p.get(m.id)?.ture || 0, niveluri: st, ...stadiu(st) };
    }),
    nivele: NIVELE.map((n, k) => ({ nivel: k + 1, sarcini: n.sarcini, sec: fara ? 0 : n.sec, titlu: TITLURI[k], treapta: n.treapta, mare: n.mare })),
    trepte: TREPTE.map((t, k) => ({ nr: k + 1, icon: t.icon, nume: t.nume, abilitate: t.abilitate, de_la: 10 * k + 1, pana_la: 10 * k + 10 })),
    insigne_la: [...INSIGNE_NIVEL.keys()],
    fara_timp: fara,
    banuti: { pe_tura: BANUTI.pe_tura, ramase_azi: Math.max(0, BANUTI.ture_pe_zi - azi), nivel: BANI_NIVEL, nivel_10: BANI_NIVEL_10, treapta: BANI_TREAPTA },
    pe_tura: PE_TURA,
  };
}

/** Ce grup dă fiecare sarcină a turei: treapta 1 doar meseria de bază; apoi jumătate din abilitatea nouă și restul
 *  din cele de dinainte, pe rând; la tura mare (nivelul 20, 30, 40, 50), din toate grupurile, pe rând. */
function plan(nivel, nrGrupuri, r) {
  const { sarcini: n, mare } = NIVELE[nivel - 1];
  if (nrGrupuri === 1) return Array(n).fill(0);
  if (mare) return amesteca(Array.from({ length: n }, (_, i) => i % nrGrupuri), r);
  const noi = Math.ceil(n / 2);
  return amesteca([...Array(noi).fill(nrGrupuri - 1), ...Array.from({ length: n - noi }, (_, i) => i % (nrGrupuri - 1))], r);
}

// 🎯 Nivelul potrivit (nivel-potrivit.js, la matematică): Ușor = numerele de la 3 niveluri mai jos, Greu = de la
// 3 niveluri mai sus (tot în limita programei clasei); sarcinile, abilitățile și cronometrul rămân ale nivelului ales.
const PAS_POTRIVIT = 3;
const coloanaNumere = (nivel, potrivit) => (potrivit === 'usor' ? Math.max(1, nivel - PAS_POTRIVIT) : potrivit === 'greu' ? Math.min(NR_NIVELE, nivel + PAS_POTRIVIT) : nivel);
/** Sarcinile unei ture: din tipurile fiecărui grup, pe rând, fără aceeași întrebare de două ori. */
function genereaza(m, g, nivel, r, potrivit = 'normal') {
  const n = NIVELE[nivel - 1].sarcini;
  const gr = grupuri(m, nivel);
  const ordine = plan(nivel, gr.length, r);
  return cuNivel(coloanaNumere(nivel, potrivit), () => {
    const out = [];
    const vazute = new Set();
    const tipuri = gr.map(() => []);
    for (let k = 0; out.length < n && k < n * 12; k++) {
      const q = ordine[out.length];
      if (!tipuri[q].length) tipuri[q] = amesteca(gr[q], r);
      const x = tipuri[q].pop()(r, g);
      const cheie = `${x.scena}|${x.text}`;
      if (vazute.has(cheie) && k < n * 10) continue;
      vazute.add(cheie);
      out.push(x);
    }
    return out;
  });
}

/** Începe o tură la nivelul cerut (doar unul deschis): sarcinile meseriei, pe măsura clasei și a nivelului. */
function start(s, meserieId, nivelCerut) {
  const m = DUPA_ID.get(String(meserieId || ''));
  if (!m) throw new HttpError(404, 'Meseria nu există.');
  curata();
  const { deschis } = stadiu(nivele(s.id, m.id));
  const nivel = nivelCerut == null ? deschis : Number(nivelCerut);
  if (!Number.isInteger(nivel) || nivel < 1 || nivel > NR_NIVELE) throw new HttpError(400, 'Nivelul nu există.');
  if (nivel > deschis) throw new HttpError(403, `Nivelul ${nivel} se deschide după ce treci nivelul ${nivel - 1}.`);
  const g = Math.max(0, Math.min(4, F().gradeOf(s) ?? 1));
  const r = require('./concurs').rng(crypto.randomInt(1, 2 ** 31));
  const NP = require('./nivel-potrivit');
  const potrivit = NP.nivel(s.id, 'matematica');
  const sarcini = genereaza(m, g, nivel, r, potrivit);
  const id = crypto.randomBytes(9).toString('base64url');
  ture.set(id, { student: s.id, meserie: m.id, nivel, sarcini, raspunsuri: [], creat: Date.now() });
  const t = treaptaDe(nivel);
  return {
    tura: id,
    nivel,
    titlu: TITLURI[nivel - 1],
    treapta: { nr: t, icon: TREPTE[t - 1].icon, nume: TREPTE[t - 1].nume, abilitate: TREPTE[t - 1].abilitate },
    mare: NIVELE[nivel - 1].mare, // 🏆 tura mare: din toate abilitățile
    abilitate_noua: t >= 2 && nivel % 10 === 1 ? TREPTE[t - 1].abilitate : null,
    // fără cronometru: nicio limită pe sarcină (serverul nu verifică timpul, deci răspunsul vine fără penalizare)
    sec: faraTimp(s) ? 0 : NIVELE[nivel - 1].sec,
    meserie: { id: m.id, icon: m.icon, nume: m.nume, loc: m.loc, fundal: m.fundal, uniforma: m.uniforma },
    sarcini: sarcini.map((x) => ({ scena: x.scena, text: x.text, rostit: x.rostit || undefined, choices: x.choices })),
    nivel_potrivit: { materie: 'matematica', nivel: potrivit, eticheta: NP.ETICHETE[potrivit], ales_de_parinte: !!NP.alesDeParinte(s.id) },
  };
}

/** Stelele unei ture: toate corecte = 3, cel puțin 80% = 2 (nivelul e trecut), cel puțin 60% = 1. */
const stele = (corecte, din = PE_TURA) => (corecte >= din ? 3 : corecte >= Math.ceil(din * 0.8) ? 2 : corecte >= Math.ceil(din * 0.6) ? 1 : 0);
const insigna = (studentId, cod, text) => {
  if (one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = ?', studentId, cod)) return null;
  run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', studentId, cod, text);
  return text;
};

/** Răspunsul la sarcina i. La ultima: stelele nivelului, nivelul următor, bănuții, uniforma (prima tură perfectă). */
function raspunde(s, turaId, i, ales) {
  const t = ture.get(String(turaId || ''));
  if (!t || t.student !== s.id) throw new HttpError(404, 'Tura s-a terminat. Începe una nouă!');
  if (i !== t.raspunsuri.length || !t.sarcini[i]) throw new HttpError(409, 'Sarcina asta a trecut.');
  const x = t.sarcini[i];
  const corect = ales === x.corect;
  t.raspunsuri.push(corect);
  const potrivit = require('./nivel-potrivit').raspuns(s.id, 'matematica', corect); // 🎯 contează pentru tura următoare
  if (t.raspunsuri.length < t.sarcini.length) return { corect, raspuns: x.corect, gata: false, nivel_potrivit: potrivit };

  ture.delete(String(turaId));
  const din = t.sarcini.length;
  const corecte = t.raspunsuri.filter(Boolean).length;
  const st = stele(corecte, din);
  const m = DUPA_ID.get(t.meserie);
  const inainte = one('SELECT stele FROM meserii WHERE student_id = ? AND meserie = ?', s.id, m.id)?.stele || 0;
  const nivelInainte = stadiu(nivele(s.id, m.id));
  const steleNivelInainte = one('SELECT stele FROM meserii_nivele WHERE student_id = ? AND meserie = ? AND nivel = ?', s.id, m.id, t.nivel)?.stele || 0;
  run(
    `INSERT INTO meserii (student_id, meserie, stele, ture) VALUES (?, ?, ?, 1)
     ON CONFLICT (student_id, meserie) DO UPDATE SET stele = MAX(stele, excluded.stele), ture = ture + 1`,
    s.id, m.id, st,
  );
  run(
    `INSERT INTO meserii_nivele (student_id, meserie, nivel, stele) VALUES (?, ?, ?, ?)
     ON CONFLICT (student_id, meserie, nivel) DO UPDATE SET stele = MAX(stele, excluded.stele)`,
    s.id, m.id, t.nivel, st,
  );
  const dupa = stadiu(nivele(s.id, m.id));
  // bănuții: pentru o tură bună, de cel mult BANUTI.ture_pe_zi ori pe zi
  let bani = 0;
  if (st >= 1) {
    const zi = ziRo();
    const azi = one('SELECT n FROM meserii_zi WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0;
    if (azi < BANUTI.ture_pe_zi) {
      bani = BANUTI.pe_tura;
      run('INSERT INTO meserii_zi (student_id, zi, n) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET n = n + 1', s.id, zi);
    }
  }
  // nivelul trecut prima dată: bonus (o singură dată pe nivel, mai mare la sfârșitul unei trepte), iar la 5, 10, 20,
  // 30, 40 și 50, insigne (codurile vechi, „-n5” și „-n10”, au rămas aceleași)
  const trecutAcum = st >= 2 && steleNivelInainte < 2;
  let baniNivel = 0;
  const insigne = [];
  if (trecutAcum) {
    baniNivel = BANI_NIVEL + (t.nivel % 10 === 0 ? BANI_TREAPTA : 0);
    const semn = INSIGNE_NIVEL.get(t.nivel);
    if (semn) insigne.push(insigna(s.id, `meserie-${m.id}-n${t.nivel}`, `${semn} ${m.nume}: nivelul ${t.nivel} – ${TITLURI[t.nivel - 1]}`));
  }
  const tr = treaptaDe(t.nivel);
  if (bani + baniNivel) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani + baniNivel, s.id);
  // uniforma și insigna: prima tură perfectă
  let uniforma = null;
  if (st === 3 && inainte < 3) {
    run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect) VALUES (?, ?)', s.id, m.uniforma);
    insigna(s.id, `meserie-${m.id}`, m.insigna);
    uniforma = { id: m.uniforma, insigna: m.insigna };
  }
  return {
    corect, raspuns: x.corect, gata: true, nivel_potrivit: potrivit,
    rezultat: {
      corecte, din, stele: st, bani, uniforma, coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins,
      nivel: t.nivel, trecut: st >= 2, bani_nivel: baniNivel, insigne: insigne.filter(Boolean),
      deblocat: dupa.deschis > nivelInainte.deschis ? dupa.deschis : null, ultimul: t.nivel === NR_NIVELE,
      // ultimul nivel al unei trepte, trecut acum: treapta terminată și ce urmează
      treapta_gata: trecutAcum && t.nivel % 10 === 0 ? { nr: tr, icon: TREPTE[tr - 1].icon, nume: TREPTE[tr - 1].nume } : null,
      treapta_noua: trecutAcum && t.nivel % 10 === 0 && TREPTE[tr] ? { nr: tr + 1, icon: TREPTE[tr].icon, nume: TREPTE[tr].nume, abilitate: TREPTE[tr].abilitate } : null,
      terminate: dupa.terminate, titlu: dupa.titlu, deschis: dupa.deschis,
    },
  };
}

module.exports = { MESERII, SARCINI, ABILITATI, LEXIC, EXPERT, TREPTE, PE_TURA, BANUTI, NIVELE, NR_NIVELE, TITLURI, BANI_NIVEL, BANI_NIVEL_10, BANI_TREAPTA, INSIGNE_NIVEL, PLAFON, PROGRAMA, cuNivel, treaptaDe, genereaza, pentruCopil, start, raspunde, stele, __corect: (tura, i) => ture.get(tura)?.sarcini[i]?.corect };
