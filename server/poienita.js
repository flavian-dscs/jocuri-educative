'use strict';
// 🌼 Poienița lui Kooli și 📒 Albumul cu descoperiri (Acasă 3–6 ani), plus jurnalul activităților terminate,
// din care se face și 🧲 Fișa de frigider a părintelui (rezumatul săptămânii).
// Regulile (docs/analiza-piata/jocuri-3-6.md, #1, #2, #12):
// - ce apare e o surpriză după o activitate terminată: la prima și la a treia activitate din zi (cel mult 2 pe zi);
//   nu se anunță dinainte, nu se cumpără, nu se pierde; o zi lipsă nu schimbă nimic (fără serii de zile);
// - aplicația alege ce vine (în ordinea din server/date/poienita.js, cu lucrurile anotimpului doar în anotimpul lor);
//   unele lucruri le pune copilul unde vrea; nimic nu se șterge din poieniță sau din album;
// - doar familia copilului vede și schimbă poienița (rutele din server/routes/familie.js verifică părintele).
const { db, one, all, run } = require('./db');
const F = require('./familie');
const D = require('./date/poienita');

db.exec(`
CREATE TABLE IF NOT EXISTS mici_jurnal (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  zi         TEXT NOT NULL,           -- ziua (ora României)
  fel        TEXT NOT NULL,           -- poveste, joc, animale, pictura, joaca
  ce         TEXT NOT NULL DEFAULT '',
  titlu      TEXT NOT NULL DEFAULT '',
  at         TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_mici_jurnal ON mici_jurnal (student_id, zi);
CREATE TABLE IF NOT EXISTS mici_poienita (
  student_id INTEGER NOT NULL,
  element    TEXT NOT NULL,
  x          REAL NOT NULL,
  y          REAL NOT NULL,
  zi         TEXT NOT NULL,           -- ziua în care a apărut
  fel        TEXT NOT NULL DEFAULT '', -- activitatea după care a apărut (pentru „A apărut când…”)
  titlu      TEXT NOT NULL DEFAULT '',
  vazut      INTEGER NOT NULL DEFAULT 0, -- 0: copilul nu a văzut încă sosirea lui
  at         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, element)
);
`);

const FELURI = ['poveste', 'joc', 'animale', 'pictura', 'joaca'];
const PRAGURI = [1, 3]; // a câta activitate terminată din zi aduce ceva nou
const MAX_PE_ZI = 100; // jurnalul nu primește mai mult de atât pe zi (protecție, nu limită de joacă)
const PE_ID = new Map(D.ELEMENTE.map((e) => [e.id, e]));
const JOCURI = { gandesc: 'un joc de gândit (🧩 Gândesc)', numaram: 'un joc cu numere (🔢 Numărăm)', animal: 'jocul „Ce animal este?”' };
const LUNI_RO = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];

