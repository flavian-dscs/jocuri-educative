'use strict';
// 🗄️ Documentele biroului: personalul școlii (directorul, secretariatul, contabilitatea) încarcă documentele de birou
// pe categorii (state de plată, contracte, decizii, adrese și corespondență, altele) și pe luna la care se referă.
// Directorul și secretariatul pot adăuga categorii proprii ale școlii. Le văd toți cei din birou (nu și profesorii sau
// personalul de proiect, care au „📁 Documentele proiectului”). Fișierele se verifică la fel ca documentele PRIMII.
const express = require('express');
const { one, all, run, log, db } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole, isOrgAdmin } = require('../auth');
const { verificaFisier, trimiteDocument, TIPURI } = require('./primii');

db.exec(`CREATE TABLE IF NOT EXISTS birou_categorii (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS birou_documente (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  categorie  TEXT NOT NULL,
  luna       TEXT NOT NULL,
  titlu      TEXT NOT NULL,
  nume       TEXT NOT NULL,
  mime       TEXT NOT NULL,
  marime     INTEGER NOT NULL,
  continut   BLOB NOT NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  sters_la   TEXT
);
CREATE INDEX IF NOT EXISTS idx_birou_doc ON birou_documente(org_id, sters_la, luna);`);

const router = express.Router();
router.use(requireUser);

const CATEGORII = {
  state: 'State de plată',
  contracte: 'Contracte',
  decizii: 'Decizii',
  adrese: 'Adrese și corespondență',
  altele: 'Altele',
};
const MAX_SCOALA = 300 * 1024 * 1024;
const MAX_CATEGORII = 30;
const BIROU = ['superadmin', 'director', 'secretariat', 'contabilitate'];
const azi = () => new Date().toISOString().slice(0, 10);
const eLuna = (l) => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(l || ''));

/** Documentele biroului le văd directorul, secretariatul și contabilitatea școlii. */
function cereBiroul(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!BIROU.includes(orgRole(req.user, orgId))) throw new HttpError(403, 'Documentele biroului le văd directorul, secretariatul și contabilitatea.');
}
/** Categoriile proprii le adaugă (și le scot) directorul și secretariatul. */
const poateCategorii = (user, orgId) => ['superadmin', 'director', 'secretariat'].includes(orgRole(user, orgId));

/** Toate categoriile școlii: cele obișnuite, apoi cele proprii („c12”). */
function categorii(orgId) {
  const proprii = all('SELECT id, nume FROM birou_categorii WHERE org_id = ? ORDER BY nume COLLATE NOCASE', orgId);
  return [
    ...Object.entries(CATEGORII).map(([cheie, nume]) => ({ cheie, nume, proprie: false })),
    ...proprii.map((c) => ({ cheie: `c${c.id}`, nume: c.nume, proprie: true, id: c.id })),
  ];
}
const ocupat = (orgId) => one('SELECT COALESCE(SUM(marime), 0) AS n FROM birou_documente WHERE org_id = ? AND sters_la IS NULL', orgId).n;

router.get('/orgs/:orgId/birou/documente', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereBiroul(req, orgId);
  const cats = categorii(orgId);
  const categorie = cats.some((c) => c.cheie === req.query.categorie) ? String(req.query.categorie) : '';
  const luna = eLuna(req.query.luna) ? String(req.query.luna) : '';
  const numar = new Map(all('SELECT categorie, COUNT(*) AS n FROM birou_documente WHERE org_id = ? AND sters_la IS NULL GROUP BY categorie', orgId).map((r) => [r.categorie, r.n]));
  const docs = all(
    `SELECT d.id, d.categorie, d.luna, d.titlu, d.nume, d.marime, d.created_at, d.created_by, u.name AS de_la FROM birou_documente d
       LEFT JOIN users u ON u.id = d.created_by
      WHERE d.org_id = ? AND d.sters_la IS NULL ${categorie ? 'AND d.categorie = ?' : ''} ${luna ? 'AND d.luna = ?' : ''}
      ORDER BY d.luna DESC, d.id DESC`,
    ...[orgId, ...(categorie ? [categorie] : []), ...(luna ? [luna] : [])],
  );
  const director = isOrgAdmin(req.user, orgId);
  const pc = poateCategorii(req.user, orgId);
  res.json({
    categorii: cats.map((c) => ({ ...c, documente: numar.get(c.cheie) || 0, poate_sterge: c.proprie && pc && !numar.get(c.cheie) })),
    luni: all('SELECT DISTINCT luna FROM birou_documente WHERE org_id = ? AND sters_la IS NULL ORDER BY luna DESC', orgId).map((r) => r.luna),
    filtru: { categorie, luna },
    luna_curenta: azi().slice(0, 7),
    extensii: Object.keys(TIPURI),
    ocupat: ocupat(orgId),
    limita: MAX_SCOALA,
    poate_categorii: pc,
    documente: docs.map((d) => ({
      id: d.id, categorie: d.categorie, luna: d.luna, titlu: d.titlu, nume: d.nume, marime: d.marime, created_at: d.created_at, de_la: d.de_la || null,
      poate_sterge: director || d.created_by === req.user.id,
    })),
  });
});

