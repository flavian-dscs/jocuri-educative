'use strict';
// PRIMII: echipa de proiect a școlii. Rolurile sunt cele din cererea de finanțare (secțiunea H.1).
// Directorul (sau coordonatorul de grant) alcătuiește echipa; membrii echipei văd datele PRIMII ale tuturor claselor.
const express = require('express');
const { one, all, run, tx, log } = require('../db');
const { HttpError, requireUser, isOrgAdmin, requireOrgMember } = require('../auth');

const router = express.Router();
router.use(requireUser);

const ROLURI = {
  coordonator: 'Coordonator grant',
  financiar: 'Responsabil financiar (contabil)',
  mate: 'Responsabil MATE',
  cadru_didactic: 'Cadru didactic – activități SDS / remediale',
  consilier: 'Consilier școlar / psiholog',
  logoped: 'Logoped / profesor de sprijin',
  raportare: 'Responsabil raportare și evidența grupului-țintă',
  administrativ: 'Personal administrativ (secretar, informatician)',
};

const roluriUser = (orgId, userId) => all('SELECT rol FROM primii_echipa WHERE org_id = ? AND user_id = ?', orgId, userId).map((r) => r.rol);
/** Directorul sau coordonatorul de grant: pot alcătui echipa. */
const poateConduce = (user, orgId) => isOrgAdmin(user, orgId) || roluriUser(orgId, user.id).includes('coordonator');
/** Face parte din echipa PRIMII (vede toate clasele în secțiunea PRIMII). */
const inEchipa = (user, orgId) => isOrgAdmin(user, orgId) || roluriUser(orgId, user.id).length > 0;

router.get('/orgs/:orgId/primii/echipa', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId);
  const membri = all(
    `SELECT u.id, u.name, u.email, m.role FROM org_members m JOIN users u ON u.id = m.user_id
     WHERE m.org_id = ? AND m.active = 1 ORDER BY u.name`, orgId);
  const roluri = new Map();
  for (const r of all('SELECT user_id, rol FROM primii_echipa WHERE org_id = ?', orgId)) {
    if (!roluri.has(r.user_id)) roluri.set(r.user_id, []);
    roluri.get(r.user_id).push(r.rol);
  }
  const conduce = poateConduce(req.user, orgId);
  res.json({
    roluri: ROLURI,
    pot_edita: conduce,
    eu: { in_echipa: inEchipa(req.user, orgId), roluri: roluriUser(orgId, req.user.id) },
    membri: membri.map((m) => ({ id: m.id, nume: m.name, email: conduce ? m.email : undefined, rol_scoala: m.role, roluri: roluri.get(m.id) || [] })),
  });
});

router.put('/orgs/:orgId/primii/echipa/:userId', (req, res) => {
  const orgId = Number(req.params.orgId);
  const userId = Number(req.params.userId);
  if (!poateConduce(req.user, orgId)) throw new HttpError(403, 'Doar directorul sau coordonatorul de grant alcătuiesc echipa.');
  if (!one('SELECT 1 AS x FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1', orgId, userId)) throw new HttpError(404, 'Persoana nu face parte din școală. Invit-o întâi în platformă.');
  const noi = [...new Set(Array.isArray(req.body?.roluri) ? req.body.roluri : [])];
  if (noi.some((r) => !ROLURI[r])) throw new HttpError(400, 'Rol necunoscut.');
  // coordonatorul nu își poate lua singur rolul (ca echipa să nu rămână fără cine s-o conducă)
  if (userId === req.user.id && !isOrgAdmin(req.user, orgId) && !noi.includes('coordonator')) throw new HttpError(400, 'Rolul de coordonator îl poate lua doar directorul.');
  tx(() => {
    run('DELETE FROM primii_echipa WHERE org_id = ? AND user_id = ?', orgId, userId);
    for (const r of noi) run('INSERT INTO primii_echipa (org_id, user_id, rol, created_by) VALUES (?, ?, ?, ?)', orgId, userId, r, req.user.id);
  });
  log(req.user.id, orgId, 'echipa PRIMII', { user: userId, roluri: noi.join(', ') || '—' });
  res.json({ roluri: noi });
});


