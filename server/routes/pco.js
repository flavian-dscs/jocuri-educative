'use strict';
// 🕐 Plata cu ora (PCO): orele făcute peste normă sau de cadrele didactice asociate, pe zile, clase și discipline.
// Fluxul lunar, pe fiecare persoană:
//   1. „deschisă”: cadrul didactic (sau secretariatul) trece orele;
//   2. „trimisă”: cadrul didactic confirmă luna;
//   3. „aprobată”: directorul aprobă, iar luna se blochează (o poate redeschide doar directorul).
// Secretariatul și contabilitatea văd centralizatorul, fișele individuale și exportul pentru salarizare (EduSAL).
// Sumele nu le calculăm aici: tariful și plata se fac în EduSAL; aici ținem evidența orelor.
const express = require('express');
const { one, all, run, log, db, tx } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { str, int, oneOf } = require('../validate');
const { className } = require('../domain');

db.exec(`CREATE TABLE IF NOT EXISTS pco_externi (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  functie    TEXT NOT NULL DEFAULT '',
  activ      INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS pco_ore (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  persoana   TEXT NOT NULL,
  zi         TEXT NOT NULL,
  ore        INTEGER NOT NULL,
  clasa      TEXT NOT NULL DEFAULT '',
  disciplina TEXT NOT NULL,
  motiv      TEXT NOT NULL,
  inlocuit   TEXT NOT NULL DEFAULT '',
  nota       TEXT NOT NULL DEFAULT '',
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_pco_ore ON pco_ore(org_id, zi);
CREATE TABLE IF NOT EXISTS pco_luni (
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  persoana   TEXT NOT NULL,
  luna       TEXT NOT NULL,
  stare      TEXT NOT NULL DEFAULT 'deschisa',
  trimisa_la TEXT,
  aprobata_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  aprobata_la TEXT,
  PRIMARY KEY (org_id, persoana, luna)
);`);

const MOTIVE = {
  post_vacant: 'Ore rămase neacoperite (post vacant)',
  suplinire: 'Suplinirea unui coleg absent',
  asociat: 'Cadru didactic asociat',
  alte: 'Alte activități plătite cu ora',
};
const STARI = { deschisa: 'Deschisă', trimisa: 'Trimisă', aprobata: 'Aprobată' };
const ROL_TEXT = { director: 'Director', profesor: 'Profesor', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };

const router = express.Router();
router.use(requireUser);

const azi = () => new Date().toISOString().slice(0, 10);
const lunaValida = (l) => (/^\d{4}-(0[1-9]|1[0-2])$/.test(String(l || '')) ? String(l) : azi().slice(0, 7));
const rol = (user, orgId) => orgRole(user, orgId);
/** Văd toată școala: directorul, secretariatul, contabilitatea. */
const vedeTot = (user, orgId) => ['superadmin', 'director', 'secretariat', 'contabilitate'].includes(rol(user, orgId));
/** Trec ore pentru oricine: directorul și secretariatul. */
const scrieTot = (user, orgId) => ['superadmin', 'director', 'secretariat'].includes(rol(user, orgId));
const aproba = (user, orgId) => ['superadmin', 'director'].includes(rol(user, orgId));

/** Persoanele școlii care pot avea ore plătite cu ora: profesorii, directorul și cadrele didactice asociate. */
function persoane(orgId) {
  const membri = all(
    `SELECT u.id, u.name, m.role FROM org_members m JOIN users u ON u.id = m.user_id
      WHERE m.org_id = ? AND m.active = 1 AND m.role IN ('director','profesor') ORDER BY u.name`,
    orgId,
  ).map((m) => ({ cheie: `u:${m.id}`, nume: m.name, functie: ROL_TEXT[m.role], extern: false }));
  const externi = all('SELECT id, nume, functie FROM pco_externi WHERE org_id = ? AND activ = 1 ORDER BY nume', orgId)
    .map((e) => ({ cheie: `e:${e.id}`, nume: e.nume, functie: e.functie || 'Cadru didactic asociat', extern: true }));
  return [...membri, ...externi];
}
function persoana(orgId, cheie) {
  const p = persoane(orgId).find((x) => x.cheie === cheie);
  if (!p) throw new HttpError(404, 'Persoana nu face parte din școală.');
  return p;
}
const stareLuna = (orgId, cheie, luna) => one('SELECT * FROM pco_luni WHERE org_id = ? AND persoana = ? AND luna = ?', orgId, cheie, luna) || { stare: 'deschisa' };

