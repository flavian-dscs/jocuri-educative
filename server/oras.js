'use strict';
// 🏙️ Orașul Isteț (etapa 1: centrul orașului): copilul conduce o mașinuță printr-un oraș 3D, cu Kooli în dreapta.
// Centrul are 20 de clădiri (4 coloane × 5 rânduri): Casa mea (de aici pornește), Gara (spre cartierele care vin
// în etapa 2) și 18 clădiri cu câte o meserie: 13 din „De-a meseriile” și 5 meserii noi (bibliotecar, casier,
// farmacist, brutar, ghid de muzeu).
//  - la o clădire, copilul începe o tură de lucru: 3–5 sarcini; la fiecare, conduce până la o clădire din oraș
//    și acolo răspunde la o întrebare pe măsura clasei lui;
//  - stele de oraș (1–3) pe meserie, după răspunsuri: nu se cheltuiesc, sunt progresul orașului;
//  - bănuți pentru ture bune, cu plafon pe zi (ca jocul să nu aducă mai mult decât lecțiile);
//  - la prima tură perfectă: insigna meseriei (și uniforma, la meseriile din „De-a meseriile”);
//  - semafoarele: după 10 opriri corecte la roșu, abțibildul „Permis de conducere”.
// „De-a meseriile” rămâne și joc separat; aici folosim aceleași întrebări, dar progresul orașului e al lui.
// Răspunsurile corecte stau pe server; telefonul primește doar enunțul și variantele.
const crypto = require('node:crypto');
const { one, all, run, db } = require('./db');
const { HttpError } = require('./auth');
const Me = require('./meserii');

db.exec(`
CREATE TABLE IF NOT EXISTS oras_meserii (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  meserie    TEXT NOT NULL,
  stele      INTEGER NOT NULL DEFAULT 0,
  ture       INTEGER NOT NULL DEFAULT 0,
  bune       INTEGER NOT NULL DEFAULT 0,      -- ture cu cel puțin 2 stele (întrebările cresc cu ele)
  PRIMARY KEY (student_id, meserie)
);
CREATE TABLE IF NOT EXISTS oras_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  n          INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, zi)
);
CREATE TABLE IF NOT EXISTS oras_stare (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  opriri     INTEGER NOT NULL DEFAULT 0       -- opriri corecte la semaforul roșu
);
`);

const BANUTI = { pe_tura: 3, ture_pe_zi: 5 };
const PERMIS = 10; // opriri corecte la roșu pentru „Permis de conducere”
const OPRIRI_PE_CERERE = 3; // cât poate trimite telefonul o dată (nu se pot umfla)

// Meseriile noi din oraș (cele vechi vin din „De-a meseriile”, cu uniformele lor).
const NOI = [
  { id: 'bibliotecar', icon: '📚', nume: 'Bibliotecar', insigna: '📚 Bibliotecar ordonat' },
  { id: 'casier', icon: '🏦', nume: 'Casier', insigna: '🏦 Casier atent' },
  { id: 'farmacist', icon: '💊', nume: 'Farmacist', insigna: '💊 Farmacist grijuliu' },
  { id: 'brutar', icon: '🥖', nume: 'Brutar', insigna: '🥖 Brutar harnic' },
  { id: 'ghid', icon: '🏛️', nume: 'Ghid de muzeu', insigna: '🏛️ Ghid de muzeu' },
];

