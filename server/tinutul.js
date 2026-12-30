'use strict';
// 🏝️ Ținutul Meșterilor (6–11 ani), pe motorul „Scânteia” (public/js/motor/): lumea copilului și premiile.
//  - Lumea generată (public/jocuri-mari/tinutul-mesterilor/harta.mjs) e aceeași pe telefon și aici; se păstrează doar
//    bucățile de 16³ schimbate de copil (RLE, motor_lumi_bucati) și starea mică (inventar, misiuni, locul copilului).
//  - Salvarea e verificată: doar cuburi care se pun din inventar, doar cuburi care se pot lua din lume, nimic din far
//    sau din pârâu; mărimea e limitată.
//  - Premiile (💰 bănuți, cu plafon pe zi, și 🗝️ chei de lume, care sunt progres, nu monedă) se dau DOAR aici, o dată
//    pe misiune, după ce serverul verifică regulile planurilor pe lumea salvată (public/js/motor/constructii.mjs).
//  - Comutatorul platformei `tinutul` (variabila TINUTUL = da/nu) e oprit implicit; familiile din școala demo îl au deschis.
// Tabelele se numesc motor_lumi* pentru că `lumi` există deja (insula din Lumea Cuburilor, server/db.js).
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { one, all, run, db, tx } = require('./db');
const { HttpError } = require('./auth');
const Produse = require('./produse');

const M = require('../public/js/motor/lume.mjs');
const B = require('../public/js/motor/blocuri.mjs');
const K = require('../public/js/motor/constructii.mjs');
const Mi = require('../public/js/motor/misiuni.mjs');
const { Inventar } = require('../public/js/motor/inventar.mjs');
const H = require('../public/jocuri-mari/tinutul-mesterilor/harta.mjs');

const DIR = path.join(__dirname, '..', 'public', 'jocuri-mari', 'tinutul-mesterilor');
const date = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
const JOC = date('joc.json');
const MISIUNI = date('misiuni.json');
const PLANURI = date('planuri.json');
const ID_JOC = JOC.id;
const INSULA = JOC.insula;

const BANI_PE_ZI = 10; // bănuți din Ținut pe zi (ca la Grădină); cheile nu au plafon
const MAX_BUCATI = 32; // bucăți într-o salvare
const MAX_RLE = 64 * 1024; // octeți RLE (base64) într-o salvare (delta)
const MAX_STARE = 8 * 1024; // starea (JSON)
const CUFAR_BANI = 1;

db.exec(`
CREATE TABLE IF NOT EXISTS motor_lumi (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  joc        TEXT NOT NULL,                      -- 'tinutul-mesterilor'
  insula     TEXT NOT NULL,                      -- 'campia'
  nume       TEXT NOT NULL DEFAULT '',           -- din liste (etapa 2), niciodată text liber
  versiune   INTEGER NOT NULL DEFAULT 0,
  vizibil    TEXT NOT NULL DEFAULT 'familie',    -- familie | prieteni | clasa
  creata     TEXT NOT NULL DEFAULT (datetime('now')),
  schimbata  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (student_id, joc, insula)
);
CREATE TABLE IF NOT EXISTS motor_lumi_bucati (
  lume_id  INTEGER NOT NULL REFERENCES motor_lumi(id) ON DELETE CASCADE,
  cx INTEGER NOT NULL, cy INTEGER NOT NULL, cz INTEGER NOT NULL,
  versiune INTEGER NOT NULL,
  rle      BLOB NOT NULL,                        -- perechi [câte, cub], vezi public/js/motor/lume.mjs
  PRIMARY KEY (lume_id, cx, cy, cz)
);
CREATE TABLE IF NOT EXISTS motor_lumi_stare (
  lume_id   INTEGER PRIMARY KEY REFERENCES motor_lumi(id) ON DELETE CASCADE,
  stare     TEXT NOT NULL DEFAULT '{}',          -- inventar, misiunea și pasul, ce a aflat, locul copilului
  chei      INTEGER NOT NULL DEFAULT 0,          -- 🗝️ chei de lume (progres, nu se cheltuie)
  bani_zi   TEXT,
  bani_azi  INTEGER NOT NULL DEFAULT 0,
  cufar_zi  TEXT                                 -- ziua în care a deschis cufărul cu ghicitori
);
CREATE TABLE IF NOT EXISTS motor_recompense (
  lume_id  INTEGER NOT NULL REFERENCES motor_lumi(id) ON DELETE CASCADE,
  misiune  TEXT NOT NULL,
  banuti   INTEGER NOT NULL DEFAULT 0,
  chei     INTEGER NOT NULL DEFAULT 0,
  la       TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (lume_id, misiune)
)`);

