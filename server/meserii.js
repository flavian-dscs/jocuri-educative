'use strict';
// „De-a meseriile”: copilul intră în pielea unuia dintre cei 20 de meseriași (doctor, pompier, mecanic, polițist,
// vânzător, profesor, pilot, șofer de autobuz, bucătar, veterinar, constructor, frizer, fermier, astronaut,
// programator, cofetar, poștaș, pictor, fotbalist, muzician) și face o tură de lucru: 5 sarcini din meseria aleasă, pe măsura clasei lui
// (numere până la 10 la pregătitoare, până la 1000 la a III-a…), plus ce trebuie să știe orice copil
// (112, semaforul, ce mâncăm ca să fim sănătoși).
//  - la fiecare tură, copilul poartă uniforma meseriei (casca, chipiul, boneta);
//  - stele după răspunsurile corecte; la prima tură cu toate corecte (3 stele) primește uniforma în garderobă
//    și insigna meseriei;
//  - bănuți pentru ture bune (cel puțin 3 corecte), cu plafon pe zi.
// Răspunsurile corecte stau pe server; telefonul primește doar enunțul și variantele.
const crypto = require('node:crypto');
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');

const PE_TURA = 5; // sarcinile la nivelul 1
// Cele 10 niveluri ale fiecărei meserii: mai multe sarcini, numere mai mari, apoi cronometru (secunde pe sarcină).
const NIVELE = [
  { sarcini: 5, sec: 0 }, { sarcini: 5, sec: 0 }, { sarcini: 6, sec: 0 }, { sarcini: 6, sec: 45 }, { sarcini: 7, sec: 40 },
  { sarcini: 7, sec: 35 }, { sarcini: 8, sec: 30 }, { sarcini: 8, sec: 30 }, { sarcini: 9, sec: 25 }, { sarcini: 10, sec: 25 },
];
const NR_NIVELE = NIVELE.length;
const TITLURI = ['Ucenic', 'Ajutor', 'Începător', 'Harnic', 'Priceput', 'Iscusit', 'Expert', 'Maestru', 'Campion', 'Legendă'];
const titlu = (terminate) => (terminate ? TITLURI[terminate - 1] : 'Nou venit');
const BANI_NIVEL = 5; // bonus la prima trecere a unui nivel (o singură dată pe nivel)
const BANI_NIVEL_10 = 25; // și încă o dată la ultimul
const BANUTI = { pe_tura: 3, ture_pe_zi: 5 };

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
];
const DUPA_ID = new Map(MESERII.map((m) => [m.id, m]));

// ---------------------------------------------------------------- unelte
// Cât de mari pot fi numerele, pe clasă (rândul) și nivel (coloana), în limita programei:
// pregătitoare 0–10, clasa I până la 100, a II-a până la 1000, a III-a și a IV-a cu numere mai mari, dar încă
// potrivite poveștii (nu 50 000 de pasageri într-un avion).
const PLAFON = [
  [5, 6, 7, 8, 9, 10, 10, 10, 10, 10],
  [10, 15, 20, 20, 30, 40, 50, 60, 80, 100],
  [20, 30, 50, 80, 100, 200, 300, 500, 800, 1000],
  [50, 100, 200, 300, 500, 600, 700, 800, 900, 1000],
  [100, 200, 500, 1000, 1000, 2000, 3000, 5000, 8000, 10000],
];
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
      const scris = gresit ? rez + nr(r, 1, 3) : rez;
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
};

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
/** Stelele de la fiecare nivel al unei meserii: [stele nivel 1, …, stele nivel 10]. */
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
    nivele: NIVELE.map((n, k) => ({ nivel: k + 1, sarcini: n.sarcini, sec: fara ? 0 : n.sec, titlu: TITLURI[k] })),
    fara_timp: fara,
    banuti: { pe_tura: BANUTI.pe_tura, ramase_azi: Math.max(0, BANUTI.ture_pe_zi - azi), nivel: BANI_NIVEL, nivel_10: BANI_NIVEL_10 },
    pe_tura: PE_TURA,
  };
}

/** Sarcinile unei ture: din cele 5 tipuri ale meseriei, pe rând, fără aceeași întrebare de două ori. */
function genereaza(m, g, nivel, r) {
  const n = NIVELE[nivel - 1].sarcini;
  return cuNivel(nivel, () => {
    const out = [];
    const vazute = new Set();
    let tipuri = [];
    for (let k = 0; out.length < n && k < n * 12; k++) {
      if (!tipuri.length) tipuri = amesteca(SARCINI[m.id], r);
      const x = tipuri.pop()(r, g);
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
  const sarcini = genereaza(m, g, nivel, r);
  const id = crypto.randomBytes(9).toString('base64url');
  ture.set(id, { student: s.id, meserie: m.id, nivel, sarcini, raspunsuri: [], creat: Date.now() });
  return {
    tura: id,
    nivel,
    titlu: TITLURI[nivel - 1],
    // fără cronometru: nicio limită pe sarcină (serverul nu verifică timpul, deci răspunsul vine fără penalizare)
    sec: faraTimp(s) ? 0 : NIVELE[nivel - 1].sec,
    meserie: { id: m.id, icon: m.icon, nume: m.nume, loc: m.loc, fundal: m.fundal, uniforma: m.uniforma },
    sarcini: sarcini.map((x) => ({ scena: x.scena, text: x.text, rostit: x.rostit || undefined, choices: x.choices })),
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
  if (t.raspunsuri.length < t.sarcini.length) return { corect, raspuns: x.corect, gata: false };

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
  // nivelul trecut prima dată: bonus (o singură dată pe nivel), iar la 5 și la 10, insigne
  const trecutAcum = st >= 2 && steleNivelInainte < 2;
  let baniNivel = 0;
  const insigne = [];
  if (trecutAcum) {
    baniNivel = BANI_NIVEL + (t.nivel === NR_NIVELE ? BANI_NIVEL_10 : 0);
    if (t.nivel === 5) insigne.push(insigna(s.id, `meserie-${m.id}-n5`, `⭐ ${m.nume}: nivelul 5 – ${TITLURI[4]}`));
    if (t.nivel === NR_NIVELE) insigne.push(insigna(s.id, `meserie-${m.id}-n10`, `🏆 ${m.nume}: nivelul 10 – ${TITLURI[9]}`));
  }
  if (bani + baniNivel) run('UPDATE students SET coins = coins + ? WHERE id = ?', bani + baniNivel, s.id);
  // uniforma și insigna: prima tură perfectă
  let uniforma = null;
  if (st === 3 && inainte < 3) {
    run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect) VALUES (?, ?)', s.id, m.uniforma);
    insigna(s.id, `meserie-${m.id}`, m.insigna);
    uniforma = { id: m.uniforma, insigna: m.insigna };
  }
  return {
    corect, raspuns: x.corect, gata: true,
    rezultat: {
      corecte, din, stele: st, bani, uniforma, coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins,
      nivel: t.nivel, trecut: st >= 2, bani_nivel: baniNivel, insigne: insigne.filter(Boolean),
      deblocat: dupa.deschis > nivelInainte.deschis ? dupa.deschis : null, ultimul: t.nivel === NR_NIVELE,
      terminate: dupa.terminate, titlu: dupa.titlu, deschis: dupa.deschis,
    },
  };
}

module.exports = { MESERII, SARCINI, PE_TURA, BANUTI, NIVELE, NR_NIVELE, TITLURI, BANI_NIVEL, BANI_NIVEL_10, PLAFON, cuNivel, pentruCopil, start, raspunde, stele, __corect: (tura, i) => ture.get(tura)?.sarcini[i]?.corect };