router.post('/orgs/:orgId/birou/documente', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereBiroul(req, orgId);
  const buf = Buffer.isBuffer(req.body) ? req.body : null;
  const { nume, mime } = verificaFisier(buf, req.query.nume);
  const categorie = String(req.query.categorie || '');
  if (!categorii(orgId).some((c) => c.cheie === categorie)) throw new HttpError(400, 'Alegeți categoria documentului.');
  const luna = eLuna(req.query.luna) ? String(req.query.luna) : azi().slice(0, 7);
  const titlu = String(req.query.titlu || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 120) || nume.replace(/\.[^.]+$/, '');
  if (ocupat(orgId) + buf.length > MAX_SCOALA) throw new HttpError(413, 'S-a umplut spațiul pentru documentele biroului (300 MB). Ștergeți documentele vechi.');
  const r = run('INSERT INTO birou_documente (org_id, categorie, luna, titlu, nume, mime, marime, continut, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    orgId, categorie, luna, titlu, nume, mime, buf.length, buf, req.user.id);
  log(req.user.id, orgId, 'document birou', { document: titlu, categorie, luna });
  res.status(201).json({ document: { id: Number(r.lastInsertRowid), categorie, luna, titlu, nume, marime: buf.length } });
});

router.get('/orgs/:orgId/birou/documente/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereBiroul(req, orgId);
  const d = one('SELECT * FROM birou_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Documentul nu există.');
  trimiteDocument(res, d);
});

router.delete('/orgs/:orgId/birou/documente/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereBiroul(req, orgId);
  const d = one('SELECT id, created_by, titlu FROM birou_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Documentul nu există.');
  if (!isOrgAdmin(req.user, orgId) && d.created_by !== req.user.id) throw new HttpError(403, 'Puteți șterge doar documentele încărcate de dumneavoastră; pe celelalte le poate șterge directorul.');
  // ștergem conținutul (ca să elibereze spațiul), păstrăm urma în jurnal
  run("UPDATE birou_documente SET sters_la = datetime('now'), continut = X'', marime = 0 WHERE id = ?", d.id);
  log(req.user.id, orgId, 'document birou șters', { document: d.titlu });
  res.json({ ok: true });
});

router.post('/orgs/:orgId/birou/categorii', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereBiroul(req, orgId);
  if (!poateCategorii(req.user, orgId)) throw new HttpError(403, 'Categoriile noi le adaugă directorul sau secretariatul.');
  const nume = String(req.body?.nume || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (nume.length < 2) throw new HttpError(400, 'Scrieți numele categoriei.');
  const fara = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (categorii(orgId).some((c) => fara(c.nume) === fara(nume))) throw new HttpError(409, 'Categoria există deja.');
  if (one('SELECT COUNT(*) AS n FROM birou_categorii WHERE org_id = ?', orgId).n >= MAX_CATEGORII) throw new HttpError(400, `Se pot adăuga cel mult ${MAX_CATEGORII} de categorii proprii.`);
  const r = run('INSERT INTO birou_categorii (org_id, nume, created_by) VALUES (?, ?, ?)', orgId, nume, req.user.id);
  log(req.user.id, orgId, 'categorie documente birou', { categorie: nume });
  res.status(201).json({ categorie: { cheie: `c${Number(r.lastInsertRowid)}`, nume, proprie: true, id: Number(r.lastInsertRowid) } });
});

router.delete('/orgs/:orgId/birou/categorii/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereBiroul(req, orgId);
  if (!poateCategorii(req.user, orgId)) throw new HttpError(403, 'Categoriile le scot directorul sau secretariatul.');
  const c = one('SELECT * FROM birou_categorii WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!c) throw new HttpError(404, 'Categoria nu există.');
  if (one('SELECT 1 AS x FROM birou_documente WHERE org_id = ? AND categorie = ? AND sters_la IS NULL', orgId, `c${c.id}`)) throw new HttpError(409, 'Categoria are documente; se poate scoate doar când e goală.');
  run('DELETE FROM birou_categorii WHERE id = ?', c.id);
  log(req.user.id, orgId, 'categorie documente birou ștearsă', { categorie: c.nume });
  res.json({ ok: true });
});

module.exports = { router, CATEGORII, categorii };