const F = () => require('./familie');
let BAZA = null;
const baza = () => (BAZA ||= H.genereaza());
const PUNE = new Set(B.BLOCURI.filter((b) => b && (b.pune || b.cheie === 'intrerupator-inchis')).map((b) => b.id));
const OBIECTE_OK = new Set([...B.BLOCURI.filter((b) => b && (b.pune || b.ia)).map((b) => b.cheie), ...Object.keys(B.OBIECTE)]);

/** E deschis jocul pentru părintele acesta? (comutatorul platformei sau familia din școala demo) */
function deschis(parinte) {
  if (Produse.pornit('tinutul')) return true;
  return !!parinte?.email && require('./demo-scoala').eDemo(parinte.email);
}
function verificaDeschis(parinte) {
  if (!deschis(parinte)) throw new HttpError(404, 'Nu am găsit jocul.');
}

function lumea(s) {
  let l = one('SELECT * FROM motor_lumi WHERE student_id = ? AND joc = ? AND insula = ?', s.id, ID_JOC, INSULA);
  if (!l) {
    run('INSERT INTO motor_lumi (student_id, joc, insula) VALUES (?, ?, ?) ON CONFLICT DO NOTHING', s.id, ID_JOC, INSULA);
    l = one('SELECT * FROM motor_lumi WHERE student_id = ? AND joc = ? AND insula = ?', s.id, ID_JOC, INSULA);
  }
  run('INSERT INTO motor_lumi_stare (lume_id) VALUES (?) ON CONFLICT DO NOTHING', l.id);
  return l;
}
const stareRand = (l) => one('SELECT * FROM motor_lumi_stare WHERE lume_id = ?', l.id);
// misiunile terminate, în ordinea poveștii (cum sunt în misiuni.json)
const gataLista = (l) => {
  const are = new Set(all('SELECT misiune FROM motor_recompense WHERE lume_id = ?', l.id).map((r) => r.misiune));
  return MISIUNI.map((m) => m.id).filter((id) => are.has(id));
};
const baniAzi = (st) => (st.bani_zi === F().ziRo() ? st.bani_azi : 0);
const bani = (id) => one('SELECT coins FROM students WHERE id = ?', id)?.coins || 0;

/** Lumea copilului, din lumea generată și bucățile salvate. */
function lumeCopil(l) {
  const L = baza().copie();
  L.importa(all('SELECT cx, cy, cz, rle FROM motor_lumi_bucati WHERE lume_id = ?', l.id).map((r) => ({ cx: r.cx, cy: r.cy, cz: r.cz, rle: M.laBase64(new Uint8Array(r.rle)) })));
  return L;
}

/** Starea curată: doar câmpuri cunoscute; „gata” vine din premiile date de server, nu de la telefon. */
function curataStare(x, gata) {
  const o = x && typeof x === 'object' ? x : {};
  const mis = Mi.curata(MISIUNI, { ...(o.misiuni || {}), gata });
  mis.gata = gata;
  const inv = new Inventar(Object.fromEntries(Object.entries(o.inventar || {}).filter(([k]) => OBIECTE_OK.has(k))));
  const p = o.poz || {};
  const nr = (v, min, max, d) => (Number.isFinite(Number(v)) ? Math.max(min, Math.min(max, Number(v))) : d);
  const poz = { x: nr(p.x, 0.5, 63.5, JOC.start.x), y: nr(p.y, 1, 31, JOC.start.y), z: nr(p.z, 0.5, 63.5, JOC.start.z), yaw: nr(p.yaw, -10, 10, JOC.start.yaw) };
  return { misiuni: mis, inventar: inv.json(), poz, intro: !!o.intro, salut: !!o.salut };
}

function pentruCopil(s) {
  const l = lumea(s);
  const st = stareRand(l);
  const gata = gataLista(l);
  let stare = {};
  try {
    stare = JSON.parse(st.stare || '{}');
  } catch { /* stare stricată: de la capăt */ }
  return {
    joc: ID_JOC,
    insula: INSULA,
    lume: { id: l.id, versiune: l.versiune },
    bucati: all('SELECT cx, cy, cz, versiune, rle FROM motor_lumi_bucati WHERE lume_id = ? ORDER BY cy, cz, cx', l.id).map((r) => ({ cx: r.cx, cy: r.cy, cz: r.cz, v: r.versiune, rle: M.laBase64(new Uint8Array(r.rle)) })),
    stare: curataStare(stare, gata),
    gata,
    chei: st.chei,
    bani: bani(s.id),
    bani_azi: baniAzi(st),
    pe_zi: BANI_PE_ZI,
    cufar: st.cufar_zi !== F().ziRo(),
    clasa: F().gradeOf(s),
    eu: { first_name: s.first_name, gender: s.gender },
    ramas: F().ramas(s.id),
  };
}