/** Poate schimba orele persoanei în luna aceea? */
function cerePotScrie(req, orgId, cheie, luna) {
  const eu = cheie === `u:${req.user.id}`;
  if (!eu && !scrieTot(req.user, orgId)) throw new HttpError(403, 'Puteți trece doar orele dumneavoastră.');
  const s = stareLuna(orgId, cheie, luna).stare;
  if (s === 'aprobata') throw new HttpError(409, 'Luna e aprobată de director. Pentru o corectură, directorul o poate redeschide.');
  if (s === 'trimisa' && !scrieTot(req.user, orgId)) throw new HttpError(409, 'Luna e trimisă spre aprobare. Pentru o corectură, scrieți secretariatului.');
}

function iesire(r) {
  return { id: r.id, zi: r.zi, ore: r.ore, clasa: r.clasa, disciplina: r.disciplina, motiv: r.motiv, inlocuit: r.inlocuit, nota: r.nota };
}
/** Situația lunii: pe persoană, cu orele, totalul pe motive și starea. */
function situatie(orgId, luna, doar = null) {
  const lista = persoane(orgId).filter((p) => !doar || p.cheie === doar);
  const ore = all(`SELECT * FROM pco_ore WHERE org_id = ? AND substr(zi, 1, 7) = ? ORDER BY zi, id`, orgId, luna);
  const luni = new Map(all('SELECT * FROM pco_luni WHERE org_id = ? AND luna = ?', orgId, luna).map((l) => [l.persoana, l]));
  const pePersoane = new Map(); // orele grupate o singură dată (nu câte un filtru pe toată luna pentru fiecare persoană)
  for (const o of ore) (pePersoane.get(o.persoana) || pePersoane.set(o.persoana, []).get(o.persoana)).push(o);
  return lista.map((p) => {
    const ale = pePersoane.get(p.cheie) || [];
    const peMotive = Object.fromEntries(Object.keys(MOTIVE).map((k) => [k, ale.filter((o) => o.motiv === k).reduce((t, o) => t + o.ore, 0)]));
    const l = luni.get(p.cheie) || { stare: 'deschisa' };
    return { ...p, stare: l.stare, trimisa_la: l.trimisa_la || null, aprobata_la: l.aprobata_la || null, total: ale.reduce((t, o) => t + o.ore, 0), pe_motive: peMotive, ore: ale.map(iesire) };
  });
}

router.get('/orgs/:orgId/pco', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const r = rol(req.user, orgId);
  if (r === 'proiect') throw new HttpError(403, 'Plata cu ora o văd cadrele didactice, directorul, secretariatul și contabilitatea.');
  const luna = lunaValida(req.query.luna);
  const tot = vedeTot(req.user, orgId);
  const eu = `u:${req.user.id}`;
  const clase = all("SELECT id, grade, letter FROM classes WHERE org_id = ? AND active = 1 ORDER BY grade, letter", orgId)
    .map((c) => className(c));
  res.json({
    luna,
    azi: azi(),
    motive: MOTIVE,
    stari: STARI,
    clase,
    eu,
    pot: { vede_tot: tot, scrie_tot: scrieTot(req.user, orgId), aproba: aproba(req.user, orgId) },
    persoane: situatie(orgId, luna, tot ? null : eu),
  });
});

