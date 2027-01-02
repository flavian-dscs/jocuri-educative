'use strict';
// Licențele școlilor: pachete (tipuri de licență), coduri de activare, acordare, prelungire și mementouri de expirare.
//  - admin: /api/platform/pachete, /api/platform/coduri, /api/platform/licente/...
//  - director: /api/orgs/:orgId/licenta (ce licență are școala) și /api/orgs/:orgId/activeaza-cod
const crypto = require('node:crypto');
const express = require('express');
const { db, one, all, run, tx, log } = require('./db');
const { HttpError, requireUser, requireSuperadmin, requireOrgAdmin } = require('./auth');
const { licenseState, today, IN_LICENTA_SQL } = require('./domain');
const { str, int, oneOf, date, bool } = require('./validate');

const PLANS = ['demo', 'standard', 'premium'];

db.exec(`CREATE TABLE IF NOT EXISTS pachete_licenta (
  id           INTEGER PRIMARY KEY,
  nume         TEXT NOT NULL,
  plan         TEXT NOT NULL DEFAULT 'standard',
  max_students INTEGER NOT NULL,
  max_teachers INTEGER NOT NULL,
  zile         INTEGER,            -- NULL = până la sfârșitul anului școlar (31 august)
  pret         REAL,
  descriere    TEXT,
  activ        INTEGER NOT NULL DEFAULT 1,
  ordine       INTEGER NOT NULL DEFAULT 0,
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS coduri_licenta (
  cod          TEXT PRIMARY KEY,
  pachet_id    INTEGER REFERENCES pachete_licenta(id) ON DELETE SET NULL,
  plan         TEXT NOT NULL,
  max_students INTEGER NOT NULL,
  max_teachers INTEGER NOT NULL,
  zile         INTEGER,
  pret         REAL,
  nota         TEXT,
  valabil_pana TEXT,
  creat_de     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  creat_la     TEXT NOT NULL DEFAULT (datetime('now')),
  folosit_org  INTEGER REFERENCES organizations(id) ON DELETE SET NULL,
  folosit_de   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  folosit_la   TEXT,
  license_id   INTEGER REFERENCES licenses(id) ON DELETE SET NULL,
  anulat       INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS licente_mementouri (
  license_id INTEGER NOT NULL REFERENCES licenses(id) ON DELETE CASCADE,
  tip        TEXT NOT NULL,
  trimis_la  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (license_id, tip)
);`);
if (!all('PRAGMA table_info(licenses)').some((c) => c.name === 'cod')) db.exec('ALTER TABLE licenses ADD COLUMN cod TEXT');

// Pachetele de pornire (prețurile le pune administratorul din panou).
if (!one('SELECT 1 AS x FROM pachete_licenta')) {
  const p = [
    ['Probă gratuită (30 de zile)', 'demo', 60, 3, 30, 0, 'O lună de încercare, pentru o școală care vrea să vadă platforma.'],
    ['O clasă', 'standard', 30, 1, null, null, 'Pentru un singur învățător și clasa lui (cel mult 30 de elevi), tot anul școlar.'],
    ['Școală mică', 'standard', 150, 15, null, null, 'Până la 150 de elevi și 15 profesori, tot anul școlar.'],
    ['Școală', 'standard', 400, 40, null, null, 'Până la 400 de elevi și 40 de profesori, tot anul școlar.'],
    ['Școală mare', 'premium', 1000, 100, null, null, 'Până la 1000 de elevi și 100 de profesori, tot anul școlar.'],
  ];
  p.forEach((x, i) => run('INSERT INTO pachete_licenta (nume, plan, max_students, max_teachers, zile, pret, descriere, ordine) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', ...x, i));
}
// o clasă are cel mult 30 de elevi (cum e stabilit și în contractul cu școala); licențele deja acordate rămân cum sunt
run("UPDATE pachete_licenta SET max_students = 30, descriere = 'Pentru un singur învățător și clasa lui (cel mult 30 de elevi), tot anul școlar.' WHERE nume = 'O clasă' AND max_students = 35");
// decizia lui Flavian (02.01.2027): o clasă = un profesor și cel mult 30 de elevi (înainte: 2 profesori); licențele deja acordate rămân cum sunt
run("UPDATE pachete_licenta SET max_teachers = 1 WHERE nume = 'O clasă' AND max_teachers = 2");

