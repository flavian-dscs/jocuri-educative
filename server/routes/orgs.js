'use strict';
// Portalul școlii: director (admin pe școală) și profesori.
const express = require('express');
const { one, all, run, log } = require('../db');
const {
  HttpError,
  requireUser,
  orgRole,
  requireOrgAdmin,
  requireOrgMember,
  classRights,
  hashPassword,
  tempPassword,
} = require('../auth');
const { licenseState, className, homeroomTitle, currentSchoolYear, withProgress } = require('../domain');
const { usage, orgCounts } = require('../stats');
const { addMember } = require('../members');
const { str, int, oneOf, email, bool } = require('../validate');

const router = express.Router();
const ROLURI_MEMBRI = ['director', 'profesor', 'secretariat', 'contabilitate', 'proiect'];
router.use(requireUser);

function getOrg(id) {
  const org = one('SELECT * FROM organizations WHERE id = ?', Number(id));
  if (!org) throw new HttpError(404, 'Școala nu există.');
  return org;
}

function cifreGradinita(orgId) {
  try {
    return one(`SELECT (SELECT COUNT(*) FROM gr_copii WHERE org_id = ? AND activ = 1) AS copii,
                       (SELECT COUNT(*) FROM gr_grupe WHERE org_id = ? AND activ = 1) AS grupe,
                       (SELECT COUNT(*) FROM org_members WHERE org_id = ? AND active = 1 AND role = 'profesor') AS educatoare`, orgId, orgId, orgId);
  } catch {
    return { copii: 0, grupe: 0, educatoare: 0 }; // tabelele grădiniței nu sunt încă făcute
  }
}

function classRow(c, user) {
  return { ...c, name: className(c), homeroom_title: homeroomTitle(c.grade), rights: classRights(user, c) };
}

// ---------- Informații despre școală ----------
router.get('/:orgId', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgMember(req.user, org.id, { personal: true });
  res.json({
    org,
    role: orgRole(req.user, org.id),
    license: licenseState(org.id),
    counts: orgCounts(org.id),
    // 🗂️ grădinițele folosesc biroul școlii: panoul arată copiii și grupele lor, nu elevi și clase
    gradinita: org.type === 'gradinita' ? cifreGradinita(org.id) : undefined,
    schoolYear: currentSchoolYear(),
  });
});

// ---------- 🧸 Grădinițele-structură (server/structuri.js): le văd directorul, secretariatul și contabilitatea; le leagă directorul ----------
function structuriScoala(req) {
  const org = getOrg(req.params.orgId);
  const role = orgRole(req.user, org.id);
  if (!['superadmin', ...require('../structuri').ROLURI_SCOALA].includes(role)) throw new HttpError(403, 'Grădinițele-structură le văd directorul, secretariatul și contabilitatea școlii.');
  if (org.type !== 'scoala') throw new HttpError(400, 'Doar o școală are grădinițe-structură.');
  return { org, role };
}
router.get('/:orgId/structuri', (req, res) => {
  const { org, role } = structuriScoala(req);
  const ST = require('../structuri');
  const structuri = ST.structurileScolii(org.id);
  const deschis = require('../produse').pornit('gradinita') || !!org.demo || role === 'superadmin';
  res.json({ deschis, structuri: deschis ? structuri : [], poate_lega: ['director', 'superadmin'].includes(role) });
});
router.post('/:orgId/structuri', (req, res) => {
  const { org, role } = structuriScoala(req);
  if (!['director', 'superadmin'].includes(role)) throw new HttpError(403, 'Grădinița o leagă directorul școlii.');
  if (!require('../produse').pornit('gradinita') && !org.demo && role !== 'superadmin') throw new HttpError(403, 'Portalul grădiniței nu este deschis încă.');
  res.status(201).json({ gradinita: require('../structuri').leaga(req.user, org, req.body?.cod) });
});
router.delete('/:orgId/structuri/:gradinitaId', (req, res) => {
  const { org, role } = structuriScoala(req);
  if (!['director', 'superadmin'].includes(role)) throw new HttpError(403, 'Legătura o desface directorul școlii.');
  const ST = require('../structuri');
  const gid = Number(req.params.gradinitaId);
  if (ST.scoalaDe(gid)?.id !== org.id) throw new HttpError(404, 'Grădinița nu este legată de această școală.');
  res.json(ST.desface(req.user, gid));
});

