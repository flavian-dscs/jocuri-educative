'use strict';
// „De-a meseriile”: copilul intră în pielea unui doctor, pompier, mecanic, polițist, vânzător, profesor,
// pilot sau șofer de autobuz și face o tură de lucru: 5 sarcini din meseria aleasă, pe măsura clasei lui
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

const PE_TURA = 5;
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
];
const DUPA_ID = new Map(MESERII.map((m) => [m.id, m]));

// ---------------------------------------------------------------- unelte
const MAX = [10, 20, 100, 1000, 1000]; // cât de mari pot fi numerele, pe clasă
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
      return sarcina(r, { scena: '💊', text: `Pacientul ia ${a} pastile dimineața și ${b} seara. Câte pastile ia într-o zi?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🪑', text: `În sala de așteptare sunt ${a} pacienți. ${b === 1 ? 'Intră unul' : `Intră ${b}`} la doctor. Câți mai așteaptă?`, corect: rez, gresite: aproape(r, rez) });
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
      return sarcina(r, { scena: '🚒', text: `La remiză sunt ${a} pompieri. Mai vin ${b}. Câți pompieri sunt acum?`, corect: rez, gresite: aproape(r, rez) });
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
      return sarcina(r, { scena: '⛽', text: `Rezervorul are ${a} litri de benzină. Mecanicul mai pune ${b} litri. Câți litri sunt acum?`, corect: rez, gresite: aproape(r, rez) });
    },
    (r, g) => {
      const { a, b, rez } = diferenta(r, g);
      return sarcina(r, { scena: '🔩', text: `Mecanicul avea ${a} șuruburi. A folosit ${b}. Câte i-au rămas?`, corect: rez, gresite: aproape(r, rez) });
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
      return sarcina(r, { scena: '🍎🥖', text: `Un client cumpără mere de ${a} lei și pâine de ${b} lei. Cât plătește în total?`, corect: `${rez} lei`, gresite: aproape(r, rez).map((x) => `${x} lei`) });
    },
    (r, g) => {
      const m = MAX[Math.max(g, 1)];
      const plata = g === 0 ? 10 : alege([10, 20, 50, 100].filter((x) => x <= m), r);
      const pret = nr(r, 1, plata - 1);
      return sarcina(r, { scena: '💵', text: `Produsul costă ${pret} lei. Clientul îți dă ${plata} lei. Cât rest îi dai?`, corect: `${plata - pret} lei`, gresite: aproape(r, plata - pret).map((x) => `${x} lei`) });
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
      return sarcina(r, { scena: '🏷️', text: 'Care produs este cel mai ieftin?', corect: `Mingea de ${ieftin} lei`, gresite: [`Păpușa de ${p[1]} lei`, `Trenulețul de ${p[2]} lei`] });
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
      return sarcina(r, { scena: '👧👦', text: `În clasă sunt ${a} fete și ${b} băieți. Câți elevi sunt în total?`, corect: rez, gresite: aproape(r, rez) });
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
      return sarcina(r, { scena: '🧳', text: `În avion urcă ${a} pasageri, apoi încă ${b}. Câți pasageri sunt în avion?`, corect: rez, gresite: aproape(r, rez) });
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
      return sarcina(r, { scena: '🚏', text: `În autobuz sunt ${a} călători. La stație coboară ${coboara} și urcă ${urca}. Câți călători sunt acum?`, corect: rez, gresite: aproape(r, rez) });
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
      return sarcina(r, { scena: '🎫', text: `Un bilet costă ${p} lei. Cât costă ${n} bilete?`, corect: `${n * p} lei`, gresite: aproape(r, n * p).map((x) => `${x} lei`) });
    },
    (r) => sarcina(r, { scena: '🚦', ...cunoaste(r, [
      ['Semaforul e roșu. Ce face șoferul?', '🛑 Oprește', '💨 Accelerează', '🎵 Claxonează și trece'],
      ['Ce semn arată că pietonii traversează pe acolo?', '🦓 Trecerea de pietoni', '⛽ Benzinăria', '🅿️ Parcarea'],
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
const ziRo = () => F().ziRo();

function progres(studentId) {
  const m = new Map(all('SELECT meserie, stele, ture FROM meserii WHERE student_id = ?', studentId).map((x) => [x.meserie, x]));
  return m;
}

/** Ecranul cu meseriile: stelele de până acum și uniformele câștigate. */
function pentruCopil(s) {
  const p = progres(s.id);
  const azi = one('SELECT n FROM meserii_zi WHERE student_id = ? AND zi = ?', s.id, ziRo())?.n || 0;
  return {
    meserii: MESERII.map((m) => ({ id: m.id, icon: m.icon, nume: m.nume, loc: m.loc, fundal: m.fundal, uniforma: m.uniforma, stele: p.get(m.id)?.stele || 0, ture: p.get(m.id)?.ture || 0 })),
    banuti: { pe_tura: BANUTI.pe_tura, ramase_azi: Math.max(0, BANUTI.ture_pe_zi - azi) },
    pe_tura: PE_TURA,
  };
}

/** Începe o tură: sarcinile meseriei, pe măsura clasei copilului. */
function start(s, meserieId) {
  const m = DUPA_ID.get(String(meserieId || ''));
  if (!m) throw new HttpError(404, 'Meseria nu există.');
  curata();
  const g = Math.max(0, Math.min(4, F().gradeOf(s) ?? 1));
  const r = require('./concurs').rng(crypto.randomInt(1, 2 ** 31));
  const sarcini = amesteca(SARCINI[m.id], r).slice(0, PE_TURA).map((f) => f(r, g));
  const id = crypto.randomBytes(9).toString('base64url');
  ture.set(id, { student: s.id, meserie: m.id, sarcini, raspunsuri: [], creat: Date.now() });
  return {
    tura: id,
    meserie: { id: m.id, icon: m.icon, nume: m.nume, loc: m.loc, fundal: m.fundal, uniforma: m.uniforma },
    sarcini: sarcini.map((x) => ({ scena: x.scena, text: x.text, rostit: x.rostit || undefined, choices: x.choices })),
  };
}

const stele = (corecte) => (corecte >= PE_TURA ? 3 : corecte >= PE_TURA - 1 ? 2 : corecte >= 3 ? 1 : 0);

/** Răspunsul la sarcina i. La ultima: stelele, bănuții, uniforma (prima dată cu 3 stele). */
function raspunde(s, turaId, i, ales) {
  const t = ture.get(String(turaId || ''));
  if (!t || t.student !== s.id) throw new HttpError(404, 'Tura s-a terminat. Începe una nouă!');
  if (i !== t.raspunsuri.length || !t.sarcini[i]) throw new HttpError(409, 'Sarcina asta a trecut.');
  const x = t.sarcini[i];
  const corect = ales === x.corect;
  t.raspunsuri.push(corect);
  if (t.raspunsuri.length < t.sarcini.length) return { corect, raspuns: x.corect, gata: false };

  ture.delete(String(turaId));
  const corecte = t.raspunsuri.filter(Boolean).length;
  const st = stele(corecte);
  const m = DUPA_ID.get(t.meserie);
  const inainte = one('SELECT stele FROM meserii WHERE student_id = ? AND meserie = ?', s.id, m.id)?.stele || 0;
  run(
    `INSERT INTO meserii (student_id, meserie, stele, ture) VALUES (?, ?, ?, 1)
     ON CONFLICT (student_id, meserie) DO UPDATE SET stele = MAX(stele, excluded.stele), ture = ture + 1`,
    s.id, m.id, st,
  );
  // bănuții: pentru o tură bună, de cel mult BANUTI.ture_pe_zi ori pe zi
  let bani = 0;
  if (corecte >= 3) {
    const zi = ziRo();
    const azi = one('SELECT n FROM meserii_zi WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0;
    if (azi < BANUTI.ture_pe_zi) {
      bani = BANUTI.pe_tura;
      run('INSERT INTO meserii_zi (student_id, zi, n) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET n = n + 1', s.id, zi);
      run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
    }
  }
  // uniforma și insigna: prima tură perfectă
  let uniforma = null;
  if (st === 3 && inainte < 3) {
    run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect) VALUES (?, ?)', s.id, m.uniforma);
    if (!one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = ?', s.id, `meserie-${m.id}`)) run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', s.id, `meserie-${m.id}`, m.insigna);
    uniforma = { id: m.uniforma, insigna: m.insigna };
  }
  return { corect, raspuns: x.corect, gata: true, rezultat: { corecte, din: t.sarcini.length, stele: st, bani, uniforma, coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins } };
}

module.exports = { MESERII, SARCINI, PE_TURA, BANUTI, pentruCopil, start, raspunde, stele, __corect: (tura, i) => ture.get(tura)?.sarcini[i]?.corect };