// ---------- perioade ----------
const iso = (d) => d.toISOString().slice(0, 10);
const plusZile = (dIso, n) => iso(new Date(Date.parse(dIso) + n * 864e5));

/** Sfârșitul anului școlar în care cade ziua: din iulie încolo se vinde deja anul următor. */
function sfarsitAnScolar(startIso) {
  const [y, m] = startIso.split('-').map(Number);
  return `${m >= 7 ? y + 1 : y}-08-31`;
}

function perioada(zile, startIso) {
  return { starts_on: startIso, ends_on: zile ? plusZile(startIso, zile - 1) : sfarsitAnScolar(startIso) };
}

/** De când începe o licență nouă a școlii: azi, sau a doua zi după licența activă/programată (ca să nu se piardă zile). */
function startPentruScoala(orgId) {
  const d = today();
  const ult = one("SELECT MAX(ends_on) AS e FROM licenses WHERE org_id = ? AND status = 'activa' AND ends_on >= ?", orgId, d).e;
  return ult ? plusZile(ult, 1) : d;
}

function stareLicenta(l, d = today()) {
  if (l.status !== 'activa') return l.status;
  if (l.ends_on < d) return 'expirata';
  if (l.starts_on > d) return 'viitoare';
  return (Date.parse(l.ends_on) - Date.parse(d)) / 864e5 <= 30 ? 'expira_curand' : 'activa';
}