/** Setările școlii (doar directorul): ex. dacă elevii văd seriile colegilor la provocarea zilei. */
router.put('/:orgId/setari', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgAdmin(req.user, org.id);
  const b = req.body || {};
  if (b.zi_clasament !== undefined) {
    run('UPDATE organizations SET zi_clasament = ? WHERE id = ?', b.zi_clasament ? 1 : 0, org.id);
    log(req.user.id, org.id, 'setări școală', { 'seriile colegilor la provocarea zilei': b.zi_clasament ? 'se văd' : 'nu se văd' });
  }
  if (b.sarbatori_religioase !== undefined) {
    run('UPDATE organizations SET sarbatori_religioase = ? WHERE id = ?', b.sarbatori_religioase ? 1 : 0, org.id);
    log(req.user.id, org.id, 'setări școală', { 'sărbătorile religioase și poveștile din Biblie': b.sarbatori_religioase ? 'se văd' : 'nu se văd' });
  }
  if (b.vacanta_mobila !== undefined) {
    const optiuni = require('../calendar').ANI.flatMap((a) => a.mobila);
    const v = b.vacanta_mobila || null;
    if (v && !optiuni.includes(v)) throw new HttpError(400, 'Alegeți una dintre săptămânile propuse pentru vacanța intersemestrială.');
    run('UPDATE organizations SET vacanta_mobila = ? WHERE id = ?', v, org.id);
    log(req.user.id, org.id, 'setări școală', { 'vacanța intersemestrială': v || 'nealeasă' });
  }
  res.json({ org: one('SELECT * FROM organizations WHERE id = ?', org.id) });
});

/** Calendarul școlar pentru școală: ce e azi, modulul, săptămâna și următoarea vacanță. */
router.get('/:orgId/calendar', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgMember(req.user, org.id, { personal: true });
  const C = require('../calendar');
  res.json({ ...C.rezumat(require('./zi').ziRo(), org.vacanta_mobila || null), poateAlege: ['director', 'superadmin'].includes(orgRole(req.user, org.id)) });
});

router.get('/:orgId/usage', (req, res) => {
  const org = getOrg(req.params.orgId);
  // directorul vede tot; secretariatul și contabilitatea văd rapoartele, fără nume de elevi
  const personal = ['secretariat', 'contabilitate'].includes(orgRole(req.user, org.id));
  if (!personal) requireOrgAdmin(req.user, org.id);
  const days = int(req.query.days ?? 30, 'Zile', { min: 7, max: 365 });
  const topClasses = all(
    `SELECT c.id, c.grade, c.letter, COUNT(gs.id) AS sessions FROM classes c
     JOIN game_sessions gs ON gs.class_id = c.id AND gs.started_at >= datetime('now', ?)
     WHERE c.org_id = ? GROUP BY c.id ORDER BY sessions DESC LIMIT 10`,
    `-${days} days`,
    org.id,
  ).map((c) => ({ ...c, name: className(c) }));
  const topTeachers = all(
    `SELECT u.id, u.name, COUNT(gs.id) AS sessions FROM users u
     JOIN game_sessions gs ON gs.user_id = u.id AND gs.org_id = ? AND gs.started_at >= datetime('now', ?)
     GROUP BY u.id ORDER BY sessions DESC LIMIT 10`,
    org.id,
    `-${days} days`,
  );
  const topStudents = all(
    `SELECT s.id, s.first_name, s.last_name, s.gender, s.xp, s.coins, c.grade, c.letter FROM students s
     LEFT JOIN classes c ON c.id = s.class_id WHERE s.org_id = ? AND s.active = 1 ORDER BY s.xp DESC LIMIT 10`,
    org.id,
  ).map((s) => ({ ...withProgress(s), class_name: s.grade == null ? null : className(s) }));
  res.json({ usage: usage(org.id, days), topClasses, topTeachers, topStudents: personal ? [] : topStudents });
});

// ---------- Profesori ----------
router.get('/:orgId/members', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgMember(req.user, org.id, { personal: true });
  // directorul și secretariatul văd datele de contact; ceilalți doar numele colegilor
  const admin = ['superadmin', 'director', 'secretariat'].includes(orgRole(req.user, org.id));
  const members = all(
    `SELECT u.id, u.name, u.email, u.phone, u.last_login_at, u.must_change_password, m.role, m.active,
       (SELECT COUNT(*) FROM classes c WHERE c.homeroom_user_id = u.id AND c.org_id = m.org_id AND c.active = 1) AS homeroom_classes,
       (SELECT COUNT(*) FROM class_teachers ct JOIN classes c ON c.id = ct.class_id
          WHERE ct.user_id = u.id AND c.org_id = m.org_id AND c.active = 1) AS teaching_classes
     FROM org_members m JOIN users u ON u.id = m.user_id
     WHERE m.org_id = ? AND (m.active = 1 OR ?) ORDER BY m.active DESC, m.role, u.name`,
    org.id,
    admin ? 1 : 0,
  );
  // profesorii obișnuiți văd doar numele colegilor (pentru alocarea pe clase)
  res.json({
    members: admin ? members : members.map(({ id, name, role, active }) => ({ id, name, role, active })),
  });
});