// ---------- documentele proiectului ----------
const CATEGORII = {
  cerere: 'Cererea și acordul de finanțare',
  grafic: 'Graficul activităților',
  buget: 'Bugetul',
  decizii: 'Decizii (echipa, numiri)',
  procese: 'Procese-verbale',
  prezenta: 'Liste de prezență și registre',
  rapoarte: 'Rapoarte',
  mate: 'MATE și planuri de servicii',
  altele: 'Alte documente',
};
// tipurile primite, după extensie, cu semnătura de la începutul fișierului
const PDF = [0x25, 0x50, 0x44, 0x46];
const ZIP = [0x50, 0x4b, 0x03, 0x04];
const OLE = [0xd0, 0xcf, 0x11, 0xe0];
const TIPURI = {
  pdf: ['application/pdf', PDF],
  docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', ZIP],
  xlsx: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ZIP],
  odt: ['application/vnd.oasis.opendocument.text', ZIP],
  ods: ['application/vnd.oasis.opendocument.spreadsheet', ZIP],
  doc: ['application/msword', OLE],
  xls: ['application/vnd.ms-excel', OLE],
};
const MAX_SCOALA = 300 * 1024 * 1024;
const docOut = (d) => ({ id: d.id, categorie: d.categorie, titlu: d.titlu, nume: d.nume, marime: d.marime, created_at: d.created_at, de_la: d.de_la || null });

function cereEchipa(req, orgId) {
  requireOrgMember(req.user, orgId);
  if (!inEchipa(req.user, orgId)) throw new HttpError(403, 'Documentele proiectului le văd doar membrii echipei PRIMII.');
}

router.get('/orgs/:orgId/primii/documente', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const docs = all('SELECT d.id, d.categorie, d.titlu, d.nume, d.marime, d.created_at, d.created_by, u.name AS de_la FROM primii_documente d LEFT JOIN users u ON u.id = d.created_by WHERE d.org_id = ? AND d.sters_la IS NULL ORDER BY d.id DESC', orgId);
  const conduce = poateConduce(req.user, orgId);
  res.json({
    categorii: CATEGORII,
    extensii: Object.keys(TIPURI),
    ocupat: one('SELECT COALESCE(SUM(marime), 0) AS n FROM primii_documente WHERE org_id = ? AND sters_la IS NULL', orgId).n,
    limita: MAX_SCOALA,
    documente: docs.map((d) => ({ ...docOut(d), poate_sterge: conduce || d.created_by === req.user.id })),
  });
});

router.post('/orgs/:orgId/primii/documente', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const buf = Buffer.isBuffer(req.body) ? req.body : null;
  if (!buf || !buf.length) throw new HttpError(400, 'Alege un fișier.');
  const nume = String(req.query.nume || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim().slice(0, 120);
  const ext = (nume.match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase();
  const tip = TIPURI[ext];
  if (!tip) throw new HttpError(400, 'Se pot încărca doar documente PDF, Word sau Excel.');
  if (!tip[1].every((b, i) => buf[i] === b)) throw new HttpError(400, 'Fișierul nu pare să fie un document ' + ext.toUpperCase() + ' valid.');
  const categorie = CATEGORII[req.query.categorie] ? String(req.query.categorie) : 'altele';
  const titlu = String(req.query.titlu || '').trim().slice(0, 120) || nume.replace(/\.[^.]+$/, '');
  const ocupat = one('SELECT COALESCE(SUM(marime), 0) AS n FROM primii_documente WHERE org_id = ? AND sters_la IS NULL', orgId).n;
  if (ocupat + buf.length > MAX_SCOALA) throw new HttpError(413, 'S-a umplut spațiul pentru documentele proiectului (300 MB). Șterge documentele vechi.');
  const r = run('INSERT INTO primii_documente (org_id, categorie, titlu, nume, mime, marime, continut, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', orgId, categorie, titlu, nume, tip[0], buf.length, buf, req.user.id);
  log(req.user.id, orgId, 'document PRIMII', { document: titlu });
  res.status(201).json({ document: docOut(one('SELECT id, categorie, titlu, nume, marime, created_at FROM primii_documente WHERE id = ?', Number(r.lastInsertRowid))) });
});

router.get('/orgs/:orgId/primii/documente/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const d = one('SELECT * FROM primii_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Documentul nu există.');
  res.set('Content-Type', d.mime);
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Cache-Control', 'private, no-store');
  res.set('Content-Disposition', `attachment; filename="${d.nume.replace(/[^\x20-\x7e]/g, '_').replace(/"/g, '')}"; filename*=UTF-8''${encodeURIComponent(d.nume)}`);
  res.send(Buffer.from(d.continut));
});

router.delete('/orgs/:orgId/primii/documente/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereEchipa(req, orgId);
  const d = one('SELECT id, created_by, titlu FROM primii_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Documentul nu există.');
  if (!poateConduce(req.user, orgId) && d.created_by !== req.user.id) throw new HttpError(403, 'Poți șterge doar documentele încărcate de tine.');
  // ștergem conținutul (ca să elibereze spațiul), păstrăm urma în jurnal
  run("UPDATE primii_documente SET sters_la = datetime('now'), continut = X'', marime = 0 WHERE id = ?", d.id);
  log(req.user.id, orgId, 'document PRIMII șters', { document: d.titlu });
  res.json({ ok: true });
});

module.exports = { router, ROLURI, CATEGORII, inEchipa, poateConduce };
