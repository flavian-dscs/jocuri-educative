'use strict';
// Parole, sesiuni de autentificare și verificarea drepturilor.
const crypto = require('node:crypto');
const { one, all, run } = require('./db');

const SESSION_DAYS = 14;
const COOKIE = 'je_sesiune';

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ---------- Parole ----------
function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

function verifyPassword(password, stored) {
  const [scheme, saltHex, hashHex] = String(stored).split('$');
  if (scheme !== 'scrypt' || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), expected.length);
  return crypto.timingSafeEqual(expected, actual);
}

/** Parolă temporară ușor de dictat: fără litere care se confundă (l, 1, O, 0). */
function tempPassword() {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(10);
  let out = '';
  for (const b of bytes) out += chars[b % chars.length];
  return `${out.slice(0, 5)}-${out.slice(5)}`;
}

function validatePassword(pw) {
  if (typeof pw !== 'string' || pw.length < 8) throw new HttpError(400, 'Parola trebuie să aibă cel puțin 8 caractere.');
}

// ---------- Sesiuni ----------
/** `demoAdmin`: sesiune în școala demo, deschisă de acest administrator al platformei (routes/demo.js); ține 12 ore. */
function createSession(res, userId, { demoAdmin = null } = {}) {
  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + (demoAdmin ? 0.5 : SESSION_DAYS) * 864e5);
  run('INSERT INTO sessions (token, user_id, expires_at, demo_admin) VALUES (?, ?, ?, ?)', token, userId, expires.toISOString(), demoAdmin);
  run("UPDATE users SET last_login_at = datetime('now') WHERE id = ?", userId);
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.COOKIE_SECURE === '1',
    expires,
    path: '/',
  });
}

function destroySession(req, res) {
  const token = req.cookies?.[COOKIE];
  if (token) run('DELETE FROM sessions WHERE token = ?', token);
  res.clearCookie(COOKIE, { path: '/' });
}

/** Middleware: încarcă utilizatorul logat în req.user (sau null). */
function loadUser(req, _res, next) {
  req.user = null;
  req.demoAdmin = null;
  const token = req.cookies?.[COOKIE];
  if (token) {
    const user = one(
      `SELECT u.*, s.demo_admin AS sesiune_demo_admin FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token = ? AND s.expires_at > ? AND u.active = 1`,
      token,
      new Date().toISOString(),
    );
    if (user) {
      req.demoAdmin = user.sesiune_demo_admin ?? null;
      delete user.sesiune_demo_admin;
      req.user = user;
    }
  }
  next();
}

function requireUser(req, _res, next) {
  if (!req.user) throw new HttpError(401, 'Trebuie să vă autentificați.');
  if (req.user.must_change_password && !req.allowPasswordChange) {
    throw new HttpError(403, 'Schimbați parola temporară înainte de a continua.');
  }
  next();
}

function requireSuperadmin(req, _res, next) {
  if (!req.user?.is_superadmin) throw new HttpError(403, 'Doar administratorii platformei au acces aici.');
  next();
}

// ---------- Drepturi ----------
/** Rolul utilizatorului în școală: 'superadmin' | 'director' | 'profesor' | null. */
function orgRole(user, orgId) {
  if (!user) return null;
  if (user.is_superadmin) return 'superadmin';
  const m = one('SELECT role FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1', orgId, user.id);
  return m ? m.role : null;
}

function isOrgAdmin(user, orgId) {
  const role = orgRole(user, orgId);
  return role === 'superadmin' || role === 'director';
}

function requireOrgAdmin(user, orgId) {
  if (!isOrgAdmin(user, orgId)) throw new HttpError(403, 'Doar directorul școlii are acces aici.');
}