router.post('/:orgId/members', async (req, res) => {
  const org = getOrg(req.params.orgId);
  const role = oneOf(req.body?.role || 'profesor', 'Rol', ROLURI_MEMBRI);
  // personalul de proiect (PRIMII) îl poate adăuga și coordonatorul de grant; restul conturilor, doar directorul
  if (!(role === 'proiect' && require('./primii').poateConduce(req.user, org.id))) requireOrgAdmin(req.user, org.id);
  const { user, tempPassword: pw } = addMember({
    orgId: org.id,
    name: str(req.body?.name, 'Nume', { max: 100 }),
    email: email(req.body?.email),
    role,
    actorId: req.user.id,
    // doar administratorul platformei poate adăuga un cont existent, și doar când confirmă explicit
    allowExisting: !!req.user.is_superadmin && req.body?.foloseste_contul === true,
  });
  const invitatie = pw ? await require('../resetare').invita(req, user, { scoala: org.name, rol: role, deCine: req.user.name }) : false;
  res.status(201).json({ member: { id: user.id, name: user.name, email: user.email, role }, tempPassword: pw, invitatie });
});

router.put('/:orgId/members/:userId', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgAdmin(req.user, org.id);
  const userId = Number(req.params.userId);
  const m = one('SELECT * FROM org_members WHERE org_id = ? AND user_id = ?', org.id, userId);
  if (!m) throw new HttpError(404, 'Persoana nu face parte din școală.');
  const body = req.body || {};
  const role = 'role' in body ? oneOf(body.role, 'Rol', ROLURI_MEMBRI) : m.role;
  const active = 'active' in body ? (bool(body.active) ? 1 : 0) : m.active;
  const losesDirector = m.role === 'director' && m.active && (role !== 'director' || !active);
  if (losesDirector) {
    const directors = one(
      "SELECT COUNT(*) AS n FROM org_members WHERE org_id = ? AND role = 'director' AND active = 1",
      org.id,
    ).n;
    if (directors <= 1) throw new HttpError(400, 'Școala trebuie să aibă cel puțin un director activ.');
  }
  run('UPDATE org_members SET role = ?, active = ? WHERE org_id = ? AND user_id = ?', role, active, org.id, userId);
  if (!active || !['director', 'profesor'].includes(role)) {
    // un profesor scos din școală (sau trecut la secretariat, contabilitate, proiect) nu mai e diriginte și nu mai predă la clasele ei
    run('UPDATE classes SET homeroom_user_id = NULL WHERE org_id = ? AND homeroom_user_id = ?', org.id, userId);
    run('DELETE FROM class_teachers WHERE user_id = ? AND class_id IN (SELECT id FROM classes WHERE org_id = ?)', userId, org.id);
  }
  const u = one('SELECT name FROM users WHERE id = ?', userId);
  log(req.user.id, org.id, active ? 'rol modificat' : 'profesor dezactivat', { user: u?.name, role });
  res.json({ ok: true });
});

router.post('/:orgId/members/:userId/reset-password', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgAdmin(req.user, org.id);
  const userId = Number(req.params.userId);
  const target = one(
    `SELECT u.* FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.user_id = ?`,
    org.id,
    userId,
  );
  if (!target) throw new HttpError(404, 'Persoana nu face parte din școală.');
  if (target.is_superadmin && !req.user.is_superadmin) throw new HttpError(403, 'Nu puteți reseta parola acestui cont.');
  // parola e a contului, nu a școlii: dacă persoana e și în altă școală, o resetează doar ea („Am uitat parola”)
  const altaScoala = one('SELECT 1 AS da FROM org_members WHERE user_id = ? AND org_id != ? LIMIT 1', userId, org.id);
  if (altaScoala && !req.user.is_superadmin) {
    throw new HttpError(403, 'Contul acestei persoane este folosit și la altă școală, așa că parola nu se poate reseta de aici. Persoana își poate alege o parolă nouă din „Am uitat parola”, de pe pagina de autentificare.');
  }
  const pw = tempPassword();
  run('UPDATE users SET password_hash = ?, must_change_password = 1 WHERE id = ?', hashPassword(pw), userId);
  run('DELETE FROM sessions WHERE user_id = ?', userId);
  log(req.user.id, org.id, 'parolă resetată', { user: target.name });
  res.json({ tempPassword: pw });
});

