'use strict';
// 🏙️ Orașul sKOOLplay (până în v129: „Orașul Isteț”): copilul conduce o mașinuță printr-un oraș 3D, cu Kooli în dreapta.
// Etapa 1, centrul: 20 de clădiri (4 coloane × 5 rânduri): Casa mea (de aici pornește), Gara și 18 clădiri cu câte
// o meserie: 13 din „De-a meseriile” și 5 meserii noi (bibliotecar, casier, farmacist, brutar, ghid de muzeu; bibliotecarul
// și marinarul sunt acum și în „De-a meseriile”, dar în oraș își păstrează întrebările, doar uniforma vine de acolo).
// Etapa 2, cartierele, cu trenul de la Gară (4 × 2 locuri fiecare: gara cartierului, 6 meserii și un loc de vizitat):
//  🌳 Parcul și Lacul, ⚓ Portul și Aeroportul, 🌾 Satul de lângă oraș: 7 meserii din „De-a meseriile” și 11 noi.
//  Cartierele se deschid cu stelele de oraș. În garajul de acasă: vehicule noi și culori, cu bănuți.
//  🏡 Strada personajelor (deschisă din prima): casele lui Kooli și ale celor 20 de mascote (server/oras-case.js).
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
CREATE TABLE IF NOT EXISTS oras_garaj (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  obiect     TEXT NOT NULL,                   -- 'vehicul:bicicleta' | 'culoare:albastru'
  la         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, obiect)
);
`);
// vehiculul și culoarea alese (coloane adăugate în etapa 2, pe tabelul din etapa 1)
{
  const col = all('PRAGMA table_info(oras_stare)').map((c) => c.name);
  if (!col.includes('vehicul')) db.exec("ALTER TABLE oras_stare ADD COLUMN vehicul TEXT NOT NULL DEFAULT 'masina'");
  if (!col.includes('culoare')) db.exec("ALTER TABLE oras_stare ADD COLUMN culoare TEXT NOT NULL DEFAULT 'rosu'");
  if (!col.includes('impreuna')) db.exec('ALTER TABLE oras_stare ADD COLUMN impreuna INTEGER NOT NULL DEFAULT 0'); // orașe cu prietenii
}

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
  // etapa 2: cartierele
  { id: 'gradinar', icon: '🌷', nume: 'Grădinar', insigna: '🌷 Grădinar harnic' },
  { id: 'zoo', icon: '🦒', nume: 'Îngrijitor la zoo', insigna: '🦒 Prietenul animalelor' },
  { id: 'salvamar', icon: '🛟', nume: 'Salvamar', insigna: '🛟 Salvamar atent' },
  { id: 'marinar', icon: '⚓', nume: 'Marinar', insigna: '⚓ Marinar curajos' },
  { id: 'meteorolog', icon: '🌦️', nume: 'Meteorolog', insigna: '🌦️ Meteorolog isteț' },
  { id: 'reciclare', icon: '♻️', nume: 'Lucrător la reciclare', insigna: '♻️ Prietenul planetei' },
  { id: 'morar', icon: '🌾', nume: 'Morar', insigna: '🌾 Morar harnic' },
  { id: 'cioban', icon: '🐑', nume: 'Cioban', insigna: '🐑 Cioban grijuliu' },
  { id: 'olar', icon: '🏺', nume: 'Olar', insigna: '🏺 Olar priceput' },
  { id: 'apicultor', icon: '🐝', nume: 'Apicultor', insigna: '🐝 Apicultor harnic' },
  { id: 'fierar', icon: '🔨', nume: 'Fierar', insigna: '🔨 Fierar puternic' },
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
// Cartierele: [id, icon, nume, coloane, rânduri, stele de oraș ca să se deschidă, locuri]
// Un loc: [id, icon, nume, meserie | null, coloana, rândul, culoare, etaje, fel?, personaj?]
// (fel: 'apa' = lot cu apă, 'loc' = de vizitat, 'casa' = casa unui personaj)
const Case = require('./oras-case');
const CARTIERE = [
  ['centru', '🏙️', 'Centrul orașului', 4, 5, 0, HARTA],
  ['personaje', '🏡', 'Strada personajelor', 4, 6, 0, Case.LOCURI],
  ['parc', '🌳', 'Parcul și Lacul', 4, 2, 6, [
    ['gara-parc', '🚉', 'Gara Parcului', null, 0, 0, '#94a3b8', 1],
    ['sera', '🌷', 'Sera cu flori', 'gradinar', 1, 0, '#bbf7d0', 1],
    ['zoo', '🦒', 'Grădina zoologică', 'zoo', 2, 0, '#fde68a', 1],
    ['plaja', '🛟', 'Plaja lacului', 'salvamar', 3, 0, '#fef3c7', 1, 'apa'],
    ['stadion', '⚽', 'Stadionul', 'fotbalist', 0, 1, '#86efac', 2],
    ['scena', '🎵', 'Scena din parc', 'muzician', 1, 1, '#c4b5fd', 1],
    ['atelier-pictor', '🎨', 'Atelierul pictorului', 'pictor', 2, 1, '#fbcfe8', 1],
    ['loc-joaca', '🛝', 'Locul de joacă', null, 3, 1, '#fdba74', 1, 'loc'],
  ]],
  ['port', '⚓', 'Portul și Aeroportul', 4, 2, 15, [
    ['gara-port', '🚉', 'Gara Portului', null, 0, 0, '#94a3b8', 1],
    ['aeroport', '✈️', 'Aeroportul', 'pilot', 1, 0, '#e0f2fe', 2],
    ['meteo', '🌦️', 'Stația meteo', 'meteorolog', 2, 0, '#e2e8f0', 3],
    ['portul', '⚓', 'Portul', 'marinar', 3, 0, '#bae6fd', 1, 'apa'],
    ['baza-spatiala', '🚀', 'Baza spațială', 'astronaut', 0, 1, '#ddd6fe', 3],
    ['birou-it', '💻', 'Biroul de programatori', 'programator', 1, 1, '#a5f3fc', 4],
    ['reciclare', '♻️', 'Centrul de reciclare', 'reciclare', 2, 1, '#bef264', 1],
    ['farul', '🗼', 'Farul', null, 3, 1, '#fecaca', 4, 'loc'],
  ]],
  ['sat', '🌾', 'Satul de lângă oraș', 4, 2, 25, [
    ['gara-sat', '🚉', 'Gara Satului', null, 0, 0, '#94a3b8', 1],
    ['ferma', '🚜', 'Ferma', 'fermier', 1, 0, '#fca5a5', 1],
    ['moara', '🌾', 'Moara', 'morar', 2, 0, '#fde68a', 2],
    ['stana', '🐑', 'Stâna', 'cioban', 3, 0, '#e7e5e4', 1],
    ['olarie', '🏺', 'Atelierul olarului', 'olar', 0, 1, '#fdba74', 1],
    ['stupina', '🐝', 'Stupina', 'apicultor', 1, 1, '#fef08a', 1],
    ['fierarie', '🔨', 'Fierăria', 'fierar', 2, 1, '#cbd5e1', 1],
    ['fantana', '🪣', 'Fântâna satului', null, 3, 1, '#a7f3d0', 1, 'loc'],
  ]],
].map(([id, icon, nume, cols, rows, prag, locuri]) => ({ id, icon, nume, cols, rows, prag, locuri }));
const CLADIRI = CARTIERE.flatMap((k) => k.locuri.map(([id, icon, nume, meserie, col, rand, culoare, etaje, fel, personaj]) => ({ id, icon, nume, meserie, col, rand, culoare, etaje, fel: fel || null, personaj: personaj || null, cartier: k.id })));
const CLADIRE = new Map(CLADIRI.map((c) => [c.id, c]));
const CARTIER = new Map(CARTIERE.map((k) => [k.id, k]));
const GARI = new Set(CLADIRI.filter((c) => c.id.startsWith('gara')).map((c) => c.id));
const NOUA = new Map(NOI.map((m) => [m.id, m]));
// bibliotecarul și marinarul au venit întâi în oraș, apoi și în „De-a meseriile”: în oraș rămân cu întrebările lor,
// dar prima tură perfectă dă și aici uniforma meseriei
const VECHI = new Map(Me.MESERII.filter((m) => !NOUA.has(m.id)).map((m) => [m.id, m]));
const UNIFORMA = new Map(Me.MESERII.map((m) => [m.id, m.uniforma]));
/** Meseria (veche sau nouă) cu clădirea ei. */
function meserie(id) {
  const c = CLADIRI.find((x) => x.meserie === id);
  if (!c) return null;
  const v = VECHI.get(id);
  const m = v ? { id, icon: v.icon, nume: v.nume, insigna: v.insigna, uniforma: v.uniforma } : { ...NOUA.get(id), uniforma: UNIFORMA.get(id) || null };
  return { ...m, cladire: c.id, cartier: c.cartier, noua: !v };
}
const MESERII_ORAS = CLADIRI.filter((c) => c.meserie).map((c) => meserie(c.meserie));

const { SARCINI_NOI, amesteca, alege } = require('./oras-intrebari');

// 🚗 Garajul: vehiculele și culorile se cumpără o singură dată, cu bănuți (nimic cu bani reali).
const VEHICULE = [
  { id: 'masina', icon: '🚗', nume: 'Mașina', pret: 0 },
  { id: 'bicicleta', icon: '🚲', nume: 'Bicicleta', pret: 20 },
  { id: 'autobuz', icon: '🚌', nume: 'Autobuzul', pret: 40 },
  { id: 'pompieri', icon: '🚒', nume: 'Mașina de pompieri', pret: 50 },
  // pentru Drumul mare (rampele, cursa): mașina de curse e cea mai rapidă, tractorul cel mai încet
  { id: 'tractor', icon: '🚜', nume: 'Tractorul', pret: 30 },
  { id: 'curse', icon: '🏎️', nume: 'Mașina de curse', pret: 60 },
];
const CULORI = [
  { id: 'rosu', nume: 'Roșu', hex: '#ef4444', pret: 0 },
  { id: 'albastru', nume: 'Albastru', hex: '#3b82f6', pret: 10 },
  { id: 'verde', nume: 'Verde', hex: '#22c55e', pret: 10 },
  { id: 'galben', nume: 'Galben', hex: '#facc15', pret: 10 },
  { id: 'mov', nume: 'Mov', hex: '#a855f7', pret: 10 },
  { id: 'portocaliu', nume: 'Portocaliu', hex: '#f97316', pret: 10 },
  { id: 'roz', nume: 'Roz', hex: '#ec4899', pret: 10 },
  { id: 'alb', nume: 'Alb', hex: '#f8fafc', pret: 10 },
];

// cum anunță Kooli drumul spre locul sarcinii, pe meserie (altfel: „Ai treabă la…”)
const DRUM = {
  postas: 'Duci scrisoarea la', sofer: 'Următoarea stație e la', doctor: 'Te cheamă un pacient de la', pompier: 'Urgență! Mergi repede la',
  politist: 'Ești chemat la', vanzator: 'Duci comanda la', profesor: 'Elevii te așteaptă la', bucatar: 'Duci mâncarea la',
  veterinar: 'Un animăluț are nevoie de tine la', constructor: 'Se repară ceva la', frizer: 'Un client te cheamă la',
  cofetar: 'Duci tortul la', mecanic: 'O mașină s-a stricat lângă', bibliotecar: 'Duci cărțile la', casier: 'Duci banii la',
  farmacist: 'Duci medicamentele la', brutar: 'Duci pâinea caldă la', ghid: 'Grupul de vizitatori te așteaptă la',
  gradinar: 'Plantezi flori lângă', zoo: 'Duci hrana animalelor la', salvamar: 'Faci o rundă de pază pe la', marinar: 'Duci marfa la',
  meteorolog: 'Citești vremea lângă', reciclare: 'Strângi sticlele și hârtiile de la', morar: 'Duci făina la', cioban: 'Mâni oile spre',
  olar: 'Duci oalele la', apicultor: 'Duci borcanele cu miere la', fierar: 'Duci potcoavele la', fotbalist: 'Antrenamentul e lângă',
  muzician: 'Cânți un cântec la', pictor: 'Pictezi un tablou lângă', pilot: 'Zbori deasupra', astronaut: 'Te antrenezi lângă',
  programator: 'Repari un calculator la', fermier: 'Duci legumele la',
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
  const aici = CLADIRI.filter((c) => c.cartier === a.cartier && c.id !== deLa && !GARI.has(c.id));
  const aproape = aici.filter((c) => !folosite.has(c.id) && Math.abs(c.col - a.col) + Math.abs(c.rand - a.rand) <= 2);
  const libere = aici.filter((c) => !folosite.has(c.id));
  return alege(aproape.length ? aproape : libere.length ? libere : aici, r);
}

function intrebari(m, g, bune, r) {
  const n = pePrag(g);
  const tipuri0 = m.noua ? SARCINI_NOI[m.id] : Me.SARCINI[m.id];
  const nivel = Math.min(10, 1 + bune); // întrebările cresc cu turele bune (ca primele 10 niveluri din „De-a meseriile”)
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

/** O întrebare din meseria dată, pe clasa copilului (la sfârșitul unei misiuni de pe Drumul mare, oras-misiuni.js). */
function intrebareMeserie(s, meserieId) {
  const m = meserie(String(meserieId || '')) || MESERII_ORAS[0];
  const g = Math.max(0, Math.min(4, F().gradeOf(s) ?? 1));
  const r = require('./concurs').rng(crypto.randomInt(1, 2 ** 31));
  return intrebari(m, g, progres(s.id).get(m.id)?.bune || 0, r)[0];
}

function progres(studentId) {
  return new Map(all('SELECT meserie, stele, ture, bune FROM oras_meserii WHERE student_id = ?', studentId).map((x) => [x.meserie, x]));
}
const opriri = (studentId) => one('SELECT opriri FROM oras_stare WHERE student_id = ?', studentId)?.opriri || 0;

// pe perioada testării (ca la cufăr), toate cartierele sunt deschise din prima
const testare = () => require('./cufar').PENTRU_TESTARE;
const steleOras = (p) => [...p.values()].reduce((n, x) => n + x.stele, 0);
const cartierDeschis = (k, stele) => k.prag <= stele || testare();
function stareGaraj(studentId) {
  const st = one('SELECT vehicul, culoare FROM oras_stare WHERE student_id = ?', studentId);
  const are = new Set(all('SELECT obiect FROM oras_garaj WHERE student_id = ?', studentId).map((x) => x.obiect));
  const culoare = CULORI.find((c) => c.id === st?.culoare) || CULORI[0];
  return {
    vehicul: VEHICULE.some((v) => v.id === st?.vehicul) ? st.vehicul : 'masina',
    culoare: culoare.id,
    hex: culoare.hex,
    vehicule: VEHICULE.map((v) => ({ ...v, are: !v.pret || are.has(`vehicul:${v.id}`) })),
    culori: CULORI.map((c) => ({ ...c, are: !c.pret || are.has(`culoare:${c.id}`) })),
  };
}

/** Cartierul e deschis pentru copil (după stelele de oraș sau în perioada testării)? */
const deschisPentru = (studentId, k) => cartierDeschis(k, steleOras(progres(studentId)));

/** Ecranul orașului (un cartier): harta lui, meseriile cu stelele lor, cartierele, garajul, bănuții de azi, semafoarele. */
function pentruCopil(s, cartierId = 'centru') {
  const k = CARTIER.get(String(cartierId || 'centru'));
  if (!k) throw new HttpError(404, 'Cartierul nu există.');
  const p = progres(s.id);
  const total = steleOras(p);
  if (!cartierDeschis(k, total)) throw new HttpError(403, `${k.icon} ${k.nume} se deschide la ${k.prag} stele de oraș.`);
  const azi = one('SELECT n FROM oras_zi WHERE student_id = ? AND zi = ?', s.id, ziRo())?.n || 0;
  const meserii = MESERII_ORAS.map((m) => ({ id: m.id, icon: m.icon, nume: m.nume, cladire: m.cladire, cartier: m.cartier, noua: m.noua, stele: p.get(m.id)?.stele || 0, ture: p.get(m.id)?.ture || 0 }));
  const g = Math.max(0, Math.min(4, F().gradeOf(s) ?? 1));
  return {
    cartier: { id: k.id, icon: k.icon, nume: k.nume, cols: k.cols, rows: k.rows },
    cladiri: CLADIRI.filter((c) => c.cartier === k.id).map(({ id, icon, nume, meserie: me, col, rand, culoare, etaje, fel, personaj }) => {
      const p = personaj && Case.PERSONAJE.find((x) => x.id === personaj);
      return { id, icon, nume, meserie: me, col, rand, culoare, etaje, fel, ...(p ? { personaj, acoperis: p.acoperis } : {}) };
    }),
    cartiere: CARTIERE.map((x) => {
      const ms = meserii.filter((m) => m.cartier === x.id);
      const case_ = CLADIRI.filter((c) => c.cartier === x.id && c.fel === 'casa').length;
      return { id: x.id, icon: x.icon, nume: x.nume, prag: x.prag, deschis: cartierDeschis(x, total), testare: x.prag > total && testare(), stele: ms.reduce((n, m) => n + m.stele, 0), stele_max: ms.length * 3, meserii: ms.length, incercate: ms.filter((m) => m.stele > 0).length, ...(case_ ? { case: case_ } : {}) };
    }),
    meserii,
    stele: total,
    stele_max: meserii.length * 3,
    sarcini_pe_tura: pePrag(g),
    banuti: { pe_tura: BANUTI.pe_tura, ramase_azi: Math.max(0, BANUTI.ture_pe_zi - azi) },
    semafor: { opriri: Math.min(PERMIS, opriri(s.id)), permis: PERMIS },
    case: Case.stare(s.id),
    garaj: stareGaraj(s.id),
    coins: one('SELECT coins FROM students WHERE id = ?', s.id)?.coins ?? 0,
    reactii: REACTII,
    eu: { first_name: s.first_name, gender: s.gender, level: require('./domain').withProgress(s).level, tinuta: require('./garderoba').tinutaDe(s) },
  };
}

/** Garajul: cumpără (o singură dată) sau alege un vehicul ori o culoare. */
function garaj(s, { vehicul, culoare } = {}) {
  const [fel, id, lista] = vehicul ? ['vehicul', String(vehicul), VEHICULE] : culoare ? ['culoare', String(culoare), CULORI] : [];
  const x = lista?.find((y) => y.id === id);
  if (!x) throw new HttpError(404, 'Nu există în garaj.');
  const cheie = `${fel}:${x.id}`;
  let cumparat = false;
  if (x.pret && !one('SELECT 1 AS x FROM oras_garaj WHERE student_id = ? AND obiect = ?', s.id, cheie)) {
    if (!run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', x.pret, s.id, x.pret).changes) throw new HttpError(402, `Îți trebuie ${x.pret} bănuți. Mai fă câteva ture! 💰`);
    run('INSERT INTO oras_garaj (student_id, obiect) VALUES (?, ?)', s.id, cheie);
    cumparat = true;
  }
  run(`INSERT INTO oras_stare (student_id, ${fel}) VALUES (?, ?) ON CONFLICT (student_id) DO UPDATE SET ${fel} = excluded.${fel}`, s.id, x.id);
  return { cumparat, garaj: stareGaraj(s.id), coins: one('SELECT coins FROM students WHERE id = ?', s.id).coins };
}

/** Începe o tură la clădirea meseriei: sarcinile, fiecare cu clădirea la care trebuie dus copilul. */
function start(s, meserieId) {
  const m = meserie(String(meserieId || ''));
  if (!m) throw new HttpError(404, 'Meseria nu e în oraș.');
  const k = CARTIER.get(m.cartier);
  if (!cartierDeschis(k, steleOras(progres(s.id)))) throw new HttpError(403, `${k.icon} ${k.nume} se deschide la ${k.prag} stele de oraș.`);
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
    meserie: { id: m.id, icon: m.icon, nume: m.nume, cladire: m.cladire, cartier: m.cartier, uniforma: m.uniforma },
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

// ---------------------------------------------------------------- 👫 etapa 3: orașul cu un prieten
// Invitația, acceptarea și ieșirea sunt ale jocurilor online (joc-online.js, jocul 'oras'). Mișcările nu se scriu în baza
// de date: fiecare telefon trimite de câteva ori pe secundă unde e (cartier, poziție, vehicul) și primește unde e prietenul.
// Fără chat: doar reacții alese dintr-o listă și anunțuri făcute de joc (o tură terminată, un drum cu trenul).
const REACTII = {
  salut: '👋 Salut!', hai: '🚗 Hai după mine!', vin: '📍 Vin la tine!', bravo: '👏 Bravo!',
  super: '🤩 Super!', haha: '😄 Haha!', inima: '❤️', stea: '⭐',
};
const camere = new Map(); // id joc → { left, right, ev, n, numarat, atins }
const PROASPAT_MS = 6000; // după atât fără vești, mașina prietenului dispare
const VIATA_CAMERA = 2 * 3600 * 1000;
const JO = () => require('./joc-online');
const numar = (v, m) => Math.max(-m, Math.min(m, Number(v) || 0));

function impreuna(s, jid, { poz, reactie, anunt, dupa } = {}) {
  const j = JO().prezent(s, Number(jid));
  if (j.joc !== 'oras') throw new HttpError(400, 'Nu e un joc în oraș.');
  const eu = j.a === s.id ? 'left' : 'right';
  const el = eu === 'left' ? 'right' : 'left';
  const acum = Date.now();
  for (const [k, c] of camere) if (acum - c.atins > VIATA_CAMERA) camere.delete(k);
  let c = camere.get(j.id);
  if (!c) camere.set(j.id, (c = { ev: [], n: 0, numarat: false }));
  c.atins = acum;
  const deschis = ['invitat', 'joc'].includes(j.stare);
  if (deschis && poz && typeof poz === 'object') {
    const v = VEHICULE.find((x) => x.id === poz.vehicul) || VEHICULE[0];
    const cul = CULORI.find((x) => x.id === poz.culoare) || CULORI[0];
    c[eu] = {
      cartier: CARTIER.has(poz.cartier) ? poz.cartier : 'centru',
      x: numar(poz.x, 200), z: numar(poz.z, 200), h: numar(poz.h, 1000), v: numar(poz.v, 20),
      vehicul: v.id, culoare: cul.id, hex: cul.hex, t: acum,
    };
  }
  const adauga = (x) => {
    c.ev.push({ n: ++c.n, cine: eu, ...x });
    if (c.ev.length > 40) c.ev.shift();
  };
  if (deschis && reactie) {
    if (!REACTII[reactie]) throw new HttpError(400, 'Reacție necunoscută.');
    if (acum - (c[`r_${eu}`] || 0) < 1200) throw new HttpError(429, 'Mai încet, o reacție pe rând! 🙂');
    c[`r_${eu}`] = acum;
    adauga({ tip: 'reactie', reactie, text: REACTII[reactie] });
  }
  if (deschis && anunt && typeof anunt === 'object') {
    if (anunt.tip === 'tura') {
      const m = meserie(String(anunt.meserie || ''));
      if (m) adauga({ tip: 'tura', meserie: { id: m.id, icon: m.icon, nume: m.nume }, stele: Math.max(0, Math.min(3, Math.round(Number(anunt.stele) || 0))) });
    } else if (anunt.tip === 'cartier' && CARTIER.has(anunt.cartier)) {
      const k = CARTIER.get(anunt.cartier);
      adauga({ tip: 'cartier', cartier: { id: k.id, icon: k.icon, nume: k.nume } });
    }
  }
  // prima dată când sunt amândoi în oraș: un oraș cu prietenii, pentru abțibilduri
  let noi = [];
  if (!c.numarat && c.left && c.right && j.stare === 'joc') {
    c.numarat = true;
    for (const id of [j.a, j.b]) run('INSERT INTO oras_stare (student_id, impreuna) VALUES (?, 1) ON CONFLICT (student_id) DO UPDATE SET impreuna = impreuna + 1', id);
    noi = require('./album-copil').verificaJocuri(s.id, ['oras']);
  }
  const p = c[el];
  const st = JO().stare(s, j.id);
  return {
    stare: st.stare,
    cu: st.cu,
    el: p && acum - p.t < PROASPAT_MS ? { ...p, t: undefined } : null,
    ev: c.ev.filter((x) => x.n > (Number(dupa) || 0) && x.cine === el),
    n: c.n,
    ...(noi.length ? { abtibilduri_noi: noi } : {}),
  };
}

module.exports = { deschisPentru, intrebareMeserie, REACTII, impreuna, CLADIRI, CARTIERE, Case, MESERII_ORAS, NOI, SARCINI_NOI, BANUTI, PERMIS, VEHICULE, CULORI, pentruCopil, start, raspunde, semafor, garaj, stele, __corect: (tura, i) => ture.get(tura)?.sarcini[i]?.corect };