const curat = (t, max) => String(t ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
const anotimpAzi = (zi = F.ziRo()) => D.anotimp(Number(zi.slice(5, 7)));
const dataRo = (zi) => `${Number(zi.slice(8, 10))} ${LUNI_RO[Number(zi.slice(5, 7)) - 1]}`;

/** „A apărut când…”: cum a primit copilul lucrul (citit de părinte, cu copilul). */
function cum(fel, titlu, ce) {
  if (fel === 'poveste') return titlu ? `A apărut când ai ascultat povestea „${titlu}”.` : 'A apărut când ai ascultat o poveste.';
  if (fel === 'pictura') return titlu ? `A apărut când ai pictat „${titlu}”.` : 'A apărut când ai pictat.';
  if (fel === 'joaca') return titlu ? `A apărut când ai terminat jocul „${titlu}”.` : 'A apărut când ai terminat un joc din 🎪 Joacă.';
  if (fel === 'joc') return `A apărut când ai terminat ${JOCURI[ce] || 'un joc'}.`;
  if (fel === 'animale') return 'A apărut când ai ascultat animalele din Muzeu.';
  return 'A apărut în poieniță.';
}

const detinute = (studentId) => all('SELECT * FROM mici_poienita WHERE student_id = ? ORDER BY at, rowid', studentId);

/** Ce vine acum: primul lucru din listă care nu e încă în poieniță, are ce-i trebuie înainte și se potrivește anotimpului. */
function urmatorul(are, an = anotimpAzi()) {
  return D.ELEMENTE.find((e) => !are.has(e.id) && (!e.dupa || are.has(e.dupa)) && (!e.anotimp || e.anotimp.includes(an))) || null;
}

/**
 * O activitate terminată (o poveste ascultată până la capăt, un joc terminat, o pictură salvată).
 * Întoarce lucrul nou din poieniță, dacă acum e momentul (prima și a treia activitate din zi), altfel null.
 */
function inregistreaza(studentId, { fel, ce = '', titlu = '' } = {}) {
  if (!FELURI.includes(fel)) throw Object.assign(new Error('Activitate necunoscută.'), { status: 400 });
  const zi = F.ziRo();
  const azi = one('SELECT COUNT(*) AS n FROM mici_jurnal WHERE student_id = ? AND zi = ?', studentId, zi).n;
  if (azi >= MAX_PE_ZI) return { nou: null };
  const t = curat(titlu, 60);
  run('INSERT INTO mici_jurnal (student_id, zi, fel, ce, titlu) VALUES (?, ?, ?, ?, ?)', studentId, zi, fel, curat(ce, 40), t);
  if (!PRAGURI.includes(azi + 1)) return { nou: null };
  const deAzi = one('SELECT COUNT(*) AS n FROM mici_poienita WHERE student_id = ? AND zi = ?', studentId, zi).n;
  if (deAzi >= PRAGURI.length) return { nou: null };
  const e = urmatorul(new Set(detinute(studentId).map((r) => r.element)));
  if (!e) return { nou: null }; // poienița e plină: rămâne cum e
  run('INSERT OR IGNORE INTO mici_poienita (student_id, element, x, y, zi, fel, titlu) VALUES (?, ?, ?, ?, ?, ?, ?)', studentId, e.id, e.x, e.y, zi, fel, fel === 'joc' ? curat(ce, 40) : t);
  return { nou: element(one('SELECT * FROM mici_poienita WHERE student_id = ? AND element = ?', studentId, e.id)) };
}

function element(r, crescute = new Set()) {
  const e = PE_ID.get(r.element);
  if (!e) return null;
  return {
    id: e.id, grup: e.grup, emoji: e.emoji, peste: e.peste || null, desen: e.desen || null, img: e.img || null,
    nume: e.nume || null, sunet: e.sunet || null, eticheta: e.eticheta, zona: e.zona, marime: e.marime || 1, anim: e.anim || 'sare',
    alege: !!e.alege, fix: !!e.fix, x: e.fix ? e.x : r.x, y: e.fix ? e.y : r.y, // ce e fix stă mereu la locul din listă
    zi: r.zi, data: dataRo(r.zi), cum: cum(r.fel, r.titlu, r.titlu),
    vazut: !!r.vazut, crescut: crescute.has(e.id), // crescut: a crescut mai departe (în poieniță se vede etapa nouă)
  };
}

/** Poienița copilului: tot ce a apărut (nimic nu se șterge), anotimpul de acum și paginile albumului. */
function poienita(studentId) {
  const r = detinute(studentId);
  const are = new Set(r.map((x) => x.element));
  const crescute = new Set(D.ELEMENTE.filter((e) => e.creste && are.has(e.id)).map((e) => e.creste));
  const elemente = r.map((x) => element(x, crescute)).filter(Boolean);
  return {
    anotimp: anotimpAzi(),
    elemente,
    grupuri: D.GRUPURI.filter((g) => elemente.some((e) => e.grup === g.id)), // doar paginile cu ceva (fără „12 din 20”)
    spune: D.SPUNE,
    plina: !urmatorul(are), // acum nu mai e nimic nou de adus (poate în alt anotimp)
  };
}

const noi = (studentId) => one('SELECT COUNT(*) AS n FROM mici_poienita WHERE student_id = ? AND vazut = 0', studentId).n;

const ZONE = { cer: [4, 36], jos: [44, 96], apa: [44, 96] };
/** Copilul mută un lucru cu degetul (sau îi alege locul când apare). Ce e fix (iazul, casa, ce stă în copac) nu se mută. */
function muta(studentId, id, x, y) {
  const r = one('SELECT * FROM mici_poienita WHERE student_id = ? AND element = ?', studentId, String(id));
  const e = PE_ID.get(String(id));
  if (!r || !e) throw Object.assign(new Error('Nu am găsit lucrul în poieniță.'), { status: 404 });
  if (e.fix) throw Object.assign(new Error('Acesta stă la locul lui.'), { status: 400 });
  const nx = Number(x);
  const ny = Number(y);
  if (!Number.isFinite(nx) || !Number.isFinite(ny)) throw Object.assign(new Error('Locul nu este bun.'), { status: 400 });
  const [y0, y1] = ZONE[e.zona] || ZONE.jos;
  const px = Math.round(Math.min(96, Math.max(4, nx)) * 10) / 10;
  const py = Math.round(Math.min(y1, Math.max(y0, ny)) * 10) / 10;
  run('UPDATE mici_poienita SET x = ?, y = ? WHERE student_id = ? AND element = ?', px, py, studentId, e.id);
  return { id: e.id, x: px, y: py };
}

/** Copilul a văzut sosirea: data viitoare lucrul e deja acolo, fără animație. */
function vazut(studentId, ids) {
  const lista = (Array.isArray(ids) ? ids : []).slice(0, 100).map(String);
  for (const id of lista) run('UPDATE mici_poienita SET vazut = 1 WHERE student_id = ? AND element = ?', studentId, id);
  return { noi: noi(studentId) };
}

// ---------- 🧲 rezumatul săptămânii (pentru Fișa de frigider)
const ziPlus = (zi, n) => {
  const d = new Date(`${zi}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const luniDin = (zi) => ziPlus(zi, -((new Date(`${zi}T12:00:00Z`).getUTCDay() + 6) % 7));
const TITLU_JOC = { gandesc: '🧩 Gândesc', numaram: '🔢 Numărăm', animal: '🎧 Ce animal este?' };

/** Ce a făcut copilul în săptămâna care începe lunea `luni` (implicit: săptămâna de acum). Fără note, fără comparații. */
function saptamana(studentId, luni) {
  const de = /^\d{4}-\d{2}-\d{2}$/.test(String(luni || '')) ? luniDin(String(luni)) : luniDin(F.ziRo());
  const pana = ziPlus(de, 6);
  const j = all('SELECT zi, fel, ce, titlu FROM mici_jurnal WHERE student_id = ? AND zi BETWEEN ? AND ? ORDER BY id', studentId, de, pana);
  const numara = (lista) => {
    const m = new Map();
    for (const t of lista) m.set(t, (m.get(t) || 0) + 1);
    return [...m].map(([titlu, n]) => ({ titlu, n }));
  };
  const poie = all('SELECT * FROM mici_poienita WHERE student_id = ? AND zi BETWEEN ? AND ? ORDER BY at, rowid', studentId, de, pana).map((r) => element(r)).filter(Boolean);
  return {
    luni: de,
    duminica: pana,
    zile: [...new Set(j.map((x) => x.zi))],
    total: j.length,
    povesti: numara(j.filter((x) => x.fel === 'poveste').map((x) => x.titlu || 'o poveste')),
    jocuri: numara(j.filter((x) => x.fel === 'joc' || x.fel === 'joaca').map((x) => (x.fel === 'joc' ? TITLU_JOC[x.ce] || '🧩 Un joc' : x.titlu || '🎪 Joacă'))),
    picturi: numara(j.filter((x) => x.fel === 'pictura').map((x) => x.titlu || 'un desen')),
    animale: j.filter((x) => x.fel === 'animale').length,
    poienita: poie.map((e) => ({ id: e.id, emoji: e.emoji, eticheta: e.eticheta })),
  };
}

module.exports = { FELURI, PRAGURI, inregistreaza, poienita, noi, muta, vazut, saptamana, urmatorul, luniDin, cum };
