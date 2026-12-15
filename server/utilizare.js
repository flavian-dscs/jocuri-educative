'use strict';
// Timpul petrecut de profesori în platformă. Se numără doar timpul ACTIV: browserul trimite secundele în care
// ecranul a fost atins (sau s-a apăsat o tastă) în ultimele 3 minute. Fără atingere 3 minute, contorul stă
// (contul rămâne deschis) și pornește din nou la următoarea atingere.
//  - oricine are cont de profesor: POST /api/activitate
//  - administratorul platformei: /api/platform/utilizare (pe școli) și /api/platform/utilizare/:orgId (pe utilizatori)
const express = require('express');
const { db, one, all, run } = require('./db');
const { HttpError, requireUser, requireSuperadmin, orgRole } = require('./auth');
const { int } = require('./validate');

db.exec(`CREATE TABLE IF NOT EXISTS utilizare_zilnica (
  user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  org_id   INTEGER NOT NULL DEFAULT 0,
  zi       TEXT NOT NULL,
  secunde  INTEGER NOT NULL DEFAULT 0,
  prima    TEXT NOT NULL DEFAULT (datetime('now')),
  ultima   TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, org_id, zi)
);
CREATE INDEX IF NOT EXISTS utilizare_org_zi ON utilizare_zilnica (org_id, zi);`);

/** Ziua în România (nu UTC), ca o oră de seară să nu treacă pe ziua următoare. */
const ziRo = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest' }).format(d);
const ziInUrma = (n) => ziRo(new Date(Date.now() - n * 864e5));

// Ultima trimitere a fiecărui utilizator: din mai multe file deschise deodată nu se adună mai mult decât timpul real.
const ultimaTrimitere = new Map();
const MAX_PE_TRIMITERE = 15 * 60; // după o pană de internet, browserul trimite tot ce a strâns

/** Adaugă secundele active (plafonate la timpul real trecut de la trimiterea anterioară). */
function adauga(userId, orgId, secunde, acum = Date.now()) {
  const ult = ultimaTrimitere.get(userId);
  let s = Math.min(secunde, MAX_PE_TRIMITERE);
  if (ult != null) s = Math.min(s, Math.round((acum - ult) / 1000) + 5);
  ultimaTrimitere.set(userId, acum);
  if (s <= 0) return 0;
  run(
    `INSERT INTO utilizare_zilnica (user_id, org_id, zi, secunde) VALUES (?, ?, ?, ?)
     ON CONFLICT(user_id, org_id, zi) DO UPDATE SET secunde = secunde + excluded.secunde, ultima = datetime('now')`,
    userId, orgId, ziRo(new Date(acum)), s,
  );
  return s;
}

const prof = express.Router();
prof.post('/activitate', requireUser, (req, res) => {
  if (req.user.is_superadmin) return res.json({ ok: true, numarat: 0 }); // doar profesorii și directorii
  const secunde = int(req.body?.secunde, 'secunde', { min: 0, max: 24 * 3600 });
  let orgId = Number(req.body?.org_id) || 0;
  if (orgId && !orgRole(req.user, orgId)) orgId = 0;
  if (!orgId) orgId = one('SELECT org_id FROM org_members WHERE user_id = ? AND active = 1 ORDER BY created_at LIMIT 1', req.user.id)?.org_id || 0;
  res.json({ ok: true, numarat: adauga(req.user.id, orgId, secunde) });
});

// ---------- rapoarte pentru administrator ----------
const admin = express.Router();
admin.use(requireUser, requireSuperadmin);

const perioada = (q) => int(q.zile ?? 30, 'zile', { min: 1, max: 366 });

admin.get('/utilizare', (req, res) => {
  const zile = perioada(req.query);
  const de = ziInUrma(zile - 1);
  const azi = ziRo();
  const sapt = ziInUrma(6);
  const scoli = all(
    `SELECT o.id, o.name, o.city, o.active,
       COALESCE(SUM(u.secunde), 0) AS secunde,
       COALESCE(SUM(CASE WHEN u.zi >= ? THEN u.secunde END), 0) AS secunde7,
       COALESCE(SUM(CASE WHEN u.zi = ? THEN u.secunde END), 0) AS secundeAzi,
       COUNT(DISTINCT u.user_id) AS utilizatori,
       COUNT(DISTINCT u.zi) AS zile_active,
       MAX(u.ultima) AS ultima,
       (SELECT COUNT(*) FROM org_members m WHERE m.org_id = o.id AND m.active = 1) AS membri
     FROM organizations o LEFT JOIN utilizare_zilnica u ON u.org_id = o.id AND u.zi >= ?
     WHERE o.type != 'familie'
     GROUP BY o.id ORDER BY secunde DESC, o.name`,
    sapt, azi, de,
  );
  res.json({ zile, scoli });
});

admin.get('/utilizare/:orgId', (req, res) => {
  const org = one('SELECT id, name, city, county FROM organizations WHERE id = ?', Number(req.params.orgId));
  if (!org) throw new HttpError(404, 'Școala nu există.');
  const zile = perioada(req.query);
  const de = ziInUrma(zile - 1);
  const azi = ziRo();
  const sapt = ziInUrma(6);
  const utilizatori = all(
    `SELECT us.id, us.name, us.email, m.role, m.active AS membru_activ, us.last_login_at,
       COALESCE(SUM(u.secunde), 0) AS secunde,
       COALESCE(SUM(CASE WHEN u.zi >= ? THEN u.secunde END), 0) AS secunde7,
       COALESCE(SUM(CASE WHEN u.zi = ? THEN u.secunde END), 0) AS secundeAzi,
       COUNT(DISTINCT u.zi) AS zile_active,
       MAX(u.ultima) AS ultima
     FROM org_members m JOIN users us ON us.id = m.user_id
     LEFT JOIN utilizare_zilnica u ON u.user_id = us.id AND u.org_id = m.org_id AND u.zi >= ?
     WHERE m.org_id = ?
     GROUP BY us.id ORDER BY secunde DESC, us.name`,
    sapt, azi, de, org.id,
  );
  const peZile = all('SELECT zi, SUM(secunde) AS secunde, COUNT(DISTINCT user_id) AS utilizatori FROM utilizare_zilnica WHERE org_id = ? AND zi >= ? GROUP BY zi ORDER BY zi', org.id, de);
  // toate zilele perioadei, și cele fără activitate (pentru grafic)
  const map = new Map(peZile.map((z) => [z.zi, z]));
  const zileToate = Array.from({ length: zile }, (_, i) => ziInUrma(zile - 1 - i)).map((zi) => ({ zi, secunde: map.get(zi)?.secunde || 0, utilizatori: map.get(zi)?.utilizatori || 0 }));
  res.json({ org, zile, utilizatori, peZile: zileToate });
});

admin.get('/utilizare/:orgId/utilizator/:userId', (req, res) => {
  const zile = perioada(req.query);
  const user = one('SELECT id, name, email FROM users WHERE id = ?', Number(req.params.userId));
  if (!user) throw new HttpError(404, 'Utilizatorul nu există.');
  const randuri = all('SELECT zi, secunde, prima, ultima FROM utilizare_zilnica WHERE user_id = ? AND org_id = ? AND zi >= ? ORDER BY zi DESC', user.id, Number(req.params.orgId), ziInUrma(zile - 1));
  res.json({ user, zile: randuri });
});

module.exports = { prof, admin, adauga, ziRo, _reset: () => ultimaTrimitere.clear() };