router.post('/orgs/:orgId/pco/ore', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const b = req.body || {};
  const cheie = String(b.persoana || `u:${req.user.id}`);
  const p = persoana(orgId, cheie);
  const zi = String(b.zi || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(zi) || Number.isNaN(Date.parse(zi))) throw new HttpError(400, 'Alegeți ziua.');
  if (zi > azi()) throw new HttpError(400, 'Nu se pot trece ore pentru zilele care n-au venit încă.');
  cerePotScrie(req, orgId, cheie, zi.slice(0, 7));
  const ore = int(b.ore, 'Numărul de ore', { min: 1, max: 10 });
  const disciplina = str(b.disciplina, 'Disciplina', { max: 80 });
  const motiv = oneOf(b.motiv || 'post_vacant', 'Motivul', Object.keys(MOTIVE));
  const clasa = str(b.clasa, 'Clasa', { required: false, max: 40 }) || '';
  const inlocuit = str(b.inlocuit, 'Colegul suplinit', { required: motiv === 'suplinire', max: 100 }) || '';
  const nota = str(b.nota, 'Observații', { required: false, max: 200 }) || '';
  const deja = one('SELECT COALESCE(SUM(ore), 0) AS n FROM pco_ore WHERE org_id = ? AND persoana = ? AND zi = ?', orgId, cheie, zi).n;
  if (deja + ore > 10) throw new HttpError(400, `În ${zi}, ${p.nume} are deja ${deja} ore plătite cu ora; o zi are cel mult 10.`);
  const r = run(
    'INSERT INTO pco_ore (org_id, persoana, zi, ore, clasa, disciplina, motiv, inlocuit, nota, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    orgId, cheie, zi, ore, clasa, disciplina, motiv, inlocuit, nota, req.user.id,
  );
  log(req.user.id, orgId, 'plata cu ora', { persoana: p.nume, zi, ore, disciplina });
  res.status(201).json({ ora: iesire(one('SELECT * FROM pco_ore WHERE id = ?', Number(r.lastInsertRowid))) });
});

router.delete('/orgs/:orgId/pco/ore/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const o = one('SELECT * FROM pco_ore WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!o) throw new HttpError(404, 'Rândul nu există.');
  cerePotScrie(req, orgId, o.persoana, o.zi.slice(0, 7));
  run('DELETE FROM pco_ore WHERE id = ?', o.id);
  log(req.user.id, orgId, 'plata cu ora: rând șters', { zi: o.zi, ore: o.ore, disciplina: o.disciplina });
  res.json({ ok: true });
});

/** Starea lunii unei persoane: trimite (cadrul didactic sau secretariatul), aprobă și redeschide (directorul). */
router.put('/orgs/:orgId/pco/luna', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  const b = req.body || {};
  const luna = lunaValida(b.luna);
  const cheie = String(b.persoana || `u:${req.user.id}`);
  const p = persoana(orgId, cheie);
  const actiune = oneOf(b.actiune, 'Acțiunea', ['trimite', 'aproba', 'redeschide']);
  const acum = stareLuna(orgId, cheie, luna).stare;
  const areOre = one('SELECT COUNT(*) AS n FROM pco_ore WHERE org_id = ? AND persoana = ? AND substr(zi, 1, 7) = ?', orgId, cheie, luna).n;
  let noua;
  if (actiune === 'trimite') {
    if (cheie !== `u:${req.user.id}` && !scrieTot(req.user, orgId)) throw new HttpError(403, 'Puteți trimite doar luna dumneavoastră.');
    if (acum !== 'deschisa') throw new HttpError(409, 'Luna e deja trimisă.');
    if (!areOre) throw new HttpError(400, 'Nu sunt ore trecute în luna aceasta.');
    noua = 'trimisa';
  } else {
    if (!aproba(req.user, orgId)) throw new HttpError(403, 'Doar directorul aprobă sau redeschide luna.');
    if (actiune === 'aproba') {
      if (acum === 'aprobata') throw new HttpError(409, 'Luna e deja aprobată.');
      if (!areOre) throw new HttpError(400, 'Nu sunt ore trecute în luna aceasta.');
      noua = 'aprobata';
    } else {
      if (acum === 'deschisa') throw new HttpError(409, 'Luna e deja deschisă.');
      noua = 'deschisa';
    }
  }
  tx(() => {
    run('INSERT OR IGNORE INTO pco_luni (org_id, persoana, luna) VALUES (?, ?, ?)', orgId, cheie, luna);
    if (noua === 'trimisa') run("UPDATE pco_luni SET stare = 'trimisa', trimisa_la = datetime('now') WHERE org_id = ? AND persoana = ? AND luna = ?", orgId, cheie, luna);
    if (noua === 'aprobata') run("UPDATE pco_luni SET stare = 'aprobata', trimisa_la = COALESCE(trimisa_la, datetime('now')), aprobata_de = ?, aprobata_la = datetime('now') WHERE org_id = ? AND persoana = ? AND luna = ?", req.user.id, orgId, cheie, luna);
    if (noua === 'deschisa') run("UPDATE pco_luni SET stare = 'deschisa', trimisa_la = NULL, aprobata_de = NULL, aprobata_la = NULL WHERE org_id = ? AND persoana = ? AND luna = ?", orgId, cheie, luna);
  });
  log(req.user.id, orgId, `plata cu ora: luna ${STARI[noua].toLowerCase()}`, { persoana: p.nume, luna });
  res.json({ stare: noua });
});

