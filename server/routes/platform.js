'use strict';
// Portalul platformei: doar pentru administratorii platformei (superadmin).
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, requireSuperadmin, hashPassword, tempPassword } = require('../auth');
const { licenseState, today, className } = require('../domain');
const { usage, orgCounts } = require('../stats');
const { addMember } = require('../members');
const { str, int, oneOf, date, email, bool } = require('../validate');
const { publicUser } = require('./auth');

const router = express.Router();
router.use(requireUser, requireSuperadmin);

const ORG_TYPES = ['scoala', 'liceu', 'gradinita', 'after_school', 'colegiu', 'altele'];
const PLANS = ['demo', 'standard', 'premium'];
const LICENSE_STATUSES = ['activa', 'suspendata', 'anulata'];

function orgFields(body, partial = false) {
  const f = {};
  if (!partial || 'name' in body) f.name = str(body.name, 'Numele școlii', { max: 150 });
  if (!partial || 'type' in body) f.type = oneOf(body.type || 'scoala', 'Tip', ORG_TYPES);
  for (const [k, label, max] of [
    ['city', 'Localitate', 80],
    ['county', 'Județ', 40],
    ['address', 'Adresă', 200],
    ['phone', 'Telefon', 30],
    ['email', 'Email', 160],
    ['cui', 'CUI / CIF', 20],
    ['notes', 'Observații', 2000],
  ]) {
    if (!partial || k in body) f[k] = str(body[k], label, { required: false, max });
  }
  if (partial && 'active' in body) f.active = bool(body.active) ? 1 : 0;
  return f;
}

function licenseFields(body) {
  const l = {
    plan: oneOf(body.plan || 'standard', 'Plan', PLANS),
    max_students: int(body.max_students ?? 300, 'Număr maxim de elevi', { min: 1, max: 100000 }),
    max_teachers: int(body.max_teachers ?? 30, 'Număr maxim de profesori', { min: 1, max: 10000 }),
    starts_on: date(body.starts_on, 'Început'),
    ends_on: date(body.ends_on, 'Sfârșit'),
    price: body.price === '' || body.price == null ? null : Number(body.price),
    notes: str(body.notes, 'Observații', { required: false, max: 1000 }),
  };
  if (l.ends_on < l.starts_on) throw new HttpError(400, 'Data de sfârșit trebuie să fie după data de început.');
  if (l.price != null && (!Number.isFinite(l.price) || l.price < 0)) throw new HttpError(400, 'Prețul nu este valid.');
  return l;
}

function orgSummary(o) {
  const state = licenseState(o.id);
  const counts = orgCounts(o.id);
  const sessions30 = one(
    "SELECT COUNT(*) AS n FROM game_sessions WHERE org_id = ? AND started_at >= datetime('now', '-30 days')",
    o.id,
  ).n;
  const director = one(
    `SELECT u.name, u.email FROM org_members m JOIN users u ON u.id = m.user_id
     WHERE m.org_id = ? AND m.role = 'director' AND m.active = 1 ORDER BY m.created_at LIMIT 1`,
    o.id,
  );
  return { ...o, license: state, counts, sessions30, director };
}

