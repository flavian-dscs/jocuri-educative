'use strict';
// ⏱️ Pontajul: fiecare om al școlii (profesori, personalul de proiect PRIMII, secretariat, contabilitate) își trece
// orele lucrate pe zile, cu activitatea. Directorul, secretariatul, contabilitatea și conducerea proiectului
// (coordonatorul, responsabilul financiar) văd pontajul tuturor și îl descarcă pentru Excel, pe luni.
const express = require('express');
const { one, all, run, log, db } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { str } = require('../validate');

db.exec(`CREATE TABLE IF NOT EXISTS pontaj (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  ore        REAL NOT NULL,
  activitate TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_pontaj ON pontaj(org_id, zi);`);

const router = express.Router();
router.use(requireUser);

const ZILE_INAPOI = 62; // se poate completa cu întârziere, cel mult două luni
const MAX_ORE_ZI = 16;
const azi = () => new Date().toISOString().slice(0, 10);
const lunaValida = (l) => (/^\d{4}-(0[1-9]|1[0-2])$/.test(String(l || '')) ? String(l) : azi().slice(0, 7));

/** Cine vede pontajul tuturor: directorul, secretariatul, contabilitatea, coordonatorul și responsabilul financiar PRIMII. */
function vedeTot(user, orgId) {
  if (['superadmin', 'director', 'secretariat', 'contabilitate'].includes(orgRole(user, orgId))) return true;
  return !!one("SELECT 1 AS x FROM primii_echipa WHERE org_id = ? AND user_id = ? AND rol IN ('coordonator', 'financiar')", orgId, user.id);
}
const intrari = (orgId, luna, userId = null) =>
  all(
    `SELECT p.id, p.user_id, p.zi, p.ore, p.activitate, u.name, m.role FROM pontaj p
       JOIN users u ON u.id = p.user_id LEFT JOIN org_members m ON m.org_id = p.org_id AND m.user_id = p.user_id
      WHERE p.org_id = ? AND substr(p.zi, 1, 7) = ? ${userId ? 'AND p.user_id = ?' : ''} ORDER BY u.name, p.zi, p.id`,
    ...[orgId, luna, ...(userId ? [userId] : [])],
  );

router.get('/orgs/:orgId/pontaj', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const luna = lunaValida(req.query.luna);
  const tot = vedeTot(req.user, orgId);
  const out = (r) => ({ id: r.id, zi: r.zi, ore: r.ore, activitate: r.activitate });
  let persoane = null;
  if (tot) {
    const pe = new Map();
    for (const r of intrari(orgId, luna)) {
      if (!pe.has(r.user_id)) pe.set(r.user_id, { id: r.user_id, nume: r.name, rol: r.role, ore: 0, zile: new Set(), intrari: [] });
      const p = pe.get(r.user_id);
      p.ore += r.ore;
      p.zile.add(r.zi);
      p.intrari.push(out(r));
    }
    persoane = [...pe.values()].map((p) => ({ ...p, zile: p.zile.size }));
  }
  res.json({ luna, azi: azi(), vede_tot: tot, eu: intrari(orgId, luna, req.user.id).map(out), persoane });
});

router.post('/orgs/:orgId/pontaj', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const b = req.body || {};
  const zi = String(b.zi || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(zi) || Number.isNaN(Date.parse(zi))) throw new HttpError(400, 'Alegeți ziua.');
  if (zi > azi()) throw new HttpError(400, 'Nu se pot ponta zilele care n-au venit încă.');
  if (Date.parse(azi()) - Date.parse(zi) > ZILE_INAPOI * 864e5) throw new HttpError(400, 'Se pot completa doar ultimele două luni.');
  const ore = Math.round(Number(String(b.ore).replace(',', '.')) * 4) / 4;
  if (!(ore >= 0.25 && ore <= 12)) throw new HttpError(400, 'Orele: între 0,25 și 12.');
  const activitate = str(b.activitate, 'Activitatea', { max: 200 });
  const deja = one('SELECT COALESCE(SUM(ore), 0) AS n FROM pontaj WHERE org_id = ? AND user_id = ? AND zi = ?', orgId, req.user.id, zi).n;
  if (deja + ore > MAX_ORE_ZI) throw new HttpError(400, `În ${zi} aveți deja ${deja} ore; o zi are cel mult ${MAX_ORE_ZI}.`);
  const r = run('INSERT INTO pontaj (org_id, user_id, zi, ore, activitate) VALUES (?, ?, ?, ?, ?)', orgId, req.user.id, zi, ore, activitate);
  log(req.user.id, orgId, 'pontaj', { zi, ore, activitate });
  res.status(201).json({ intrare: { id: Number(r.lastInsertRowid), zi, ore, activitate } });
});

router.delete('/orgs/:orgId/pontaj/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const p = one('SELECT * FROM pontaj WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!p) throw new HttpError(404, 'Rândul nu există.');
  if (p.user_id !== req.user.id) throw new HttpError(403, 'Puteți șterge doar orele trecute de dumneavoastră.');
  run('DELETE FROM pontaj WHERE id = ?', p.id);
  log(req.user.id, orgId, 'pontaj șters', { zi: p.zi, ore: p.ore });
  res.json({ ok: true });
});

const ROL_TEXT = { director: 'Director', profesor: 'Profesor', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };
router.get('/orgs/:orgId/pontaj.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  if (!vedeTot(req.user, orgId)) throw new HttpError(403, 'Pontajul tuturor îl descarcă directorul, secretariatul, contabilitatea și conducerea proiectului.');
  const luna = lunaValida(req.query.luna);
  const { csv } = require('../csv');
  const randuri = intrari(orgId, luna).map((r) => [r.name, ROL_TEXT[r.role] || '', r.zi, String(r.ore).replace('.', ','), r.activitate]);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="pontaj-${luna}.csv"`);
  res.send(csv([['Persoana', 'Rolul', 'Ziua', 'Ore', 'Activitatea'], ...randuri]));
});

module.exports = { router, vedeTot };