function insereazaLicenta(orgId, l, actorId, cod = null) {
  const r = run(
    `INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on, price, notes, created_by, cod)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    orgId, l.plan, l.max_students, l.max_teachers, l.starts_on, l.ends_on, l.price ?? null, l.notes ?? null, actorId, cod,
  );
  return Number(r.lastInsertRowid);
}

// ---------- coduri ----------
const LITERE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // fără 0/O și 1/I, ca să nu se confunde la citit
function codNou() {
  for (;;) {
    const b = crypto.randomBytes(8);
    const s = [...b].map((x) => LITERE[x % LITERE.length]).join('');
    const cod = `JE-${s.slice(0, 4)}-${s.slice(4)}`;
    if (!one('SELECT 1 AS x FROM coduri_licenta WHERE cod = ?', cod)) return cod;
  }
}
const normCod = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^JE/, '').replace(/^(.{4})(.{4})$/, 'JE-$1-$2');

function stareCod(c, d = today()) {
  if (c.anulat) return 'anulat';
  if (c.folosit_la) return 'folosit';
  if (c.valabil_pana && c.valabil_pana < d) return 'expirat';
  return 'liber';
}

/** Folosește un cod pentru o școală: creează licența (în continuarea celei de acum) și marchează codul. */
function folosesteCod(cod, orgId, userId) {
  return tx(() => {
    const c = one('SELECT * FROM coduri_licenta WHERE cod = ?', normCod(cod));
    if (!c) throw new HttpError(404, 'Codul nu există. Verificați literele și cifrele.');
    const st = stareCod(c);
    if (st === 'folosit') throw new HttpError(409, c.folosit_org === orgId ? 'Codul a fost deja folosit pentru școala dumneavoastră.' : 'Codul a fost deja folosit.');
    if (st === 'anulat') throw new HttpError(410, 'Codul a fost anulat.');
    if (st === 'expirat') throw new HttpError(410, 'Codul a expirat.');
    const p = perioada(c.zile, startPentruScoala(orgId));
    const lic = { plan: c.plan, max_students: c.max_students, max_teachers: c.max_teachers, ...p, price: c.pret, notes: c.nota ? `Cod ${c.cod} · ${c.nota}` : `Cod ${c.cod}` };
    const id = insereazaLicenta(orgId, lic, userId, c.cod);
    run("UPDATE coduri_licenta SET folosit_org = ?, folosit_de = ?, folosit_la = datetime('now'), license_id = ? WHERE cod = ?", orgId, userId, id, c.cod);
    log(userId, orgId, 'licență activată cu cod', { cod: c.cod, ...p });
    return one('SELECT * FROM licenses WHERE id = ?', id);
  });
}

// ---------- pachete ----------
function pachetCampuri(b) {
  const zile = b.zile === '' || b.zile == null || b.zile === 'an' ? null : int(b.zile, 'Durata (zile)', { min: 1, max: 3650 });
  const pret = b.pret === '' || b.pret == null ? null : Number(b.pret);
  if (pret != null && (!Number.isFinite(pret) || pret < 0)) throw new HttpError(400, 'Prețul nu este valid.');
  return {
    nume: str(b.nume, 'Numele pachetului', { max: 80 }),
    plan: oneOf(b.plan || 'standard', 'Plan', PLANS),
    max_students: int(b.max_students, 'Număr maxim de elevi', { min: 1, max: 100000 }),
    max_teachers: int(b.max_teachers, 'Număr maxim de profesori', { min: 1, max: 10000 }),
    zile,
    pret,
    descriere: str(b.descriere, 'Descriere', { required: false, max: 300 }),
  };
}

const admin = express.Router();
admin.use(requireUser, requireSuperadmin);

admin.get('/pachete', (_req, res) => {
  res.json({ pachete: all('SELECT p.*, (SELECT COUNT(*) FROM coduri_licenta c WHERE c.pachet_id = p.id AND c.folosit_la IS NULL AND c.anulat = 0) AS coduri_libere FROM pachete_licenta p ORDER BY p.activ DESC, p.ordine, p.id') });
});

admin.post('/pachete', (req, res) => {
  const p = pachetCampuri(req.body || {});
  const ordine = one('SELECT COALESCE(MAX(ordine), 0) + 1 AS o FROM pachete_licenta').o;
  const r = run('INSERT INTO pachete_licenta (nume, plan, max_students, max_teachers, zile, pret, descriere, ordine) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', p.nume, p.plan, p.max_students, p.max_teachers, p.zile, p.pret, p.descriere, ordine);
  log(req.user.id, null, 'pachet de licență creat', p);
  res.status(201).json({ pachet: one('SELECT * FROM pachete_licenta WHERE id = ?', Number(r.lastInsertRowid)) });
});

admin.put('/pachete/:id', (req, res) => {
  const vechi = one('SELECT * FROM pachete_licenta WHERE id = ?', Number(req.params.id));
  if (!vechi) throw new HttpError(404, 'Pachetul nu există.');
  const b = req.body || {};
  const p = pachetCampuri({ ...vechi, ...b });
  const activ = 'activ' in b ? (bool(b.activ) ? 1 : 0) : vechi.activ;
  run('UPDATE pachete_licenta SET nume = ?, plan = ?, max_students = ?, max_teachers = ?, zile = ?, pret = ?, descriere = ?, activ = ? WHERE id = ?', p.nume, p.plan, p.max_students, p.max_teachers, p.zile, p.pret, p.descriere, activ, vechi.id);
  log(req.user.id, null, 'pachet de licență modificat', { ...p, activ });
  res.json({ pachet: one('SELECT * FROM pachete_licenta WHERE id = ?', vechi.id) });
});

/** Perioada propusă pentru o școală și un pachet (formularul o completează singur). */
admin.get('/licente/propunere', (req, res) => {
  const p = one('SELECT * FROM pachete_licenta WHERE id = ?', Number(req.query.pachet));
  if (!p) throw new HttpError(404, 'Pachetul nu există.');
  const orgId = Number(req.query.org) || null;
  res.json({ ...perioada(p.zile, orgId ? startPentruScoala(orgId) : today()) });
});

admin.get('/licente/rezumat', (_req, res) => {
  const d = today();
  const lic = all('SELECT * FROM licenses').map((l) => ({ ...l, stare: stareLicenta(l, d) }));
  const orgs = all('SELECT id FROM organizations WHERE active = 1');
  const stariScoli = orgs.map((o) => licenseState(o.id).status);
  const coduri = all('SELECT * FROM coduri_licenta').map((c) => stareCod(c, d));
  res.json({
    active: stariScoli.filter((s) => s === 'activa' || s === 'expira_curand').length,
    expiraCurand: stariScoli.filter((s) => s === 'expira_curand').length,
    expirate: stariScoli.filter((s) => s === 'expirata').length,
    faraLicenta: stariScoli.filter((s) => s === 'fara').length,
    suspendate: stariScoli.filter((s) => s === 'suspendata').length,
    scoli: orgs.length,
    valoareActiva: lic.filter((l) => ['activa', 'expira_curand'].includes(l.stare) && l.price).reduce((s, l) => s + l.price, 0),
    valoareAn: lic.filter((l) => l.status === 'activa' && l.starts_on >= `${d.slice(0, 4) - (Number(d.slice(5, 7)) >= 9 ? 0 : 1)}-09-01` && l.price).reduce((s, l) => s + l.price, 0),
    coduriLibere: coduri.filter((s) => s === 'liber').length,
    coduriFolosite: coduri.filter((s) => s === 'folosit').length,
  });
});

/** Acordă o licență unei școli, pornind de la un pachet (limitele și prețul se pot schimba în formular). */
admin.post('/licente/acorda', (req, res) => {
  const b = req.body || {};
  const org = one('SELECT * FROM organizations WHERE id = ?', Number(b.org_id));
  if (!org) throw new HttpError(400, 'Alegeți școala.');
  const pret = b.price === '' || b.price == null ? null : Number(b.price);
  if (pret != null && (!Number.isFinite(pret) || pret < 0)) throw new HttpError(400, 'Prețul nu este valid.');
  const l = {
    plan: oneOf(b.plan || 'standard', 'Plan', PLANS),
    max_students: int(b.max_students, 'Număr maxim de elevi', { min: 1, max: 100000 }),
    max_teachers: int(b.max_teachers, 'Număr maxim de profesori', { min: 1, max: 10000 }),
    starts_on: date(b.starts_on, 'Început'),
    ends_on: date(b.ends_on, 'Sfârșit'),
    price: pret,
    notes: str(b.notes, 'Observații', { required: false, max: 1000 }),
  };
  if (l.ends_on < l.starts_on) throw new HttpError(400, 'Data de sfârșit trebuie să fie după data de început.');
  const id = insereazaLicenta(org.id, l, req.user.id);
  log(req.user.id, org.id, 'licență acordată', l);
  res.status(201).json({ license: one('SELECT * FROM licenses WHERE id = ?', id) });
});

/** Prelungește: o licență nouă, cu aceleași limite, care începe a doua zi după cea veche. */
admin.post('/licente/:id/prelungeste', (req, res) => {
  const v = one('SELECT * FROM licenses WHERE id = ?', Number(req.params.id));
  if (!v) throw new HttpError(404, 'Licența nu există.');
  const start = v.ends_on >= today() ? plusZile(v.ends_on, 1) : today();
  const zile = Math.round((Date.parse(v.ends_on) - Date.parse(v.starts_on)) / 864e5) + 1;
  const anScolar = v.ends_on.endsWith('-08-31');
  const p = anScolar ? perioada(null, start) : perioada(zile, start);
  const b = req.body || {};
  const pret = b.price === '' || b.price == null ? v.price : Number(b.price);
  if (pret != null && (!Number.isFinite(pret) || pret < 0)) throw new HttpError(400, 'Prețul nu este valid.');
  const plan = v.plan === 'demo' ? 'standard' : v.plan; // după probă urmează licența plătită
  const id = insereazaLicenta(v.org_id, { ...v, plan, ...p, price: pret, notes: `Prelungire a licenței ${fmt(v.starts_on)} – ${fmt(v.ends_on)}` }, req.user.id);
  log(req.user.id, v.org_id, 'licență prelungită', p);
  res.status(201).json({ license: one('SELECT * FROM licenses WHERE id = ?', id) });
});
const fmt = (dIso) => dIso.split('-').reverse().join('.');

/** Lista licențelor, pentru tabel și pentru descărcarea în Excel (CSV). */
function listaLicente(q = {}) {
  const d = today();
  const cauta = String(q.q || '').trim().toLowerCase();
  return all(
    `SELECT l.*, o.name AS org_name, o.city AS org_city, o.county AS org_county,
       (SELECT COUNT(*) FROM students s WHERE s.org_id = l.org_id AND s.active = 1) AS students_used,
       (SELECT COUNT(*) FROM org_members m WHERE m.org_id = l.org_id AND ${IN_LICENTA_SQL('m')}) AS teachers_used,
       (SELECT 1 FROM licenses n WHERE n.org_id = l.org_id AND n.status = 'activa' AND n.starts_on > l.starts_on) AS are_urmatoare
     FROM licenses l JOIN organizations o ON o.id = l.org_id ORDER BY l.ends_on DESC, l.id DESC`,
  )
    .map((l) => ({ ...l, state: stareLicenta(l, d) }))
    .filter((l) => (!q.state || l.state === q.state) && (!cauta || `${l.org_name} ${l.org_city || ''} ${l.cod || ''}`.toLowerCase().includes(cauta)));
}

admin.get('/licente', (req, res) => res.json({ licenses: listaLicente(req.query) }));

const STARE_TEXT = { activa: 'Activă', expira_curand: 'Expiră curând', expirata: 'Expirată', viitoare: 'Programată', suspendata: 'Suspendată', anulata: 'Anulată' };
const { csv } = require('./csv'); // celulele care încep cu = + - @ nu devin formule în Excel

admin.get('/licente.csv', (req, res) => {
  const rows = listaLicente(req.query).map((l) => [l.org_name, l.org_city, l.org_county, l.plan, fmt(l.starts_on), fmt(l.ends_on), l.max_students, l.students_used, l.max_teachers, l.teachers_used, l.price ?? '', STARE_TEXT[l.state] || l.state, l.cod || '', l.notes || '']);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="licente-${today()}.csv"`);
  res.send(csv([['Școala', 'Localitate', 'Județ', 'Plan', 'De la', 'Până la', 'Elevi permiși', 'Elevi', 'Profesori permiși', 'Profesori', 'Preț (lei)', 'Stare', 'Cod', 'Observații'], ...rows]));
});