// ---------- Panou general ----------
router.get('/dashboard', (_req, res) => {
  // școala demo (pentru prezentări) nu intră în cifrele platformei
  const orgs = all("SELECT * FROM organizations WHERE active = 1 AND type != 'familie' AND demo = 0");
  const states = orgs.map((o) => ({ org: o, state: licenseState(o.id) }));
  const count = (s) => states.filter((x) => x.state.status === s).length;
  const totals = one(
    `SELECT
       (SELECT COUNT(*) FROM organizations WHERE active = 1 AND type != 'familie' AND demo = 0) AS orgs,
       (SELECT COUNT(*) FROM students WHERE active = 1 AND org_id NOT IN (SELECT id FROM organizations WHERE demo = 1)) AS students,
       (SELECT COUNT(DISTINCT user_id) FROM org_members WHERE active = 1 AND role IN ('director','profesor') AND org_id NOT IN (SELECT id FROM organizations WHERE demo = 1)) AS teachers,
       (SELECT COUNT(*) FROM classes WHERE active = 1 AND org_id NOT IN (SELECT id FROM organizations WHERE demo = 1)) AS classes`,
  );
  const expiring = states
    .filter((x) => x.state.status === 'expira_curand' || x.state.status === 'expirata')
    .map((x) => ({ id: x.org.id, name: x.org.name, city: x.org.city, ...x.state }))
    .sort((a, b) => (a.daysLeft ?? -999) - (b.daysLeft ?? -999));
  const topOrgs = all(
    `SELECT o.id, o.name, o.city, COUNT(gs.id) AS sessions FROM organizations o
     JOIN game_sessions gs ON gs.org_id = o.id AND gs.started_at >= datetime('now', '-30 days')
     WHERE o.demo = 0 GROUP BY o.id ORDER BY sessions DESC LIMIT 8`,
  );
  const activity = all(
    `SELECT a.*, u.name AS user_name, o.name AS org_name FROM activity_log a
     LEFT JOIN users u ON u.id = a.user_id LEFT JOIN organizations o ON o.id = a.org_id
     WHERE a.action != 'autentificare' ORDER BY a.id DESC LIMIT 12`,
  );
  res.json({
    totals: {
      ...totals,
      licensesActive: count('activa') + count('expira_curand'),
      licensesExpiring: count('expira_curand'),
      licensesExpired: count('expirata'),
      withoutLicense: count('fara'),
    },
    usage: usage(null, 30),
    intrebariRaportate: require('../raport-intrebari').numarNoi(),
    expiring,
    topOrgs,
    activity,
  });
});