/** Personalul fără acces la clase, elevi, jocuri și lecții: vede doar biroul școlii, pontajul și documentele. */
const ROLURI_PERSONAL = ['secretariat', 'contabilitate', 'proiect'];
const ePersonal = (user, orgId) => ROLURI_PERSONAL.includes(orgRole(user, orgId));
/** Contul are doar roluri de personal (în nicio școală nu e director sau profesor): nu vede jocuri, lecții, întrebări. */
function doarPersonal(user) {
  if (!user || user.is_superadmin) return false;
  const r = one(`SELECT SUM(role IN ('director','profesor')) AS didactic, COUNT(*) AS n FROM org_members WHERE user_id = ? AND active = 1`, user.id);
  return r.n > 0 && !r.didactic;
}
// ce nu e pentru secretariat, contabilitate și personalul de proiect (clasele și elevii sunt deja oprite prin requireOrgMember)
const DOAR_DIDACTIC = /^\/(games|questions|comunitate|desene|album|teme|saptamana|zi|diplome|harta|adeverinta|invitatii|lectii|ir|sessions|students|concursuri|concurs|intrebari-raportate|jocuri-clasice|teste|plan)(\/|$)/;
function blocheazaPersonal(req, _res, next) {
  if (req.user && DOAR_DIDACTIC.test(req.path) && doarPersonal(req.user)) {
    throw new HttpError(403, 'Contul dumneavoastră are acces doar la biroul școlii, la pontaj și la documente.');
  }
  next();
}

/** Membru al școlii. Implicit doar personalul didactic (director, profesori); `{ personal: true }` lasă și personalul. */
function requireOrgMember(user, orgId, { personal = false } = {}) {
  const role = orgRole(user, orgId);
  if (!role) throw new HttpError(403, 'Nu faci parte din această școală.');
  if (!personal && ROLURI_PERSONAL.includes(role)) throw new HttpError(403, 'Contul dumneavoastră are acces doar la biroul școlii, la pontaj și la documente.');
}

/**
 * Drepturile pe o clasă:
 *  - manage: poate adăuga/modifica elevi și profesori (director, diriginte/învățător)
 *  - access: poate vedea elevii și porni jocuri (cei de mai sus + profesorii clasei)
 */
function classRights(user, cls) {
  if (!user || !cls) return { manage: false, access: false };
  const role = orgRole(user, cls.org_id);
  if (!role || ROLURI_PERSONAL.includes(role)) return { manage: false, access: false };
  if (role === 'superadmin' || role === 'director') return { manage: true, access: true };
  if (cls.homeroom_user_id === user.id) return { manage: true, access: true };
  const teaches = one('SELECT 1 AS x FROM class_teachers WHERE class_id = ? AND user_id = ?', cls.id, user.id);
  return { manage: false, access: !!teaches };
}

function getClassOr404(classId) {
  const cls = one('SELECT * FROM classes WHERE id = ?', Number(classId));
  if (!cls) throw new HttpError(404, 'Clasa nu există.');
  return cls;
}

function requireClassAccess(user, cls) {
  if (!classRights(user, cls).access) throw new HttpError(403, 'Nu aveți acces la această clasă.');
}

function requireClassManage(user, cls) {
  if (!classRights(user, cls).manage) {
    throw new HttpError(403, 'Doar directorul sau dirigintele/învățătorul clasei poate face asta.');
  }
}

function userOrgs(user) {
  if (!user) return [];
  return all(
    `SELECT o.id, o.name, o.city, o.type, o.privat, o.sarbatori_religioase, m.role FROM org_members m JOIN organizations o ON o.id = m.org_id
     WHERE m.user_id = ? AND m.active = 1 AND o.active = 1 ORDER BY o.name`,
    user.id,
  );
}

module.exports = {
  HttpError,
  hashPassword,
  verifyPassword,
  tempPassword,
  validatePassword,
  createSession,
  destroySession,
  loadUser,
  requireUser,
  requireSuperadmin,
  orgRole,
  ROLURI_PERSONAL,
  ePersonal,
  doarPersonal,
  blocheazaPersonal,
  isOrgAdmin,
  requireOrgAdmin,
  requireOrgMember,
  classRights,
  getClassOr404,
  requireClassAccess,
  requireClassManage,
  userOrgs,
  COOKIE,
};