// cadrele didactice asociate (din afara școlii, fără cont în platformă)
router.post('/orgs/:orgId/pco/externi', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  if (!scrieTot(req.user, orgId)) throw new HttpError(403, 'Cadrele didactice asociate le adaugă directorul sau secretariatul.');
  const nume = str(req.body?.nume, 'Numele', { max: 100 });
  const functie = str(req.body?.functie, 'Funcția / specialitatea', { required: false, max: 80 }) || '';
  const r = run('INSERT INTO pco_externi (org_id, nume, functie) VALUES (?, ?, ?)', orgId, nume, functie);
  log(req.user.id, orgId, 'plata cu ora: cadru didactic asociat', { nume });
  res.status(201).json({ persoana: { cheie: `e:${Number(r.lastInsertRowid)}`, nume, functie: functie || 'Cadru didactic asociat', extern: true } });
});

// statul pentru salarizare: o linie pe persoană (orele pe motive și totalul), apoi detaliul pe zile
router.get('/orgs/:orgId/pco.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  if (!vedeTot(req.user, orgId)) throw new HttpError(403, 'Statul îl descarcă directorul, secretariatul și contabilitatea.');
  const luna = lunaValida(req.query.luna);
  const doarAprobate = req.query.toate !== '1';
  const { csv } = require('../csv');
  const sit = situatie(orgId, luna).filter((p) => p.total && (!doarAprobate || p.stare === 'aprobata'));
  const cap = ['Nr. crt.', 'Numele și prenumele', 'Funcția', ...Object.values(MOTIVE), 'Total ore', 'Starea'];
  const randuri = sit.map((p, i) => [i + 1, p.nume, p.functie, ...Object.keys(MOTIVE).map((k) => p.pe_motive[k]), p.total, STARI[p.stare]]);
  const total = ['', 'TOTAL', '', ...Object.keys(MOTIVE).map((k) => sit.reduce((t, p) => t + p.pe_motive[k], 0)), sit.reduce((t, p) => t + p.total, 0), ''];
  const detaliu = sit.flatMap((p) => p.ore.map((o) => [p.nume, o.zi, o.clasa, o.disciplina, o.ore, MOTIVE[o.motiv], o.inlocuit, o.nota]));
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="plata-cu-ora-${luna}${doarAprobate ? '' : '-toate'}.csv"`);
  res.send(csv([
    [`Situația orelor plătite cu ora · ${luna}${doarAprobate ? ' · doar lunile aprobate de director' : ' · toate'}`],
    [],
    cap, ...randuri, total,
    [],
    ['Detaliu pe zile'],
    ['Numele și prenumele', 'Ziua', 'Clasa', 'Disciplina', 'Ore', 'Motivul', 'Colegul suplinit', 'Observații'],
    ...detaliu,
  ]));
});

module.exports = { router, MOTIVE };