// ---------- Pregătirea pentru lansare: starea serverului ----------
router.get('/stare', (_req, res) => {
  const C = require('../copii-siguranta');
  const { DB_FILE } = require('../db');
  const E = require('../email');
  const copii = C.lista();
  res.json({
    baza: { fisier: DB_FILE, peDisc: DB_FILE.startsWith('/var/data/') || process.env.DISC_PERMANENT === '1' },
    copii: { dosar: C.DIR, pastram: C.ZILE, lista: copii.slice(-5).reverse(), ultima: copii.at(-1) || null, externa: C.stareExterna() },
    email: { configurat: E.configurat(), expeditor: process.env.EMAIL_FROM || null },
    adresa: process.env.PUBLIC_URL || null,
    demo: process.env.SEED_DEMO === '1',
    cookieSigur: process.env.COOKIE_SECURE === '1',
    parolaAdmin: Boolean(process.env.ADMIN_PASSWORD),
    plata: require('../plata').configurat(),
    produse: require('../produse').stare(),
  });
});
/** 🧸 Produsele pentru grădiniță: pornite sau oprite din platformă (fără ACASA_MICI / GRADINITA pe Render, care au întâietate). */
router.post('/produse/:cheie', (req, res) => {
  const Pr = require('../produse');
  if (!Pr.PRODUSE[req.params.cheie]) throw new HttpError(404, 'Produsul nu există.');
  const da = !!req.body?.pornit;
  Pr.seteaza(req.params.cheie, da);
  log(req.user.id, null, `${Pr.PRODUSE[req.params.cheie].nume}: ${da ? 'pornit' : 'oprit'}`);
  res.json({ produse: Pr.stare() });
});
// o copie proaspătă a bazei de date, descărcată de administrator
router.get('/copii/descarca', async (req, res) => {
  const C = require('../copii-siguranta');
  const os = require('node:os');
  const path = require('node:path');
  const fs = require('node:fs');
  const nume = `platforma-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.db`;
  const tmp = path.join(os.tmpdir(), `${Date.now()}-${nume}`);
  await C.copiaza(tmp);
  log(req.user.id, null, 'copie de siguranță descărcată');
  res.download(tmp, nume, () => fs.unlink(tmp, () => {}));
});
router.post('/copii/acum', async (req, res) => {
  const C = require('../copii-siguranta');
  await C.trimiteExtern(await C.copiaZilnica());
  res.json({ ok: true, ultima: C.lista().at(-1) || null, externa: C.stareExterna() });
});
router.post('/email/test', async (req, res) => {
  const E = require('../email');
  if (!E.configurat()) throw new HttpError(400, 'Emailurile nu sunt configurate încă: lipsesc BREVO_API_KEY și EMAIL_FROM în Render.');
  const link = process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`;
  const ok = await E.trimite({
    to: req.user.email,
    subject: 'Test: emailurile platformei funcționează',
    html: E.sablon('Emailurile funcționează', '<p>Dacă citiți acest mesaj, platforma poate trimite emailuri (resetarea parolei, invitații, rezumate pentru părinți).</p>', link, 'Deschide platforma'),
    text: 'Dacă citiți acest mesaj, platforma poate trimite emailuri.',
  });
  if (!ok) throw new HttpError(502, 'Brevo nu a acceptat emailul. Verificați cheia și adresa expeditorului (trebuie confirmată în Brevo).');
  res.json({ ok: true, catre: req.user.email });
});

// ---------- Școli ----------
router.get('/orgs', (req, res) => {
  const q = `%${String(req.query.q || '').trim()}%`;
  const orgs = all(
    `SELECT * FROM organizations WHERE type != 'familie' AND (name LIKE ? OR city LIKE ? OR county LIKE ?) ORDER BY active DESC, name`,
    q,
    q,
    q,
  );
  res.json({ orgs: orgs.map(orgSummary) });
});

router.post('/orgs', async (req, res) => {
  const body = req.body || {};
  const f = orgFields(body);
  const result = tx(() => {
    const r = run(
      `INSERT INTO organizations (name, type, city, county, address, phone, email, cui, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      f.name,
      f.type,
      f.city,
      f.county,
      f.address,
      f.phone,
      f.email,
      f.cui,
      f.notes,
    );
    const orgId = Number(r.lastInsertRowid);
    // 🏡 grădinița privată se poate alege de la început (testarea v139; altfel o alege directorul, din „⚙️ Tipul grădiniței”)
    if (f.type === 'gradinita' && (body.privat === true || body.privat === 'true' || body.privat === 'on')) run('UPDATE organizations SET privat = 1 WHERE id = ?', orgId);
    log(req.user.id, orgId, 'școală creată', { name: f.name });

    if (body.license) {
      const l = licenseFields(body.license);
      run(
        `INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on, price, notes, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        orgId,
        l.plan,
        l.max_students,
        l.max_teachers,
        l.starts_on,
        l.ends_on,
        l.price,
        l.notes,
        req.user.id,
      );
      log(req.user.id, orgId, 'licență acordată', l);
    }

    let director = null;
    if (body.director?.email) {
      const d = addMember({
        orgId,
        name: str(body.director.name, 'Numele directorului', { max: 100 }),
        email: email(body.director.email, 'Emailul directorului'),
        role: 'director',
        actorId: req.user.id,
        enforceLimit: false,
        // un cont existent devine director doar dacă administratorul a confirmat explicit
        allowExisting: body.director.foloseste_contul === true,
      });
      director = { name: d.user.name, email: d.user.email, tempPassword: d.tempPassword };
    }
    return { orgId, director };
  });
  if (result.director?.tempPassword) {
    const u = one('SELECT * FROM users WHERE email = ?', result.director.email);
    result.director.invitatie = await require('../resetare').invita(req, u, { scoala: f.name, rol: 'director', deCine: req.user.name });
  }
  res.status(201).json({ org: orgSummary(one('SELECT * FROM organizations WHERE id = ?', result.orgId)), director: result.director });
});

router.get('/orgs/:id', (req, res) => {
  const org = one('SELECT * FROM organizations WHERE id = ?', Number(req.params.id));
  if (!org) throw new HttpError(404, 'Școala nu există.');
  const licenses = all(
    `SELECT l.*, u.name AS created_by_name FROM licenses l LEFT JOIN users u ON u.id = l.created_by
     WHERE l.org_id = ? ORDER BY l.ends_on DESC`,
    org.id,
  );
  const members = all(
    `SELECT u.id, u.name, u.email, u.last_login_at, u.active AS user_active, m.role, m.active
     FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? ORDER BY m.role, u.name`,
    org.id,
  );
  const classes = all(
    `SELECT c.*, u.name AS homeroom_name,
       (SELECT COUNT(*) FROM students s WHERE s.class_id = c.id AND s.active = 1) AS students
     FROM classes c LEFT JOIN users u ON u.id = c.homeroom_user_id
     WHERE c.org_id = ? AND c.active = 1 ORDER BY c.grade, c.letter`,
    org.id,
  ).map((c) => ({ ...c, name: className(c) }));
  res.json({ org: orgSummary(org), licenses, members, classes, usage: usage(org.id, 30) });
});

router.put('/orgs/:id', (req, res) => {
  const org = one('SELECT * FROM organizations WHERE id = ?', Number(req.params.id));
  if (!org) throw new HttpError(404, 'Școala nu există.');
  const f = orgFields(req.body || {}, true);
  const keys = Object.keys(f);
  if (keys.length) {
    run(`UPDATE organizations SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = ?`, ...keys.map((k) => f[k]), org.id);
    log(req.user.id, org.id, 'școală modificată', f);
  }
  res.json({ org: orgSummary(one('SELECT * FROM organizations WHERE id = ?', org.id)) });
});

// ---------- Licențe ----------
router.get('/licenses', (req, res) => {
  const rows = all(
    `SELECT l.*, o.name AS org_name, o.city AS org_city FROM licenses l JOIN organizations o ON o.id = l.org_id
     ORDER BY l.ends_on DESC`,
  );
  const d = today();
  const withState = rows.map((l) => {
    let state = l.status;
    if (l.status === 'activa') {
      if (l.ends_on < d) state = 'expirata';
      else if (l.starts_on > d) state = 'viitoare';
      else if ((Date.parse(l.ends_on) - Date.parse(d)) / 864e5 <= 30) state = 'expira_curand';
    }
    const used = one('SELECT COUNT(*) AS n FROM students WHERE org_id = ? AND active = 1', l.org_id).n;
    return { ...l, state, students_used: used };
  });
  const filter = req.query.state;
  res.json({ licenses: filter ? withState.filter((l) => l.state === filter) : withState });
});

router.post('/orgs/:id/licenses', (req, res) => {
  const org = one('SELECT * FROM organizations WHERE id = ?', Number(req.params.id));
  if (!org) throw new HttpError(404, 'Școala nu există.');
  const l = licenseFields(req.body || {});
  const r = run(
    `INSERT INTO licenses (org_id, plan, max_students, max_teachers, starts_on, ends_on, price, notes, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    org.id,
    l.plan,
    l.max_students,
    l.max_teachers,
    l.starts_on,
    l.ends_on,
    l.price,
    l.notes,
    req.user.id,
  );
  log(req.user.id, org.id, 'licență acordată', l);
  res.status(201).json({ license: one('SELECT * FROM licenses WHERE id = ?', Number(r.lastInsertRowid)) });
});

router.put('/licenses/:id', (req, res) => {
  const lic = one('SELECT * FROM licenses WHERE id = ?', Number(req.params.id));
  if (!lic) throw new HttpError(404, 'Licența nu există.');
  const body = req.body || {};
  const merged = { ...lic, ...body };
  const l = licenseFields(merged);
  const status = oneOf(merged.status, 'Stare', LICENSE_STATUSES);
  run(
    `UPDATE licenses SET plan = ?, max_students = ?, max_teachers = ?, starts_on = ?, ends_on = ?, price = ?, notes = ?, status = ?
     WHERE id = ?`,
    l.plan,
    l.max_students,
    l.max_teachers,
    l.starts_on,
    l.ends_on,
    l.price,
    l.notes,
    status,
    lic.id,
  );
  const action = status !== lic.status ? `licență ${status === 'activa' ? 'reactivată' : status}` : 'licență modificată';
  log(req.user.id, lic.org_id, action, { ...l, status });
  res.json({ license: one('SELECT * FROM licenses WHERE id = ?', lic.id) });
});

// ---------- Utilizatori ----------
router.get('/users', (req, res) => {
  const q = `%${String(req.query.q || '').trim()}%`;
  const users = all(
    `SELECT u.*, (SELECT group_concat(o.name || ' (' || m.role || ')', '; ') FROM org_members m
        JOIN organizations o ON o.id = m.org_id WHERE m.user_id = u.id AND m.active = 1) AS orgs
     FROM users u WHERE u.name LIKE ? OR u.email LIKE ? ORDER BY u.is_superadmin DESC, u.name LIMIT 500`,
    q,
    q,
  );
  res.json({ users: users.map((u) => ({ ...publicUser(u), orgs: u.orgs })) });
});

router.post('/users', async (req, res) => {
  const name = str(req.body?.name, 'Nume', { max: 100 });
  const mail = email(req.body?.email);
  if (one('SELECT 1 AS x FROM users WHERE email = ?', mail)) throw new HttpError(409, 'Există deja un cont cu acest email.');
  const password = tempPassword();
  const r = run(
    'INSERT INTO users (email, name, password_hash, is_superadmin, must_change_password) VALUES (?, ?, ?, 1, 1)',
    mail,
    name,
    hashPassword(password),
  );
  log(req.user.id, null, 'administrator platformă adăugat', { name, email: mail });
  const nou = one('SELECT * FROM users WHERE id = ?', Number(r.lastInsertRowid));
  const invitatie = await require('../resetare').invita(req, nou, { rol: 'administrator al platformei', deCine: req.user.name });
  res.status(201).json({ user: publicUser(nou), tempPassword: password, invitatie });
});

router.put('/users/:id', (req, res) => {
  const user = one('SELECT * FROM users WHERE id = ?', Number(req.params.id));
  if (!user) throw new HttpError(404, 'Utilizatorul nu există.');
  const body = req.body || {};
  if (user.id === req.user.id && (('active' in body && !bool(body.active)) || ('is_superadmin' in body && !bool(body.is_superadmin)))) {
    throw new HttpError(400, 'Nu vă puteți dezactiva propriul cont sau propriile drepturi de administrator.');
  }
  const name = 'name' in body ? str(body.name, 'Nume', { max: 100 }) : user.name;
  const active = 'active' in body ? (bool(body.active) ? 1 : 0) : user.active;
  const sa = 'is_superadmin' in body ? (bool(body.is_superadmin) ? 1 : 0) : user.is_superadmin;
  run('UPDATE users SET name = ?, active = ?, is_superadmin = ? WHERE id = ?', name, active, sa, user.id);
  if (!active) run('DELETE FROM sessions WHERE user_id = ?', user.id);
  log(req.user.id, null, 'utilizator modificat', { user: name, active: !!active, superadmin: !!sa });
  res.json({ user: publicUser(one('SELECT * FROM users WHERE id = ?', user.id)) });
});

router.post('/users/:id/reset-password', (req, res) => {
  const user = one('SELECT * FROM users WHERE id = ?', Number(req.params.id));
  if (!user) throw new HttpError(404, 'Utilizatorul nu există.');
  const password = tempPassword();
  run('UPDATE users SET password_hash = ?, must_change_password = 1 WHERE id = ?', hashPassword(password), user.id);
  run('DELETE FROM sessions WHERE user_id = ?', user.id);
  log(req.user.id, null, 'parolă resetată', { user: user.name });
  res.json({ tempPassword: password });
});

// ---------- Jurnal ----------
router.get('/activity', (req, res) => {
  const orgId = req.query.org_id ? Number(req.query.org_id) : null;
  const rows = all(
    `SELECT a.*, u.name AS user_name, o.name AS org_name FROM activity_log a
     LEFT JOIN users u ON u.id = a.user_id LEFT JOIN organizations o ON o.id = a.org_id
     WHERE (? IS NULL OR a.org_id = ?) ORDER BY a.id DESC LIMIT 300`,
    orgId,
    orgId,
  );
  res.json({ activity: rows });
});

// ---------- Familii (aplicația pentru acasă) ----------
router.get('/familii', (_req, res) => {
  const familii = all(
    `SELECT p.id, p.email, p.name, p.premium_until, p.created_at, p.abonament, p.abonament_plan, p.abonament_anulat, p.proba_folosita, (p.google_sub IS NOT NULL) AS google,
       (SELECT COUNT(*) FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = p.id AND s.active = 1) AS copii
     FROM parents p ORDER BY p.id DESC LIMIT 200`,
  );
  const platitori = one("SELECT COUNT(*) AS n FROM parents WHERE abonament IN ('active','trialing','past_due')").n;
  res.json({ familii, total: one('SELECT COUNT(*) AS n FROM parents').n, platitori, plata: require('../plata').configurat() });
});
/** Premium dat manual (până vine plata): zile = 0 îl oprește. */
router.put('/familii/:id/premium', (req, res) => {
  const p = one('SELECT * FROM parents WHERE id = ?', Number(req.params.id));
  if (!p) throw new HttpError(404, 'Contul nu există.');
  const zile = Math.max(0, Math.min(3650, Number(req.body?.zile) || 0));
  const pana = zile ? new Date(Math.max(Date.now(), Date.parse(p.premium_until || 0) || 0) + zile * 864e5).toISOString() : null;
  run('UPDATE parents SET premium_until = ? WHERE id = ?', pana, p.id);
  log(req.user.id, null, 'premium familie', { email: p.email, zile });
  res.json({ premium_until: pana });
});

// „Ce discutați cu copilul”: ideile scrise cu AI, o dată pe lecție
// 🎒➜🏠 codurile centrelor (after-school): zilele de Premium, familiile aduse și creditele fiecărui centru
router.get('/coduri-centre', (_req, res) => res.json({ coduri: require('../centru-cod').lista(), credite_pe_luna: require('../centru-cod').CREDITE_PE_LUNA }));
router.put('/coduri-centre/:cod', (req, res) => {
  const c = require('../centru-cod').schimba(req.params.cod, req.body || {});
  log(req.user.id, null, 'cod de centru schimbat', { cod: c.cod, zile: c.zile, activ: !!c.activ });
  res.json({ cod: c });
});
router.get('/discutii', (_req, res) => res.json(require('../discutii').stareLot()));
router.post('/discutii/genereaza', (req, res) => {
  const D = require('../discutii');
  if (!D.stareLot().disponibil) throw new HttpError(503, 'Lipsește cheia ANTHROPIC_API_KEY pe server.');
  D.genereazaToate();
  log(req.user.id, null, 'discutii generate');
  res.json(D.stareLot());
});

// notificările pe telefon: cheile VAPID (dacă nu sunt în Render, le arătăm ca să fie copiate acolo)
router.get('/push', (_req, res) => {
  const P = require('../push');
  const k = P.chei();
  const { one } = require('../db');
  res.json({ sursa: k.sursa, publicKey: k.publicKey, privateKey: k.sursa === 'baza' ? k.privateKey : null, telefoane: one('SELECT COUNT(*) AS n FROM push_subs').n });
});

// chatul din aplicația pentru familii: mesajele raportate de copii
router.get('/raportari', (_req, res) => res.json({ raportari: require('../chat').raportari() }));
router.post('/raportari/:id', (req, res) => {
  const decizie = req.body?.decizie === 'opreste' ? 'opreste' : 'redeschide';
  if (!require('../chat').rezolva(Number(req.params.id), decizie)) throw new HttpError(404, 'Raportarea nu mai este deschisă.');
  log(req.user.id, null, 'raportare chat rezolvată', { id: Number(req.params.id), decizie });
  res.json({ ok: true });
});

// întrebări raportate ca greșite (butonul 🚩 din jocuri)
const RI = () => require('../raport-intrebari');
router.get('/intrebari-raportate', (req, res) => {
  const stare = ['noua', 'rezolvata', 'ignorata'].includes(req.query.stare) ? req.query.stare : 'noua';
  res.json({ intrebari: RI().lista(stare), noi: RI().numarNoi() });
});
router.get('/intrebari-raportate/numar', (_req, res) => res.json({ noi: RI().numarNoi() }));
router.post('/intrebari-raportate/:id', (req, res) => {
  RI().schimbaStare(Number(req.params.id), req.body?.stare);
  log(req.user.id, null, 'întrebare raportată verificată', { id: Number(req.params.id), stare: req.body?.stare });
  res.json({ ok: true, noi: RI().numarNoi() });
});

// concursul național
const K = () => require('../concurs');
const concursul = (id) => {
  const c = one('SELECT * FROM concursuri WHERE id = ?', Number(id));
  if (!c) throw new HttpError(404, 'Nu am găsit ediția.');
  return c;
};
function dateConcurs(b) {
  const zi = (v, l) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v || ''))) throw new HttpError(400, `${l}: alegeți o dată.`);
    return v;
  };
  const ora = (v, l) => {
    const t = Date.parse(String(v || ''));
    if (!t) throw new HttpError(400, `${l}: alegeți data și ora.`);
    return new Date(t).toISOString();
  };
  const d = {
    nume: str(b?.nume, 'Numele ediției', { required: true, max: 100 }),
    calif_start: zi(b?.calif_start, 'Începutul calificării'),
    calif_end: zi(b?.calif_end, 'Sfârșitul calificării'),
    semi_at: ora(b?.semi_at, 'Semifinala'),
    finala_at: ora(b?.finala_at, 'Finala'),
    regulament: str(b?.regulament, 'Regulamentul', { required: false, max: 5000 }) || null,
  };
  if (d.calif_end < d.calif_start) throw new HttpError(400, 'Calificarea se termină înainte să înceapă.');
  if (d.semi_at.slice(0, 10) <= d.calif_end) throw new HttpError(400, 'Semifinala trebuie să fie după calificare.');
  if (d.finala_at <= d.semi_at) throw new HttpError(400, 'Finala trebuie să fie după semifinală.');
  return d;
}
router.get('/concursuri', (_req, res) => res.json({ concursuri: K().lista() }));
router.post('/concursuri', (req, res) => {
  const d = dateConcurs(req.body);
  const id = Number(run('INSERT INTO concursuri (nume, calif_start, calif_end, semi_at, finala_at, regulament) VALUES (?, ?, ?, ?, ?, ?)', d.nume, d.calif_start, d.calif_end, d.semi_at, d.finala_at, d.regulament).lastInsertRowid);
  log(req.user.id, null, 'concurs creat', { id, nume: d.nume });
  res.status(201).json({ id });
});
router.put('/concursuri/:id', (req, res) => {
  const c = concursul(req.params.id);
  const d = dateConcurs(req.body);
  run('UPDATE concursuri SET nume = ?, calif_start = ?, calif_end = ?, semi_at = ?, finala_at = ?, regulament = ? WHERE id = ?', d.nume, d.calif_start, d.calif_end, d.semi_at, d.finala_at, d.regulament, c.id);
  res.json({ ok: true });
});
router.get('/concursuri/:id/clasament', (req, res) => {
  const c = concursul(req.params.id);
  const f = ['calificare', 'semifinala', 'finala'].includes(req.query.faza) ? req.query.faza : 'calificare';
  const g = Math.min(4, Math.max(1, Number(req.query.grade) || 1));
  res.json({ clasament: K().clasamentAdmin(c, f, g), faza: f, grade: g });
});
router.post('/concursuri/:id/descalifica', (req, res) => {
  const c = concursul(req.params.id);
  run('UPDATE concurs_inscrieri SET descalificat = ? WHERE concurs_id = ? AND student_id = ?', req.body?.descalificat ? 1 : 0, c.id, Number(req.body?.student_id));
  log(req.user.id, null, 'concurs descalificare', { concurs: c.id, student: Number(req.body?.student_id), descalificat: !!req.body?.descalificat });
  res.json({ ok: true });
});
router.post('/concursuri/:id/parteneri', (req, res) => {
  const c = concursul(req.params.id);
  const link = str(req.body?.link, 'Linkul', { required: false, max: 300 });
  const logo = str(req.body?.logo, 'Sigla', { required: false, max: 300 });
  for (const u of [link, logo]) if (u && !/^https:\/\//.test(u)) throw new HttpError(400, 'Linkurile trebuie să înceapă cu https://');
  run('INSERT INTO concurs_parteneri (concurs_id, nume, premiu, link, logo) VALUES (?, ?, ?, ?, ?)', c.id, str(req.body?.nume, 'Numele partenerului', { required: true, max: 100 }), str(req.body?.premiu, 'Premiul', { required: false, max: 300 }) || null, link || null, logo || null);
  res.status(201).json({ ok: true });
});
router.post('/concursuri/:id/parteneri/:pid/sterge', (req, res) => {
  const c = concursul(req.params.id);
  run('DELETE FROM concurs_parteneri WHERE id = ? AND concurs_id = ?', Number(req.params.pid), c.id);
  res.json({ ok: true });
});
router.get('/concursuri/:id/export', (req, res) => {
  const c = concursul(req.params.id);
  res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="concurs-${c.id}-castigatori.csv"` });
  res.send(K().exportCsv(c));
});

module.exports = router;