// Harta centrului: [id, icon, nume, meserie | null, coloana 0–3, rândul 0–4, culoare, etaje]
// Bulevardul Meseriilor trece între rândurile 1 și 2, cu trei semafoare.
const HARTA = [
  ['casa', '🏠', 'Casa mea', null, 0, 0, '#f9a8d4', 1],
  ['scoala', '🏫', 'Școala', 'profesor', 1, 0, '#fcd34d', 2],
  ['biblioteca', '📚', 'Biblioteca', 'bibliotecar', 2, 0, '#c4b5fd', 2],
  ['gara', '🚉', 'Gara', null, 3, 0, '#94a3b8', 2],
  ['posta', '📮', 'Poșta', 'postas', 0, 1, '#fde047', 1],
  ['magazinul', '🛒', 'Magazinul', 'vanzator', 1, 1, '#86efac', 1],
  ['banca', '🏦', 'Banca', 'casier', 2, 1, '#e2e8f0', 3],
  ['autogara', '🚌', 'Autogara', 'sofer', 3, 1, '#7dd3fc', 1],
  ['spitalul', '🏥', 'Spitalul', 'doctor', 0, 2, '#f8fafc', 4],
  ['farmacia', '💊', 'Farmacia', 'farmacist', 1, 2, '#a7f3d0', 1],
  ['veterinarul', '🐾', 'Veterinarul', 'veterinar', 2, 2, '#fed7aa', 1],
  ['pompierii', '🚒', 'Pompierii', 'pompier', 3, 2, '#f87171', 2],
  ['politia', '👮', 'Poliția', 'politist', 0, 3, '#93c5fd', 2],
  ['brutaria', '🥖', 'Brutăria', 'brutar', 1, 3, '#fdba74', 1],
  ['cofetaria', '🧁', 'Cofetăria', 'cofetar', 2, 3, '#fbcfe8', 1],
  ['restaurantul', '🍽️', 'Restaurantul', 'bucatar', 3, 3, '#fca5a5', 2],
  ['atelierul', '🔧', 'Atelierul auto', 'mecanic', 0, 4, '#cbd5e1', 1],
  ['frizeria', '💇', 'Frizeria', 'frizer', 1, 4, '#ddd6fe', 1],
  ['santierul', '👷', 'Șantierul', 'constructor', 2, 4, '#fde68a', 1],
  ['muzeul', '🏛️', 'Muzeul', 'ghid', 3, 4, '#e7e5e4', 2],
];
const CLADIRI = HARTA.map(([id, icon, nume, meserie, col, rand, culoare, etaje]) => ({ id, icon, nume, meserie, col, rand, culoare, etaje }));
const CLADIRE = new Map(CLADIRI.map((c) => [c.id, c]));
const VECHI = new Map(Me.MESERII.map((m) => [m.id, m]));
const NOUA = new Map(NOI.map((m) => [m.id, m]));
/** Meseria (veche sau nouă) cu clădirea ei. */
function meserie(id) {
  const c = CLADIRI.find((x) => x.meserie === id);
  if (!c) return null;
  const v = VECHI.get(id);
  const m = v ? { id, icon: v.icon, nume: v.nume, insigna: v.insigna, uniforma: v.uniforma } : { ...NOUA.get(id), uniforma: null };
  return { ...m, cladire: c.id, noua: !v };
}
const MESERII_ORAS = CLADIRI.filter((c) => c.meserie).map((c) => meserie(c.meserie));

// ---------------------------------------------------------------- unelte pentru întrebări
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
function sarcina(r, { scena, text, corect, gresite }) {
  const unice = [...new Set(amesteca([corect, ...gresite.filter((g) => String(g) !== String(corect))].slice(0, 4).map(String), r))];
  return { scena, text, choices: unice, corect: unice.indexOf(String(corect)) };
}
function aproape(r, x, cate = 2) {
  const out = new Set();
  for (let k = 0; out.size < cate && k < 50; k++) {
    const d = nr(r, 1, x > 20 ? 10 : 3) * (r() < 0.5 ? -1 : 1);
    if (x + d >= 0 && x + d !== x) out.add(x + d);
  }
  return [...out];
}
const emoji = (e, n) => Array.from({ length: n }, () => e).join(' ');
const de = (n) => (n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : '');
const cate = (n, unu, multe, fem = true) => (n === 1 ? `${fem ? 'o' : 'un'} ${unu}` : `${n}${de(n)} ${multe}`);
const lei = (n) => (n === 1 ? '1 leu' : `${n}${de(n)} lei`);
const cunoaste = (r, l) => {
  const [text, corect, ...gresite] = alege(l, r);
  return { text, corect, gresite };
};
// cât de mari pot fi numerele în întrebările meseriilor noi, pe clasă
const MAXIM = [10, 20, 100, 1000, 1000];