/** O bucată salvată e bună? Fiecare cub diferit de lumea generată trebuie să fi fost luat sau pus de copil. */
function bucataBuna(cx, cy, cz, u) {
  const g = baza();
  for (let y = 0; y < M.C; y++)
    for (let z = 0; z < M.C; z++)
      for (let x = 0; x < M.C; x++) {
        const v = u[M.ic(x, y, z)];
        const X = cx * M.C + x;
        const Y = cy * M.C + y;
        const Z = cz * M.C + z;
        const gv = g.get(X, Y, Z);
        if (v === gv) continue;
        const luat = gv === 0 || H.seIa(gv, gv, Y);
        if (!luat || !(v === 0 || PUNE.has(v))) return false;
      }
  return true;
}

/** 💾 Salvarea (delta): bucățile schimbate de la ultima salvare și starea. */
function salveaza(s, body = {}) {
  const l = lumea(s);
  const lista = Array.isArray(body.bucati) ? body.bucati : [];
  if (lista.length > MAX_BUCATI) throw new HttpError(413, 'Prea multe bucăți de lume într-o salvare.');
  let marime = 0;
  const scrie = [];
  for (const b of lista) {
    const [cx, cy, cz] = [b?.cx, b?.cy, b?.cz].map(Number);
    if (![cx, cy, cz].every(Number.isInteger) || cx < 0 || cy < 0 || cz < 0 || cx >= H.MARIME.x || cy >= H.MARIME.y || cz >= H.MARIME.z) throw new HttpError(400, 'Bucată de lume în afara insulei.');
    if (b.rle == null) {
      scrie.push({ cx, cy, cz, rle: null });
      continue;
    }
    if (typeof b.rle !== 'string') throw new HttpError(400, 'Bucată de lume stricată.');
    marime += b.rle.length;
    if (marime > MAX_RLE) throw new HttpError(413, 'Salvarea e prea mare.');
    let u;
    try {
      u = M.rleDecod(M.dinBase64(b.rle));
    } catch {
      throw new HttpError(400, 'Bucată de lume stricată.');
    }
    if (!bucataBuna(cx, cy, cz, u)) throw new HttpError(400, 'Lumea are cuburi care nu se pot pune acolo.');
    scrie.push({ cx, cy, cz, rle: M.rleCod(u) });
  }
  let stare = null;
  if (body.stare != null) {
    const t = JSON.stringify(body.stare);
    if (t.length > MAX_STARE) throw new HttpError(413, 'Starea jocului e prea mare.');
    stare = JSON.stringify(curataStare(body.stare, gataLista(l)));
  }
  const v = l.versiune + 1;
  tx(() => {
    for (const b of scrie) {
      if (!b.rle) run('DELETE FROM motor_lumi_bucati WHERE lume_id = ? AND cx = ? AND cy = ? AND cz = ?', l.id, b.cx, b.cy, b.cz);
      else run('INSERT INTO motor_lumi_bucati (lume_id, cx, cy, cz, versiune, rle) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (lume_id, cx, cy, cz) DO UPDATE SET versiune = excluded.versiune, rle = excluded.rle', l.id, b.cx, b.cy, b.cz, v, b.rle);
    }
    if (stare) run('UPDATE motor_lumi_stare SET stare = ? WHERE lume_id = ?', stare, l.id);
    run("UPDATE motor_lumi SET versiune = ?, schimbata = datetime('now') WHERE id = ?", v, l.id);
  });
  return { ok: true, versiune: v };
}