admin.get('/coduri', (req, res) => {
  const d = today();
  const rows = all(
    `SELECT c.*, p.nume AS pachet, o.name AS org_name, u.name AS folosit_de_nume
     FROM coduri_licenta c LEFT JOIN pachete_licenta p ON p.id = c.pachet_id
     LEFT JOIN organizations o ON o.id = c.folosit_org LEFT JOIN users u ON u.id = c.folosit_de
     ORDER BY c.creat_la DESC, c.cod`,
  ).map((c) => ({ ...c, stare: stareCod(c, d) }));
  res.json({ coduri: req.query.stare ? rows.filter((c) => c.stare === req.query.stare) : rows });
});

admin.get('/coduri.csv', (_req, res) => {
  const d = today();
  const rows = all('SELECT c.*, p.nume AS pachet, o.name AS org_name FROM coduri_licenta c LEFT JOIN pachete_licenta p ON p.id = c.pachet_id LEFT JOIN organizations o ON o.id = c.folosit_org ORDER BY c.creat_la DESC')
    .map((c) => [c.cod, c.pachet || c.plan, c.max_students, c.max_teachers, c.zile ? `${c.zile} zile` : 'an școlar', c.pret ?? '', { liber: 'Nefolosit', folosit: 'Folosit', anulat: 'Anulat', expirat: 'Expirat' }[stareCod(c, d)], c.org_name || '', c.valabil_pana ? fmt(c.valabil_pana) : '', c.nota || '']);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="coduri-licenta-${today()}.csv"`);
  res.send(csv([['Cod', 'Pachet', 'Elevi', 'Profesori', 'Durată', 'Preț (lei)', 'Stare', 'Școala', 'Valabil până la', 'Notă'], ...rows]));
});

/** Generează coduri dintr-un pachet (de dat școlilor sau partenerilor care vând licențe). */
admin.post('/coduri', (req, res) => {
  const b = req.body || {};
  const p = one('SELECT * FROM pachete_licenta WHERE id = ?', Number(b.pachet_id));
  if (!p) throw new HttpError(400, 'Alegeți pachetul.');
  const n = int(b.numar ?? 1, 'Câte coduri', { min: 1, max: 500 });
  const nota = str(b.nota, 'Notă', { required: false, max: 200 });
  const valabil = b.valabil_pana ? date(b.valabil_pana, 'Codul e valabil până la') : null;
  if (valabil && valabil < today()) throw new HttpError(400, 'Data până la care e valabil codul a trecut deja.');
  const coduri = tx(() => Array.from({ length: n }, () => {
    const cod = codNou();
    run('INSERT INTO coduri_licenta (cod, pachet_id, plan, max_students, max_teachers, zile, pret, nota, valabil_pana, creat_de) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', cod, p.id, p.plan, p.max_students, p.max_teachers, p.zile, p.pret, nota, valabil, req.user.id);
    return cod;
  }));
  log(req.user.id, null, 'coduri de licență generate', { pachet: p.nume, numar: n, nota });
  res.status(201).json({ coduri });
});

admin.post('/coduri/:cod/anuleaza', (req, res) => {
  const c = one('SELECT * FROM coduri_licenta WHERE cod = ?', normCod(req.params.cod));
  if (!c) throw new HttpError(404, 'Codul nu există.');
  if (c.folosit_la) throw new HttpError(409, 'Codul a fost deja folosit; anulează licența școlii, nu codul.');
  run('UPDATE coduri_licenta SET anulat = 1 WHERE cod = ?', c.cod);
  log(req.user.id, null, 'cod de licență anulat', { cod: c.cod });
  res.json({ ok: true });
});

/** Administratorul folosește un cod direct pentru o școală. */
admin.post('/coduri/:cod/aloca', (req, res) => {
  const org = one('SELECT * FROM organizations WHERE id = ?', Number(req.body?.org_id));
  if (!org) throw new HttpError(400, 'Alegeți școala.');
  res.status(201).json({ license: folosesteCod(req.params.cod, org.id, req.user.id) });
});

// ---------- directorul școlii ----------
const scoala = express.Router();

scoala.get('/orgs/:orgId/licenta', requireUser, (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgAdmin(req.user, orgId);
  const d = today();
  res.json({
    stare: licenseState(orgId),
    licente: all('SELECT id, plan, max_students, max_teachers, starts_on, ends_on, status, cod FROM licenses WHERE org_id = ? ORDER BY ends_on DESC', orgId).map((l) => ({ ...l, state: stareLicenta(l, d) })),
  });
});

scoala.post('/orgs/:orgId/activeaza-cod', requireUser, (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgAdmin(req.user, orgId);
  if (!one('SELECT 1 AS x FROM organizations WHERE id = ?', orgId)) throw new HttpError(404, 'Școala nu există.');
  // ca să nu se poată ghici coduri: cel mult 10 încercări greșite pe oră pentru o școală
  const gresite = one("SELECT COUNT(*) AS n FROM activity_log WHERE org_id = ? AND action = 'cod de licență greșit' AND created_at >= datetime('now', '-1 hour')", orgId)?.n || 0;
  if (gresite >= 10) throw new HttpError(429, 'Prea multe încercări. Mai încercați peste o oră.');
  try {
    const license = folosesteCod(req.body?.cod, orgId, req.user.id);
    res.status(201).json({ license, stare: licenseState(orgId) });
  } catch (e) {
    if (e.status === 404) log(req.user.id, orgId, 'cod de licență greșit', { cod: String(req.body?.cod || '').slice(0, 20) });
    throw e;
  }
});

// ---------- mementouri înainte de expirare ----------
/** O dată pe zi: directorii primesc un email cu 30 și cu 7 zile înainte să expire licența (dacă nu e deja reînnoită). */
async function mementouri() {
  const E = require('./email');
  if (!E.configurat()) return 0;
  const d = today();
  const adresa = (process.env.PUBLIC_URL || 'https://jocuri.dscs.ro').replace(/\/$/, '');
  let trimise = 0;
  for (const [tip, zile] of [['30', 30], ['7', 7]]) {
    const lic = all(
      `SELECT l.*, o.name AS org_name FROM licenses l JOIN organizations o ON o.id = l.org_id
       WHERE l.status = 'activa' AND o.active = 1 AND l.starts_on <= ? AND l.ends_on >= ? AND l.ends_on <= ?
         AND NOT EXISTS (SELECT 1 FROM licenses n WHERE n.org_id = l.org_id AND n.status = 'activa' AND n.ends_on > l.ends_on)
         AND NOT EXISTS (SELECT 1 FROM licente_mementouri m WHERE m.license_id = l.id AND m.tip = ?)
         AND NOT (l.plan = 'demo' AND o.gratuit_la IS NOT NULL)`, // perioada gratuită are mementourile ei (3, 2, 1 zile), în scoli.js
      d, d, plusZile(d, zile), tip,
    );
    for (const l of lic) {
      run('INSERT OR IGNORE INTO licente_mementouri (license_id, tip) VALUES (?, ?)', l.id, tip);
      const directori = all("SELECT u.name, u.email FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.role = 'director' AND m.active = 1 AND u.active = 1", l.org_id);
      const ramase = Math.round((Date.parse(l.ends_on) - Date.parse(d)) / 864e5);
      for (const u of directori) {
        const ok = await E.trimite({
          to: u.email,
          subject: `Licența ${l.org_name} expiră în ${ramase} zile`,
          html: E.sablon('Licența expiră curând', `<p>Bună ziua, ${E.esc(u.name)}!</p><p>Licența școlii <b>${E.esc(l.org_name)}</b> pe sKOOLplay expiră pe <b>${fmt(l.ends_on)}</b> (peste ${ramase} zile). După această dată, jocurile nu mai pot fi pornite la clasă.</p><p>Pentru reînnoire, scrieți-ne la <a href="mailto:contact@digitalitysmart.ro">contact@digitalitysmart.ro</a>. Dacă aveți deja un cod de licență, îl puteți introduce în pagina școlii.</p>`, `${adresa}/scoala/${l.org_id}`, 'Deschide pagina școlii'),
          text: `Licența școlii ${l.org_name} expiră pe ${fmt(l.ends_on)}. Pentru reînnoire: contact@digitalitysmart.ro. Codul de licență se introduce în pagina școlii: ${adresa}/scoala/${l.org_id}`,
        }).catch(() => false);
        if (ok) trimise++;
      }
    }
  }
  return trimise;
}

module.exports = { admin, scoala, mementouri, folosesteCod, perioada, sfarsitAnScolar, normCod };