// ---------------------------------------------------------------- întrebările meseriilor noi
const ALFABET = 'A Ă Â B C D E F G H I Î J K L M N O P Q R S Ș T Ț U V W X Y Z'.split(' ');
const CARTI = ['Albinuța', 'Balena', 'Capra', 'Delfinul', 'Elefantul', 'Fluturele', 'Girafa', 'Iepurele', 'Leul', 'Melcul', 'Norul', 'Oaia', 'Pisica', 'Racul', 'Soarele', 'Tigrul', 'Ursul', 'Vulpea', 'Zebra'];
const SARCINI_NOI = {
  bibliotecar: [
    (r) => {
      const c = amesteca(CARTI, r).slice(0, 3);
      const prima = [...c].sort((a, b) => a.localeCompare(b, 'ro'))[0];
      return sarcina(r, { scena: '📚', text: `Pui cărțile pe raft în ordinea alfabetului. Care carte vine prima: ${c.join(', ')}?`, corect: prima, gresite: c.filter((x) => x !== prima) });
    },
    (r) => {
      const i = nr(r, 0, ALFABET.length - 2);
      return sarcina(r, { scena: '🔤', text: `Rafturile au litere. Ce literă vine după ${ALFABET[i]}?`, corect: ALFABET[i + 1], gresite: [ALFABET[Math.max(0, i - 1)], ALFABET[Math.min(ALFABET.length - 1, i + 2)]] });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('📕', n), text: 'Câte cărți duci la școală?', corect: n, gresite: aproape(r, n) });
      }
      const p = nr(r, 10, Math.max(12, MAXIM[g]));
      const k = nr(r, 1, p - 1);
      return sarcina(r, { scena: '📖', text: `Cartea are ${p}${de(p)} pagini. Copilul a citit ${k}. Câte pagini mai are de citit?`, corect: p - k, gresite: aproape(r, p - k) });
    },
    (r) => sarcina(r, { scena: '🤫', ...cunoaste(r, [
      ['Cum vorbim în bibliotecă?', '🤫 Încet, ca să nu-i deranjăm pe ceilalți', '📣 Tare, să ne audă toți', '🎤 Cântăm'],
      ['Ce faci cu o carte împrumutată de la bibliotecă?', '📅 O aduc înapoi la timp, întreagă', '✂️ Decupez pozele', '🗑️ O arunc după ce o citesc'],
      ['Cine a scris povestea?', '✍️ Autorul', '🖨️ Imprimanta', '📦 Poștașul'],
    ]) }),
  ],
  casier: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🪙', n), text: 'Câte monede ai în casă?', corect: n, gresite: aproape(r, n) });
      }
      const b = g === 1 ? [1, 5, 10] : [1, 5, 10, 50, 100];
      const a = alege(b, r);
      const c = alege(b, r);
      return sarcina(r, { scena: '💵', text: `Un client aduce o bancnotă de ${lei(a)} și una de ${lei(c)}. Câți lei are?`, corect: a + c, gresite: aproape(r, a + c) });
    },
    (r, g) => {
      const [mare, mic] = alege(g < 2 ? [[5, 1], [10, 5], [10, 1]] : [[10, 1], [50, 10], [100, 10], [100, 50], [500, 100]], r);
      const n = mare / mic;
      return sarcina(r, { scena: '🔄', text: `Schimbi o bancnotă de ${lei(mare)} în bancnote de ${lei(mic)}. Câte primești?`, corect: n, gresite: aproape(r, n) });
    },
    (r, g) => {
      const m = MAXIM[g];
      const pret = nr(r, 1, Math.max(2, Math.floor(m * 0.8)));
      const dat = alege([5, 10, 20, 50, 100, 200, 500, 1000].filter((x) => x > pret && x <= Math.max(10, m)), r) || pret + 1;
      return sarcina(r, { scena: '🧾', text: `Factura este de ${lei(pret)}. Clientul plătește cu ${lei(dat)}. Cât rest îi dai?`, corect: dat - pret, gresite: aproape(r, dat - pret) });
    },
    (r, g) => g >= 2
      ? sarcina(r, { scena: '🪙', ...cunoaste(r, [['Câți bani are un leu?', '100 de bani', '10 bani', '1000 de bani'], ['Care bancnotă valorează mai mult?', '500 de lei', '100 de lei', '50 de lei']]) })
      : sarcina(r, { scena: '💰', ...cunoaste(r, [['Unde ținem banii în siguranță?', '🏦 La bancă sau în pușculiță', '🌳 În copac', '🗑️ La gunoi'], ['Ce valorează mai mult?', '10 lei', '5 lei', '1 leu']]) }),
  ],
  farmacist: [
    (r, g) => {
      const h = nr(r, 1, 12);
      if (g < 2) return sarcina(r, { scena: '🕐', text: `Ceasul de pe raft arată ora ${h} fix. Unde stă limba mică?`, corect: `La ${h}`, gresite: [`La ${h % 12 + 1}`, `La ${(h + 5) % 12 + 1}`] });
      const p = alege([4, 6, 8, 12], r);
      const s = nr(r, 6, 10);
      return sarcina(r, { scena: '💊', text: `Siropul se ia la ora ${s} dimineața și din nou peste ${p} ore. La ce oră e a doua doză?`, corect: `La ora ${s + p}`, gresite: [`La ora ${s + p + 1}`, `La ora ${s + p - 2}`] });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 8);
        return sarcina(r, { scena: emoji('🧴', n), text: 'Câte sticluțe pui pe raft?', corect: n, gresite: aproape(r, n) });
      }
      const pe = g === 1 ? 2 : nr(r, 2, 5);
      const zile = g === 1 ? nr(r, 2, 5) : nr(r, 3, 7);
      return sarcina(r, { scena: '📋', text: `Rețeta spune: ${cate(pe, 'pastilă', 'pastile')} pe zi, ${zile} zile. Câte pastile pui în cutie?`, corect: pe * zile, gresite: aproape(r, pe * zile) });
    },
    (r) => sarcina(r, { scena: '⚠️', ...cunoaste(r, [
      ['Cine îți dă medicamentele?', '👩‍⚕️ Doctorul sau părinții', '🧒 Iau singur din dulap', '🐶 Cățelul'],
      ['Ai găsit niște pastile colorate. Ce faci?', '🙋 Le dau unui adult', '🍬 Le mănânc, par bomboane', '🎒 Le pun în ghiozdan'],
      ['Ce te ajută când răcești?', '🍵 Ceaiul cald și odihna', '🍦 Înghețata', '🏃 Alergatul în ploaie'],
    ]) }),
    (r, g) => {
      if (g < 2) {
        const d = nr(r, 7, 9);
        const acum = nr(r, d - 3, d - 1);
        return sarcina(r, { scena: '⏰', text: `Farmacia se deschide la ora ${d}. Acum e ora ${acum}. Câte ore mai așteaptă clienții?`, corect: d - acum, gresite: aproape(r, d - acum) });
      }
      const d = nr(r, 7, 9);
      const i = nr(r, 18, 22);
      return sarcina(r, { scena: '⏰', text: `Farmacia se deschide la ora ${d} și se închide la ora ${i}. Câte ore stă deschisă?`, corect: i - d, gresite: aproape(r, i - d) });
    },
  ],
  brutar: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🥖', n), text: 'Câte pâini au ieșit din cuptor?', corect: n, gresite: aproape(r, n) });
      }
      const m = MAXIM[g];
      const a = nr(r, 1, Math.floor(m * 0.5));
      const b = nr(r, 1, m - a);
      return sarcina(r, { scena: '🥐', text: `Ai copt ${cate(a, 'chiflă', 'chifle')} dimineața și ${cate(b, 'chiflă', 'chifle')} la prânz. Câte chifle ai copt?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => {
      if (g < 2) {
        const a = nr(r, 3, g === 0 ? 9 : 18);
        const b = nr(r, 1, a - 1);
        return sarcina(r, { scena: '🧺', text: `În coș sunt ${cate(a, 'pâine', 'pâini')}. Duci ${b} la magazin. Câte rămân?`, corect: a - b, gresite: aproape(r, a - b) });
      }
      const pe = nr(r, 2, g === 2 ? 5 : 9);
      const tavi = nr(r, 2, g === 2 ? 5 : 9);
      return sarcina(r, { scena: '🍞', text: `Pui câte ${pe} pâini pe o tavă. Ai ${tavi} tăvi. Câte pâini coci?`, corect: pe * tavi, gresite: aproape(r, pe * tavi) });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '⚖️', ...cunoaste(r, [['Câte grame are un kilogram de făină?', '1000 de grame', '100 de grame', '10 grame'], ['Un litru de lapte are câți mililitri?', '1000 de mililitri', '100 de mililitri', '10 mililitri']]) })
      : sarcina(r, { scena: '🌾', ...cunoaste(r, [['Din ce se face făina pentru pâine?', '🌾 Din grâu', '🍎 Din mere', '🪨 Din pietre'], ['Unde coace brutarul pâinea?', '🔥 În cuptor', '🧊 În frigider', '🛁 În cadă']]) }),
    (r) => sarcina(r, { scena: '🧼', ...cunoaste(r, [
      ['Ce face brutarul înainte să frământe aluatul?', '🧼 Se spală pe mâini', '⚽ Se joacă cu mingea', '😴 Doarme'],
      ['De ce poartă brutarul bonetă?', '👨‍🍳 Ca să nu cadă fire de păr în aluat', '☀️ Ca să nu-l bată soarele', '🎉 E o petrecere'],
    ]) }),
  ],
  ghid: [
    (r) => sarcina(r, { scena: '🦖', ...cunoaste(r, [
      ['Vizitatorii întreabă: au trăit oamenii pe vremea dinozaurilor?', 'Nu, dinozaurii au trăit cu mult înainte', 'Da, se jucau împreună', 'Da, oamenii îi țineau în curte'],
      ['Ce găsesc arheologii când sapă?', '🏺 Lucruri vechi, de demult', '📱 Telefoane noi', '🍕 Pizza'],
      ['Cum ne purtăm în muzeu?', '👀 Privim cu grijă, fără să atingem exponatele', '🏃 Alergăm printre vitrine', '✏️ Desenăm pe exponate'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🧒', n), text: 'Câți copii sunt în grupul tău de vizitatori?', corect: n, gresite: aproape(r, n) });
      }
      const m = MAXIM[g];
      const a = nr(r, 2, Math.floor(m * 0.5));
      const b = nr(r, 1, m - a);
      return sarcina(r, { scena: '🎟️', text: `Dimineața au venit ${a} vizitatori, iar după-amiază ${b}. Câți vizitatori au fost azi?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '🏛️', ...cunoaste(r, [['Din ce popoare se trag românii?', 'Din daci și romani', 'Din vikingi', 'Din egipteni'], ['Ce arată o hartă veche din muzeu?', '🗺️ Cum arătau țările demult', '🎮 Un joc video', '🍳 O rețetă']]) })
      : sarcina(r, { scena: '🪐', ...cunoaste(r, [['Care planetă e casa noastră?', '🌍 Pământul', '🔴 Marte', '🪐 Saturn'], ['Ce animal mare are trompă?', '🐘 Elefantul', '🦒 Girafa', '🐢 Broasca țestoasă']]) }),
    (r) => sarcina(r, { scena: '🖼️', ...cunoaste(r, [
      ['Ce face un ghid de muzeu?', '🗣️ Le povestește vizitatorilor despre exponate', '🚒 Stinge incendii', '✂️ Tunde oameni'],
      ['De ce păstrăm lucrurile vechi în muzeu?', '📜 Ca să aflăm cum se trăia demult', '🗑️ Ca să le aruncăm mai târziu', '💰 Ca să le vindem'],
    ]) }),
  ],
};

