'use strict';
const express = require('express');
const { one, run, log } = require('../db');
const {
  HttpError,
  verifyPassword,
  hashPassword,
  validatePassword,
  createSession,
  destroySession,
  userOrgs,
} = require('../auth');
const { str } = require('../validate');

const router = express.Router();

// Limitare simplă a încercărilor de autentificare (10 greșeli / 15 minute / email+IP).
const attempts = new Map();
function tooMany(key) {
  const now = Date.now();
  const a = attempts.get(key);
  if (!a || now - a.first > 15 * 60e3) return false;
  return a.count >= 10;
}
function failed(key) {
  const now = Date.now();
  const a = attempts.get(key);
  if (!a || now - a.first > 15 * 60e3) attempts.set(key, { first: now, count: 1 });
  else a.count++;
}
// fiecare intrare se șterge singură după ce i-au trecut cele 15 minute (oricum nu mai contează);
// cele încă valabile rămân, ca limita să nu poată fi „resetată” umplând memoria cu alte emailuri
function curataIncercari(now = Date.now()) {
  for (const [k, a] of attempts) if (now - a.first > 15 * 60e3) attempts.delete(k);
}
setInterval(curataIncercari, 60e3).unref();

function publicUser(u) {
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    phone: u.phone,
    is_superadmin: !!u.is_superadmin,
    must_change_password: !!u.must_change_password,
    active: !!u.active,
    last_login_at: u.last_login_at,
    created_at: u.created_at,
    acord: !!u.acord_la,
    limba: u.limba || null, // 🌐 limba aplicației (null: cea a dispozitivului)
  };
}

router.post('/login', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const key = `${email.slice(0, 254)}|${req.ip}`;
  if (tooMany(key)) throw new HttpError(429, 'Prea multe încercări greșite. Încercați din nou peste 15 minute.');
  const user = one('SELECT * FROM users WHERE email = ?', email);
  if (!user || !verifyPassword(password, user.password_hash)) {
    failed(key);
    throw new HttpError(401, 'Email sau parolă greșită.');
  }
  if (!user.active) throw new HttpError(403, 'Contul este dezactivat. Contactați administratorul.');
  attempts.delete(key);
  createSession(res, user.id);
  log(user.id, null, 'autentificare');
  res.json({ user: publicUser(user), orgs: userOrgs(user) });
});

router.post('/logout', (req, res) => {
  destroySession(req, res);
  res.json({ ok: true });
});

router.get('/me', (req, res) => {
  if (!req.user) return res.json({ user: null, orgs: [] });
  // 🧸 grădinița-structură: id-ul școlii coordonatoare, unde educatoarele își trec pontajul
  const orgs = userOrgs(req.user).map((o) => (o.type === 'gradinita' ? { ...o, scoala_coord: require('../structuri').scoalaDe(o.id)?.id || null } : o));
  res.json({ user: publicUser(req.user), orgs });
});

router.post('/password', (req, res) => {
  if (!req.user) throw new HttpError(401, 'Trebuie să vă autentificați.');
  const { current, password } = req.body || {};
  if (!verifyPassword(String(current || ''), req.user.password_hash)) {
    throw new HttpError(400, 'Parola actuală nu este corectă.');
  }
  validatePassword(password);
  if (password === current) throw new HttpError(400, 'Alegeți o parolă diferită de cea actuală.');
  run('UPDATE users SET password_hash = ?, must_change_password = 0 WHERE id = ?', hashPassword(password), req.user.id);
  log(req.user.id, null, 'parolă schimbată');
  res.json({ ok: true });
});

router.put('/profile', (req, res) => {
  if (!req.user) throw new HttpError(401, 'Trebuie să vă autentificați.');
  const name = str(req.body?.name, 'Nume', { max: 100 });
  const phone = str(req.body?.phone, 'Telefon', { required: false, max: 30 });
  if (phone && !/^[+0-9 ()./-]{6,30}$/.test(phone)) throw new HttpError(400, 'Numărul de telefon poate avea doar cifre, spații și semnele + ( ) . / -.');
  run('UPDATE users SET name = ?, phone = ? WHERE id = ?', name, phone, req.user.id);
  res.json({ user: publicUser({ ...req.user, name, phone }) });
});

// 🌐 limba aplicației, ținută în cont (o găsește pe orice dispozitiv)
router.put('/limba', (req, res) => {
  if (!req.user) throw new HttpError(401, 'Trebuie să vă autentificați.');
  const limba = require('../limbi').limbaValida(req.body?.limba);
  run('UPDATE users SET limba = ? WHERE id = ?', limba, req.user.id);
  res.json({ ok: true, limba });
});

// ---------- Am uitat parola (link pe email) ----------
const R = () => require('../resetare');
router.post('/am-uitat', async (req, res) => {
  const key = `uitat|${req.ip}`;
  if (tooMany(key)) throw new HttpError(429, 'Prea multe cereri. Încercați din nou peste 15 minute.');
  failed(key);
  await R().cere(req, 'profesor');
  res.json({ ok: true });
});
router.get('/resetare/:token', (req, res) => {
  const c = R().verifica('profesor', req.params.token);
  if (!c) throw new HttpError(400, 'Linkul nu mai este valabil. Cereți unul nou cu „Am uitat parola”.');
  res.json(c);
});
router.post('/resetare', (req, res) => {
  let user = R().foloseste('profesor', String(req.body?.token || ''), req.body?.password);
  if (!user.active) throw new HttpError(403, 'Contul este dezactivat. Contactați administratorul.');
  if (req.body?.acord) run("UPDATE users SET acord_la = datetime('now') WHERE id = ? AND acord_la IS NULL", user.id);
  user = one('SELECT * FROM users WHERE id = ?', user.id);
  createSession(res, user.id);
  res.json({ user: publicUser(user), orgs: userOrgs(user) });
});
// acordul cu Termenii și Politica de confidențialitate, dat la prima autentificare
router.post('/acord', (req, res) => {
  if (!req.user) throw new HttpError(401, 'Trebuie să vă autentificați.');
  run("UPDATE users SET acord_la = datetime('now') WHERE id = ? AND acord_la IS NULL", req.user.id);
  res.json({ ok: true });
});

module.exports = { router, publicUser };