// ---------- Clase ----------
router.get('/:orgId/classes', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgMember(req.user, org.id);
  const rows = all(
    `SELECT c.*, u.name AS homeroom_name,
       (SELECT COUNT(*) FROM students s WHERE s.class_id = c.id AND s.active = 1) AS students,
       (SELECT COUNT(*) FROM class_teachers ct WHERE ct.class_id = c.id) AS teachers,
       (SELECT MAX(started_at) FROM game_sessions gs WHERE gs.class_id = c.id) AS last_played_at,
       (c.homeroom_user_id = ? OR EXISTS (SELECT 1 FROM class_teachers ct WHERE ct.class_id = c.id AND ct.user_id = ?)) AS is_mine
     FROM classes c LEFT JOIN users u ON u.id = c.homeroom_user_id
     WHERE c.org_id = ? AND c.active = 1 ORDER BY c.grade, c.letter`,
    req.user.id,
    req.user.id,
    org.id,
  ).map((c) => classRow({ ...c, is_mine: !!c.is_mine }, req.user));
  // ?mine=1: doar clasele la care sunt diriginte/învățător sau la care predau
  const mine = req.query.mine === '1';
  res.json({ classes: rows.filter((c) => c.rights.access && (!mine || c.is_mine)) });
});

router.post('/:orgId/classes', (req, res) => {
  const org = getOrg(req.params.orgId);
  // în perioada gratuită, și al doilea învățător își face singur clasa (el e învățătorul ei)
  const invatatorGratuit = org.gratuit_la && orgRole(req.user, org.id) === 'profesor';
  if (!invatatorGratuit) requireOrgAdmin(req.user, org.id);
  const body = req.body || {};
  const grade = int(body.grade, 'Clasa', { min: 0, max: 12 });
  const letter = (str(body.letter, 'Litera', { required: false, max: 10 }) || '').toUpperCase();
  const schoolYear = str(body.school_year || currentSchoolYear(), 'An școlar', { max: 9 });
  const homeroom = invatatorGratuit ? req.user.id : body.homeroom_user_id ? Number(body.homeroom_user_id) : null;
  if (homeroom && !one("SELECT 1 AS x FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1 AND role IN ('director','profesor')", org.id, homeroom)) {
    throw new HttpError(400, `${homeroomTitle(grade)}ul ales nu face parte din școală.`);
  }
  if (one('SELECT 1 AS x FROM classes WHERE org_id = ? AND grade = ? AND letter = ? AND school_year = ? AND active = 1', org.id, grade, letter, schoolYear)) {
    throw new HttpError(409, `${className({ grade, letter })} există deja în anul școlar ${schoolYear}.`);
  }
  const r = run(
    'INSERT INTO classes (org_id, grade, letter, school_year, homeroom_user_id) VALUES (?, ?, ?, ?, ?)',
    org.id,
    grade,
    letter,
    schoolYear,
    homeroom,
  );
  log(req.user.id, org.id, 'clasă creată', { clasa: className({ grade, letter }), an: schoolYear });
  res.status(201).json({ class: classRow(one('SELECT * FROM classes WHERE id = ?', Number(r.lastInsertRowid)), req.user) });
});

// ---------- Elevi (toată școala) ----------
router.get('/:orgId/students', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgAdmin(req.user, org.id);
  const q = `%${String(req.query.q || '').trim()}%`;
  const rows = all(
    `SELECT s.*, c.grade, c.letter FROM students s LEFT JOIN classes c ON c.id = s.class_id
     WHERE s.org_id = ? AND s.active = 1 AND (s.first_name || ' ' || s.last_name LIKE ? OR s.username LIKE ?)
     ORDER BY c.grade, c.letter, s.last_name, s.first_name LIMIT 2000`,
    org.id,
    q,
    q,
  ).map((s) => ({ ...withProgress(s), class_name: s.grade == null ? 'Fără clasă' : className(s) }));
  res.json({ students: rows });
});

// ---------- Jurnal ----------
router.get('/:orgId/activity', (req, res) => {
  const org = getOrg(req.params.orgId);
  requireOrgAdmin(req.user, org.id);
  const rows = all(
    `SELECT a.*, u.name AS user_name FROM activity_log a LEFT JOIN users u ON u.id = a.user_id
     WHERE a.org_id = ? ORDER BY a.id DESC LIMIT 200`,
    org.id,
  );
  res.json({ activity: rows });
});

module.exports = router;