// cum anunță Kooli drumul spre locul sarcinii, pe meserie (altfel: „Ai treabă la…”)
const DRUM = {
  postas: 'Duci scrisoarea la', sofer: 'Următoarea stație e la', doctor: 'Te cheamă un pacient de la', pompier: 'Urgență! Mergi repede la',
  politist: 'Ești chemat la', vanzator: 'Duci comanda la', profesor: 'Elevii te așteaptă la', bucatar: 'Duci mâncarea la',
  veterinar: 'Un animăluț are nevoie de tine la', constructor: 'Se repară ceva la', frizer: 'Un client te cheamă la',
  cofetar: 'Duci tortul la', mecanic: 'O mașină s-a stricat lângă', bibliotecar: 'Duci cărțile la', casier: 'Duci banii la',
  farmacist: 'Duci medicamentele la', brutar: 'Duci pâinea caldă la', ghid: 'Grupul de vizitatori te așteaptă la',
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
const pePrag = (g) => (g === 0 ? 3 : g === 1 ? 4 : 5); // sarcini pe tură, după clasă

/** Clădirile din apropiere (1–2 străzi), ca drumurile să fie scurte pentru cei mici. */
function urmatoarea(r, deLa, folosite) {
  const a = CLADIRE.get(deLa);
  const aproape = CLADIRI.filter((c) => c.id !== deLa && c.id !== 'gara' && !folosite.has(c.id) && Math.abs(c.col - a.col) + Math.abs(c.rand - a.rand) <= 2);
  const toate = CLADIRI.filter((c) => c.id !== deLa && c.id !== 'gara');
  return alege(aproape.length ? aproape : toate, r);
}

function intrebari(m, g, bune, r) {
  const n = pePrag(g);
  const tipuri0 = m.noua ? SARCINI_NOI[m.id] : Me.SARCINI[m.id];
  const nivel = Math.min(Me.NR_NIVELE, 1 + bune); // întrebările cresc cu turele bune (ca nivelurile din „De-a meseriile”)
  return Me.cuNivel(nivel, () => {
    const out = [];
    const vazute = new Set();
    let tipuri = [];
    for (let k = 0; out.length < n && k < n * 12; k++) {
      if (!tipuri.length) tipuri = amesteca(tipuri0, r);
      const x = tipuri.pop()(r, g);
      const cheie = `${x.scena}|${x.text}`;
      if (vazute.has(cheie) && k < n * 10) continue;
      vazute.add(cheie);
      out.push(x);
    }
    return out;
  });
}

function progres(studentId) {
  return new Map(all('SELECT meserie, stele, ture, bune FROM oras_meserii WHERE student_id = ?', studentId).map((x) => [x.meserie, x]));
}
const opriri = (studentId) => one('SELECT opriri FROM oras_stare WHERE student_id = ?', studentId)?.opriri || 0;

/** Ecranul orașului: harta, meseriile cu stelele lor, bănuții de azi, semafoarele. */
function pentruCopil(s) {
  const p = progres(s.id);
  const azi = one('SELECT n FROM oras_zi WHERE student_id = ? AND zi = ?', s.id, ziRo())?.n || 0;
  const meserii = MESERII_ORAS.map((m) => ({ id: m.id, icon: m.icon, nume: m.nume, cladire: m.cladire, noua: m.noua, stele: p.get(m.id)?.stele || 0, ture: p.get(m.id)?.ture || 0 }));
  const g = Math.max(0, Math.min(4, F().gradeOf(s) ?? 1));
  return {
    cladiri: CLADIRI.map(({ id, icon, nume, meserie: me, col, rand, culoare, etaje }) => ({ id, icon, nume, meserie: me, col, rand, culoare, etaje })),
    meserii,
    stele: meserii.reduce((n, m) => n + m.stele, 0),
    stele_max: meserii.length * 3,
    sarcini_pe_tura: pePrag(g),
    banuti: { pe_tura: BANUTI.pe_tura, ramase_azi: Math.max(0, BANUTI.ture_pe_zi - azi) },
    semafor: { opriri: Math.min(PERMIS, opriri(s.id)), permis: PERMIS },
    eu: { first_name: s.first_name, gender: s.gender, level: require('./domain').withProgress(s).level, tinuta: require('./garderoba').tinutaDe(s) },
  };
}

/** Începe o tură la clădirea meseriei: sarcinile, fiecare cu clădirea la care trebuie dus copilul. */
function start(s, meserieId) {
  const m = meserie(String(meserieId || ''));
  if (!m) throw new HttpError(404, 'Meseria nu e în oraș.');
  curata();
  const g = Math.max(0, Math.min(4, F().gradeOf(s) ?? 1));
  const r = require('./concurs').rng(crypto.randomInt(1, 2 ** 31));
  const bune = progres(s.id).get(m.id)?.bune || 0;
  const qs = intrebari(m, g, bune, r);
  const folosite = new Set([m.cladire]);
  let unde = m.cladire;
  const sarcini = qs.map((q) => {
    unde = urmatoarea(r, unde, folosite).id;
    folosite.add(unde);
    return { ...q, la: unde };
  });
  const id = crypto.randomBytes(9).toString('base64url');
  ture.set(id, { student: s.id, meserie: m.id, sarcini, raspunsuri: [], creat: Date.now() });
  return {
    tura: id,
    meserie: { id: m.id, icon: m.icon, nume: m.nume, cladire: m.cladire, uniforma: m.uniforma },
    drum: DRUM[m.id] || 'Ai treabă la',
    sarcini: sarcini.map((x) => ({ la: x.la, scena: x.scena, text: x.text, choices: x.choices })),
  };
}

const stele = (corecte, din) => (corecte >= din ? 3 : corecte >= Math.ceil(din * 0.8) ? 2 : corecte >= Math.ceil(din * 0.6) ? 1 : 0);
const insigna = (studentId, cod, text) => {
  if (one('SELECT 1 AS x FROM insigne WHERE student_id = ? AND cod = ?', studentId, cod)) return null;
  run('INSERT INTO insigne (student_id, cod, titlu) VALUES (?, ?, ?)', studentId, cod, text);
  return text;
};

/** Răspunsul la sarcina i. La ultima: stelele, bănuții, insigna (și uniforma) la prima tură perfectă. */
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
  const m = meserie(t.meserie);
  const inainte = one('SELECT stele FROM oras_meserii WHERE student_id = ? AND meserie = ?', s.id, m.id)?.stele || 0;
  run(
    `INSERT INTO oras_meserii (student_id, meserie, stele, ture, bune) VALUES (?, ?, ?, 1, ?)
     ON CONFLICT (student_id, meserie) DO UPDATE SET stele = MAX(stele, excluded.stele), ture = ture + 1, bune = bune + excluded.bune`,
    s.id, m.id, st, st >= 2 ? 1 : 0,
  );
  let bani = 0;
  if (st >= 1) {
    const zi = ziRo();
    const azi = one('SELECT n FROM oras_zi WHERE student_id = ? AND zi = ?', s.id, zi)?.n || 0;
    if (azi < BANUTI.ture_pe_zi) {
      bani = BANUTI.pe_tura;
      run('INSERT INTO oras_zi (student_id, zi, n) VALUES (?, ?, 1) ON CONFLICT (student_id, zi) DO UPDATE SET n = n + 1', s.id, zi);
      run('UPDATE students SET coins = coins + ? WHERE id = ?', bani, s.id);
    }
  }
  let ins = null;
  let uniforma = null;
  if (st === 3 && inainte < 3) {
    ins = insigna(s.id, `oras-${m.id}`, m.insigna);
    if (m.uniforma && run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect) VALUES (?, ?)', s.id, m.uniforma).changes) uniforma = m.uniforma;
  }
  const stTot = all('SELECT stele FROM oras_meserii WHERE student_id = ?', s.id).reduce((n, y) => n + y.stele, 0);
  return {
    corect, raspuns: x.corect, gata: true,
    rezultat: { corecte, din, stele: st, record: st > inainte, bani, insigna: ins, uniforma, stele_oras: stTot, coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins },
  };
}

/** Opririle corecte la semaforul roșu (numărate de telefon, cel mult câteva o dată). */
function semafor(s, n) {
  const k = Math.max(0, Math.min(OPRIRI_PE_CERERE, Math.floor(Number(n) || 0)));
  if (k) run('INSERT INTO oras_stare (student_id, opriri) VALUES (?, ?) ON CONFLICT (student_id) DO UPDATE SET opriri = opriri + excluded.opriri', s.id, k);
  const o = opriri(s.id);
  return { opriri: Math.min(PERMIS, o), permis: PERMIS, are_permis: o >= PERMIS };
}

module.exports = { CLADIRI, MESERII_ORAS, NOI, SARCINI_NOI, BANUTI, PERMIS, pentruCopil, start, raspunde, semafor, stele, __corect: (tura, i) => ture.get(tura)?.sarcini[i]?.corect };