/** 🎁 Misiunea terminată: serverul verifică și dă premiul (o singură dată). */
function misiuneGata(s, mid) {
  const m = MISIUNI.find((x) => x.id === mid);
  if (!m) throw new HttpError(404, 'Nu există misiunea aceasta.');
  const l = lumea(s);
  const gata = gataLista(l);
  const raspuns = (extra) => {
    const st = stareRand(l);
    return { misiune: m.id, gata: gataLista(l), chei: st.chei, bani: bani(s.id), bani_azi: baniAzi(st), pe_zi: BANI_PE_ZI, ...extra };
  };
  if (gata.includes(m.id)) return raspuns({ deja: true, banuti: 0, chei_noi: 0 });
  const lipsa = (m.dupa || []).filter((d) => !gata.includes(d));
  if (lipsa.length) throw new HttpError(409, 'Mai întâi termină misiunile de dinainte.');
  let stare = {};
  try {
    stare = JSON.parse(stareRand(l).stare || '{}');
  } catch { /* nimic */ }
  const aflate = new Set(stare?.misiuni?.aflate || []);
  for (const p of m.pasi) if ((p.tip === 'observa' || p.tip === 'masoara') && p.invata && !aflate.has(p.invata)) throw new HttpError(409, 'Mai e un pas de făcut în misiune.');
  const L = lumeCopil(l);
  const B0 = baza();
  for (const p of m.pasi.filter((x) => x.tip === 'construieste')) {
    const plan = PLANURI[p.plan];
    const reguli = [...plan.reguli, ...(plan.la_final || [])];
    const r = K.verifica({ ...plan, reguli }, L, B0);
    const nu = r.filter((x) => !x.ok);
    if (nu.length) throw new HttpError(409, `Construcția nu e gata încă: ${nu.map((x) => x.text).join(', ')}.`);
  }
  const rec = m.recompensa || {};
  const zi = F().ziRo();
  const dat = tx(() => {
    // cheia primară face premiul unic, chiar și la două cereri deodată
    const ins = run('INSERT INTO motor_recompense (lume_id, misiune, banuti, chei) VALUES (?, ?, 0, ?) ON CONFLICT DO NOTHING', l.id, m.id, rec.chei || 0);
    if (!ins.changes) return null;
    const st = stareRand(l);
    const azi = st.bani_zi === zi ? st.bani_azi : 0;
    const n = Math.max(0, Math.min(rec.banuti || 0, BANI_PE_ZI - azi));
    run('UPDATE motor_lumi_stare SET chei = chei + ?, bani_zi = ?, bani_azi = ? WHERE lume_id = ?', rec.chei || 0, zi, azi + n, l.id);
    if (n) run('UPDATE students SET coins = coins + ? WHERE id = ?', n, s.id);
    run('UPDATE motor_recompense SET banuti = ? WHERE lume_id = ? AND misiune = ?', n, l.id, m.id);
    return n;
  });
  if (dat == null) return raspuns({ deja: true, banuti: 0, chei_noi: 0 });
  return raspuns({ banuti: dat, chei_noi: rec.chei || 0, plafon: dat < (rec.banuti || 0) });
}

// ---------------------------------------------------------------- 🗝️ cufărul cu ghicitori (o întrebare pe zi, din bancă)
const ghicitori = new Map(); // token → { student, q, creat }
function cufar(s) {
  const l = lumea(s);
  if (stareRand(l).cufar_zi === F().ziRo()) throw new HttpError(429, 'Cufărul s-a deschis azi. Mâine are o ghicitoare nouă!');
  for (const [k, t] of ghicitori) if (Date.now() - t.creat > 3600e3) ghicitori.delete(k);
  const [q] = require('./duel').intrebari(F().gradeOf(s), 'amestec', crypto.randomInt(1, 2 ** 31), 1);
  if (!q) throw new HttpError(503, 'Nu am găsit o ghicitoare acum. Încearcă puțin mai târziu.');
  const token = crypto.randomBytes(9).toString('base64url');
  ghicitori.set(token, { student: s.id, q, creat: Date.now() });
  return { set: token, intrebare: { prompt: q.prompt, rostit: q.rostit || undefined, visual: q.visual, choices: q.choices, materie: q.materie } };
}
function cufarRaspuns(s, { set, ales } = {}) {
  const t = ghicitori.get(String(set || ''));
  if (!t || t.student !== s.id) throw new HttpError(404, 'Ghicitoarea s-a terminat. Deschide cufărul din nou.');
  ghicitori.delete(String(set));
  const l = lumea(s);
  const zi = F().ziRo();
  const st = stareRand(l);
  if (st.cufar_zi === zi) throw new HttpError(429, 'Cufărul s-a deschis azi. Mâine are o ghicitoare nouă!');
  const corect = Number(ales) === t.q.corect;
  const azi = st.bani_zi === zi ? st.bani_azi : 0;
  const banut = corect && azi < BANI_PE_ZI ? CUFAR_BANI : 0;
  run('UPDATE motor_lumi_stare SET cufar_zi = ?, bani_zi = ?, bani_azi = ? WHERE lume_id = ?', zi, zi, azi + banut, l.id);
  if (banut) run('UPDATE students SET coins = coins + ? WHERE id = ?', banut, s.id);
  return { corect, raspuns: t.q.corect, banut, bani: bani(s.id) };
}

module.exports = { _ghicitori: ghicitori, ID_JOC, BANI_PE_ZI, MAX_RLE, MAX_BUCATI, deschis, verificaDeschis, pentruCopil, salveaza, misiuneGata, cufar, cufarRaspuns, lumeCopil, lumea, baza };
