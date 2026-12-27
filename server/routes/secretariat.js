'use strict';
// 📒 Secretariatul: registrul de intrări-ieșiri și adeverințele elevilor (modulul 4 din „Cele cinci module pentru școli”).
// Registrul: un rând pentru fiecare document intrat sau ieșit, numerotare continuă pe an calendaristic (de la 1 sau
// de la numărul la care a ajuns școala pe hârtie), fără ștergeri: un număr greșit se anulează, cu motivul scris.
// Adeverințele: modelele noastre (sau textul școlii), completate din lista clasei; fiecare primește numărul din registru
// și un cod de verificare. CNP-ul, data nașterii și domiciliul se scriu doar la tipărire: nu ajung pe server.
// Le văd doar directorul și secretariatul.
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, log, tx, db } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { className, currentSchoolYear } = require('../domain');

db.exec(`CREATE TABLE IF NOT EXISTS reg_randuri (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an            INTEGER NOT NULL,
  nr            INTEGER NOT NULL,
  data          TEXT NOT NULL,
  tip           TEXT NOT NULL CHECK (tip IN ('intrare','iesire')),
  emitent       TEXT NOT NULL,
  continut      TEXT NOT NULL,
  repartizat    TEXT,
  termen        TEXT,
  dosar         TEXT,
  raspuns_la    INTEGER REFERENCES reg_randuri(id) ON DELETE SET NULL,
  document_id   INTEGER,
  rezolvat_la   TEXT,
  anulat_la     TEXT,
  anulat_motiv  TEXT,
  created_by    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (org_id, an, nr)
);
CREATE INDEX IF NOT EXISTS idx_reg_data ON reg_randuri(org_id, data);
CREATE TABLE IF NOT EXISTS reg_start (
  org_id  INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an      INTEGER NOT NULL,
  start   INTEGER NOT NULL,
  PRIMARY KEY (org_id, an)
);
CREATE TABLE IF NOT EXISTS adev_modele (
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  cheie       TEXT NOT NULL,
  titlu       TEXT NOT NULL,
  text        TEXT NOT NULL,
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, cheie)
);
CREATE TABLE IF NOT EXISTS adev_emise (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  reg_id      INTEGER NOT NULL REFERENCES reg_randuri(id) ON DELETE CASCADE,
  student_id  INTEGER REFERENCES students(id) ON DELETE SET NULL,
  elev        TEXT NOT NULL,
  clasa       TEXT NOT NULL,
  model       TEXT NOT NULL,
  titlu       TEXT NOT NULL,
  scop        TEXT NOT NULL,
  text        TEXT NOT NULL,
  cod         TEXT NOT NULL UNIQUE,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_adev_org ON adev_emise(org_id, created_at);`);

const SECRETARIAT = ['superadmin', 'director', 'secretariat'];
const TIPURI = { intrare: 'Intrare', iesire: 'Ieșire' };

/**
 * Modelele noastre de adeverință. Nu sunt formulare oficiale: școala le poate rescrie cu textul pe care îl folosește.
 * Câmpuri: {elevul} (elevul / eleva), {inscris} (înscris / înscrisă), {elev}, {clasa}, {an_scolar}, {scoala},
 * {localitatea}, {scop}; la tipărire (nesalvate): {identificare} (opțional: „născut(ă) la…, CNP…”), {domiciliu}.
 */
const MODELE = {
  elev: {
    titlu: 'Adeverință de elev',
    text: 'Se adeverește prin prezenta că {elevul} {elev}{identificare} este {inscris} în anul școlar {an_scolar} la {scoala}, în clasa {clasa}, la forma de învățământ cu frecvență.\n\nSe eliberează prezenta pentru a-i servi la {scop}.',
    scop: '',
  },
  frecventa: {
    titlu: 'Adeverință de frecvență',
    text: 'Se adeverește prin prezenta că {elevul} {elev}{identificare}, {inscris} în clasa {clasa} la {scoala}, frecventează cursurile în anul școlar {an_scolar}.\n\nSe eliberează prezenta pentru a-i servi la {scop}.',
    scop: '',
  },
  transport: {
    titlu: 'Adeverință pentru transport',
    text: 'Se adeverește prin prezenta că {elevul} {elev}{identificare}, cu domiciliul în {domiciliu}, este {inscris} în anul școlar {an_scolar} la {scoala}, în clasa {clasa}.\n\nSe eliberează prezenta pentru a-i servi la {scop}.',
    scop: 'obținerea abonamentului de transport',
  },
};
const CAMPURI = ['elevul', 'inscris', 'elev', 'clasa', 'an_scolar', 'scoala', 'localitatea', 'scop', 'identificare', 'domiciliu'];
const MAX_ADEVERINTE = 40;

const router = express.Router();
router.use(requireUser);

const azi = () => new Date().toISOString().slice(0, 10);
const eData = (d) => /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(String(d || '')) && !Number.isNaN(Date.parse(`${d}T12:00:00Z`));
const curat = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').replace(/[ \t]+/g, ' ').trim().slice(0, max);

/** Registrul și adeverințele le văd doar directorul și secretariatul. */
function cereSecretariat(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!SECRETARIAT.includes(orgRole(req.user, orgId))) throw new HttpError(403, 'Registrul și adeverințele le văd doar directorul și secretariatul.');
}

/** Primul număr al anului: cel ales de școală (trecerea de pe hârtie) sau 1. */
const startAn = (orgId, an) => one('SELECT start FROM reg_start WHERE org_id = ? AND an = ?', orgId, an)?.start || 1;
/** Numărul pe care îl va primi următorul document înregistrat în anul dat. */
function urmatorul(orgId, an) {
  const m = one('SELECT MAX(nr) AS n FROM reg_randuri WHERE org_id = ? AND an = ?', orgId, an).n;
  return m ? m + 1 : startAn(orgId, an);
}

/** Verifică și curăță câmpurile unui rând (la înregistrare și la modificare). */
function campuri(orgId, b, { nou }) {
  const v = {};
  if (nou) {
    v.tip = String(b.tip || '');
    if (!TIPURI[v.tip]) throw new HttpError(400, 'Alegeți dacă documentul a intrat sau a ieșit.');
    v.data = b.data ? String(b.data) : azi();
    if (!eData(v.data)) throw new HttpError(400, 'Data nu este validă.');
    if (v.data > azi()) throw new HttpError(400, 'Data nu poate fi în viitor.');
  }
  // textul prea lung se refuză cu un mesaj (nu se taie pe tăcute: în registru ar rămâne o denumire ciuntită)
  for (const [camp, max, nume] of [['emitent', 200, 'Emitentul / destinatarul'], ['continut', 500, 'Conținutul'], ['repartizat', 120, 'Repartizarea'], ['dosar', 60, 'Dosarul']])
    if (curat(b[camp], 10_000).length > max) throw new HttpError(400, `${nume} are mai mult de ${max} de caractere. Scurtați textul.`);
  v.emitent = curat(b.emitent, 200);
  if (v.emitent.length < 2) throw new HttpError(400, 'Scrieți de unde vine documentul sau unde pleacă.');
  v.continut = curat(b.continut, 500);
  if (v.continut.length < 2) throw new HttpError(400, 'Scrieți pe scurt conținutul documentului.');
  v.repartizat = curat(b.repartizat, 120) || null;
  v.dosar = curat(b.dosar, 60) || null;
  v.termen = b.termen ? String(b.termen) : null;
  if (v.termen && !eData(v.termen)) throw new HttpError(400, 'Termenul nu este o dată validă.');
  v.raspuns_la = b.raspuns_la ? Number(b.raspuns_la) : null;
  if (v.raspuns_la && !one('SELECT 1 AS x FROM reg_randuri WHERE id = ? AND org_id = ?', v.raspuns_la, orgId)) throw new HttpError(400, 'Numărul la care răspunde nu există în registru.');
  v.document_id = b.document_id ? Number(b.document_id) : null;
  if (v.document_id && !one('SELECT 1 AS x FROM birou_documente WHERE id = ? AND org_id = ? AND sters_la IS NULL', v.document_id, orgId)) throw new HttpError(400, 'Documentul ales nu există în Documentele biroului.');
  return v;
}

/** Înregistrează un document: primește numărul următor din anul datei. Rulează într-o tranzacție. */
function inregistreaza(orgId, v, userId) {
  const an = Number(v.data.slice(0, 4));
  const ultim = one('SELECT data FROM reg_randuri WHERE org_id = ? AND an = ? ORDER BY nr DESC LIMIT 1', orgId, an);
  if (ultim && v.data < ultim.data) throw new HttpError(400, `Registrul merge în ordinea zilelor: ultimul număr din ${an} are data ${ultim.data.split('-').reverse().join('.')}.`);
  const nr = urmatorul(orgId, an);
  const r = run(
    `INSERT INTO reg_randuri (org_id, an, nr, data, tip, emitent, continut, repartizat, termen, dosar, raspuns_la, document_id, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    orgId, an, nr, v.data, v.tip, v.emitent, v.continut, v.repartizat, v.termen, v.dosar, v.raspuns_la, v.document_id, userId,
  );
  return { id: Number(r.lastInsertRowid), an, nr, data: v.data };
}

const nrText = (r) => `${r.nr}/${r.data.split('-').reverse().join('.')}`;

/** Rândurile registrului, cu filtre: anul, luna (AAAA-LL), tipul și un cuvânt (număr, emitent, conținut, dosar...). */
function randuri(orgId, { an, luna, tip, q } = {}) {
  const cond = ['r.org_id = ?', 'r.an = ?'];
  const arg = [orgId, an];
  if (luna) { cond.push("substr(r.data, 1, 7) = ?"); arg.push(luna); }
  if (TIPURI[tip]) { cond.push('r.tip = ?'); arg.push(tip); }
  if (q) {
    const n = Number(String(q).replace(/\/.*/, ''));
    cond.push(`(${Number.isInteger(n) && n > 0 ? 'r.nr = ? OR ' : ''}r.emitent LIKE ? OR r.continut LIKE ? OR r.repartizat LIKE ? OR r.dosar LIKE ?)`);
    if (Number.isInteger(n) && n > 0) arg.push(n);
    const l = `%${String(q).slice(0, 60)}%`;
    arg.push(l, l, l, l);
  }
  const rows = all(
    `SELECT r.*, u.name AS de_la, p.nr AS rasp_nr, p.data AS rasp_data, d.titlu AS document_titlu,
       (SELECT group_concat(x.nr || '/' || x.data, ',') FROM reg_randuri x WHERE x.raspuns_la = r.id AND x.anulat_la IS NULL) AS raspunsuri
       FROM reg_randuri r
       LEFT JOIN users u ON u.id = r.created_by
       LEFT JOIN reg_randuri p ON p.id = r.raspuns_la
       LEFT JOIN birou_documente d ON d.id = r.document_id AND d.sters_la IS NULL
      WHERE ${cond.join(' AND ')}
      ORDER BY r.nr DESC`,
    ...arg,
  );
  return rows.map((r) => ({
    id: r.id, an: r.an, nr: r.nr, data: r.data, tip: r.tip, emitent: r.emitent, continut: r.continut, repartizat: r.repartizat,
    termen: r.termen, dosar: r.dosar, raspuns_la: r.raspuns_la, raspuns_la_text: r.rasp_nr ? nrText({ nr: r.rasp_nr, data: r.rasp_data }) : null,
    raspunsuri: r.raspunsuri ? r.raspunsuri.split(',').map((x) => { const [nr, data] = x.split('/'); return nrText({ nr, data }); }) : [],
    document_id: r.document_id && r.document_titlu ? r.document_id : null, document_titlu: r.document_titlu || null,
    rezolvat_la: r.rezolvat_la, anulat_la: r.anulat_la, anulat_motiv: r.anulat_motiv, de_la: r.de_la || null, created_at: r.created_at,
  }));
}

/** Termenele care se apropie (în 7 zile) sau au trecut, pentru documentele încă nerezolvate. */
function termene(orgId, zi = azi()) {
  const peste7 = new Date(Date.parse(`${zi}T12:00:00Z`) + 7 * 864e5).toISOString().slice(0, 10);
  return all(
    `SELECT r.id, r.nr, r.data, r.emitent, r.continut, r.repartizat, r.termen FROM reg_randuri r
      WHERE r.org_id = ? AND r.termen IS NOT NULL AND r.termen <= ? AND r.anulat_la IS NULL AND r.rezolvat_la IS NULL
        AND NOT EXISTS (SELECT 1 FROM reg_randuri x WHERE x.raspuns_la = r.id AND x.anulat_la IS NULL)
      ORDER BY r.termen, r.nr LIMIT 30`,
    orgId, peste7,
  ).map((r) => ({ ...r, numar: nrText(r), depasit: r.termen < zi }));
}

const aniRegistru = (orgId) => {
  const ani = all('SELECT DISTINCT an FROM reg_randuri WHERE org_id = ? ORDER BY an DESC', orgId).map((r) => r.an);
  const acum = Number(azi().slice(0, 4));
  return ani.includes(acum) ? ani : [acum, ...ani];
};

// ---------- registrul ----------
router.get('/orgs/:orgId/registru', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const an = Number(req.query.an) || Number(azi().slice(0, 4));
  const luna = /^\d{4}-(0[1-9]|1[0-2])$/.test(String(req.query.luna || '')) ? String(req.query.luna) : '';
  const lista = randuri(orgId, { an, luna, tip: req.query.tip, q: curat(req.query.q, 60) });
  const inAn = one('SELECT COUNT(*) AS n FROM reg_randuri WHERE org_id = ? AND an = ?', orgId, an).n;
  res.json({
    an, ani: aniRegistru(orgId), luna, azi: azi(),
    urmatorul: urmatorul(orgId, an), start: startAn(orgId, an), poate_start: inAn === 0,
    randuri: lista, termene: termene(orgId),
    documente: all("SELECT id, titlu, luna FROM birou_documente WHERE org_id = ? AND sters_la IS NULL ORDER BY id DESC LIMIT 200", orgId),
  });
});

router.post('/orgs/:orgId/registru', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const v = campuri(orgId, req.body || {}, { nou: true });
  const r = tx(() => inregistreaza(orgId, v, req.user.id));
  log(req.user.id, orgId, 'registru: înregistrare', { nr: nrText(r), tip: v.tip });
  res.status(201).json({ rand: r, numar: nrText(r) });
});

/** Primul număr al anului (trecerea de pe registrul de hârtie): se poate schimba doar cât anul nu are înregistrări. */
router.put('/orgs/:orgId/registru/start', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const an = Number(req.body?.an);
  const start = Number(req.body?.start);
  if (!Number.isInteger(an) || an < 2000 || an > 2100) throw new HttpError(400, 'Anul nu este valid.');
  if (!Number.isInteger(start) || start < 1 || start > 999999) throw new HttpError(400, 'Scrieți primul număr (de la 1 în sus).');
  if (one('SELECT 1 AS x FROM reg_randuri WHERE org_id = ? AND an = ?', orgId, an)) throw new HttpError(409, 'Anul are deja documente înregistrate: numerotarea nu se mai poate schimba.');
  run('INSERT INTO reg_start (org_id, an, start) VALUES (?, ?, ?) ON CONFLICT(org_id, an) DO UPDATE SET start = excluded.start', orgId, an, start);
  log(req.user.id, orgId, 'registru: primul număr', { an, start });
  res.json({ an, start, urmatorul: urmatorul(orgId, an) });
});

/** Modificarea unui rând: tot în afară de număr, dată și tip. Un rând anulat nu se mai modifică. */
router.put('/orgs/:orgId/registru/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const r = one('SELECT * FROM reg_randuri WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!r) throw new HttpError(404, 'Rândul nu există în registru.');
  if (r.anulat_la) throw new HttpError(409, 'Numărul este anulat și nu se mai modifică.');
  const v = campuri(orgId, req.body || {}, { nou: false });
  if (v.raspuns_la === r.id) throw new HttpError(400, 'Un document nu poate răspunde la el însuși.');
  if (one('SELECT 1 AS x FROM adev_emise WHERE reg_id = ?', r.id)) {
    // la adeverințe, emitentul și conținutul sunt cele de pe hârtie
    v.emitent = r.emitent;
    v.continut = r.continut;
  }
  run('UPDATE reg_randuri SET emitent = ?, continut = ?, repartizat = ?, termen = ?, dosar = ?, raspuns_la = ?, document_id = ? WHERE id = ?',
    v.emitent, v.continut, v.repartizat, v.termen, v.dosar, v.raspuns_la, v.document_id, r.id);
  log(req.user.id, orgId, 'registru: modificare', { nr: nrText(r) });
  res.json({ ok: true });
});

router.post('/orgs/:orgId/registru/:id/rezolvat', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const r = one('SELECT * FROM reg_randuri WHERE id = ? AND org_id = ? AND anulat_la IS NULL', Number(req.params.id), orgId);
  if (!r) throw new HttpError(404, 'Rândul nu există în registru.');
  const inapoi = req.body?.inapoi === true;
  run('UPDATE reg_randuri SET rezolvat_la = ? WHERE id = ?', inapoi ? null : azi(), r.id);
  log(req.user.id, orgId, inapoi ? 'registru: redeschis' : 'registru: rezolvat', { nr: nrText(r) });
  res.json({ ok: true });
});

/** Nimic nu se șterge: un număr greșit se anulează, cu motivul scris, și rămâne vizibil în registru. */
router.post('/orgs/:orgId/registru/:id/anuleaza', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const r = one('SELECT * FROM reg_randuri WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!r) throw new HttpError(404, 'Rândul nu există în registru.');
  if (r.anulat_la) throw new HttpError(409, 'Numărul este deja anulat.');
  const motiv = curat(req.body?.motiv, 300);
  if (motiv.length < 3) throw new HttpError(400, 'Scrieți motivul anulării.');
  run("UPDATE reg_randuri SET anulat_la = datetime('now'), anulat_motiv = ? WHERE id = ?", motiv, r.id);
  log(req.user.id, orgId, 'registru: număr anulat', { nr: nrText(r), motiv });
  res.json({ ok: true });
});

router.get('/orgs/:orgId/registru.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const an = Number(req.query.an) || Number(azi().slice(0, 4));
  const luna = /^\d{4}-(0[1-9]|1[0-2])$/.test(String(req.query.luna || '')) ? String(req.query.luna) : '';
  const scoala = one('SELECT name FROM organizations WHERE id = ?', orgId)?.name || '';
  const { csv } = require('../csv');
  const rows = randuri(orgId, { an, luna }).reverse();
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="registru-intrari-iesiri-${luna || an}.csv"`);
  res.send(csv([
    [`Registrul de intrări-ieșiri · ${scoala} · ${luna ? luna.split('-').reverse().join('.') : an}`],
    [],
    ['Nr.', 'Data', 'Intrare / ieșire', 'De la / către', 'Conținutul pe scurt', 'Repartizat', 'Termen', 'Dosar', 'Răspuns la', 'Răspunsuri', 'Stare'],
    ...rows.map((r) => [r.nr, r.data.split('-').reverse().join('.'), TIPURI[r.tip], r.emitent, r.continut, r.repartizat || '', r.termen ? r.termen.split('-').reverse().join('.') : '',
      r.dosar || '', r.raspuns_la_text || '', r.raspunsuri.join(', '), r.anulat_la ? `ANULAT: ${r.anulat_motiv}` : r.rezolvat_la ? 'rezolvat' : '']),
  ]));
});

// ---------- adeverințele ----------
/** Modelele școlii: ale noastre, înlocuite de textul școlii acolo unde l-a schimbat. */
function modele(orgId) {
  const proprii = new Map(all('SELECT cheie, titlu, text, updated_at FROM adev_modele WHERE org_id = ?', orgId).map((m) => [m.cheie, m]));
  return Object.entries(MODELE).map(([cheie, m]) => {
    const p = proprii.get(cheie);
    return { cheie, titlu: p?.titlu || m.titlu, text: p?.text || m.text, scop: m.scop, schimbat: !!p, implicit: { titlu: m.titlu, text: m.text } };
  });
}

/** Datele școlii pentru antet și semnături. */
function scoala(orgId) {
  const o = one('SELECT id, name, city, county, address, phone, email, cui FROM organizations WHERE id = ?', orgId);
  const director = one("SELECT u.name FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.role = 'director' AND m.active = 1 ORDER BY m.user_id LIMIT 1", orgId)?.name || '';
  return { nume: o.name, localitatea: o.city || '', judetul: o.county || '', adresa: o.address || '', telefon: o.phone || '', email: o.email || '', cui: o.cui || '', director };
}

/** Textul adeverinței cu datele salvate; {identificare} și {domiciliu} rămân pentru tipărire (nu ajung pe server). */
function completeaza(text, d) {
  return String(text).replace(/\{(\w+)\}/g, (m, k) => (k === 'identificare' || k === 'domiciliu' ? m : d[k] != null ? d[k] : m));
}

router.get('/orgs/:orgId/adeverinte-elevi', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const clase = all('SELECT id, grade, letter FROM classes WHERE org_id = ? AND active = 1 ORDER BY grade, letter', orgId);
  const elevi = all('SELECT id, class_id, first_name, last_name, gender FROM students WHERE org_id = ? AND active = 1 AND class_id IS NOT NULL ORDER BY last_name, first_name', orgId);
  const pe = new Map();
  for (const e of elevi) (pe.get(e.class_id) || pe.set(e.class_id, []).get(e.class_id)).push({ id: e.id, nume: `${e.last_name} ${e.first_name}`, gen: e.gender });
  res.json({
    scoala: scoala(orgId),
    an_scolar: currentSchoolYear(),
    modele: modele(orgId),
    campuri: CAMPURI,
    clase: clase.map((c) => ({ id: c.id, nume: className(c), elevi: pe.get(c.id) || [] })).filter((c) => c.elevi.length),
    emise: all(
      `SELECT a.id, a.elev, a.clasa, a.titlu, a.scop, a.cod, a.created_at, r.nr, r.data, r.anulat_la FROM adev_emise a
         JOIN reg_randuri r ON r.id = a.reg_id WHERE a.org_id = ? ORDER BY a.id DESC LIMIT 50`,
      orgId,
    ).map((a) => ({ ...a, numar: nrText(a), anulata: !!a.anulat_la })),
  });
});

/** Textul școlii pentru un model (sau înapoi la al nostru, cu `implicit: true`). */
router.put('/orgs/:orgId/adeverinte-elevi/modele/:cheie', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const cheie = String(req.params.cheie);
  if (!MODELE[cheie]) throw new HttpError(404, 'Modelul nu există.');
  if (req.body?.implicit === true) {
    run('DELETE FROM adev_modele WHERE org_id = ? AND cheie = ?', orgId, cheie);
    log(req.user.id, orgId, 'adeverințe: model readus la cel inițial', { model: cheie });
    return res.json({ modele: modele(orgId) });
  }
  const titlu = curat(req.body?.titlu, 80);
  const text = String(req.body?.text ?? '').replace(/\r\n/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').trim().slice(0, 3000);
  if (titlu.length < 3) throw new HttpError(400, 'Scrieți titlul modelului.');
  if (text.length < 20) throw new HttpError(400, 'Scrieți textul adeverinței.');
  if (!text.includes('{elev}')) throw new HttpError(400, 'Textul trebuie să conțină {elev}, locul unde se scrie numele elevului.');
  const necunoscute = [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).filter((k) => !CAMPURI.includes(k));
  if (necunoscute.length) throw new HttpError(400, `Câmpuri necunoscute în text: {${[...new Set(necunoscute)].join('}, {')}}.`);
  run(`INSERT INTO adev_modele (org_id, cheie, titlu, text, updated_by) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(org_id, cheie) DO UPDATE SET titlu = excluded.titlu, text = excluded.text, updated_by = excluded.updated_by, updated_at = datetime('now')`,
    orgId, cheie, titlu, text, req.user.id);
  log(req.user.id, orgId, 'adeverințe: model schimbat', { model: cheie });
  res.json({ modele: modele(orgId) });
});

/** Emite adeverințele: câte un număr din registru și un cod de verificare pentru fiecare elev ales. */
router.post('/orgs/:orgId/adeverinte-elevi', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const m = modele(orgId).find((x) => x.cheie === String(req.body?.model || ''));
  if (!m) throw new HttpError(400, 'Alegeți modelul adeverinței.');
  const scop = curat(req.body?.scop, 200);
  if (scop.length < 3) throw new HttpError(400, 'Scrieți la ce îi servește adeverința („pentru a-i servi la…”).');
  const ids = [...new Set((Array.isArray(req.body?.elevi) ? req.body.elevi : []).map(Number).filter(Boolean))];
  if (!ids.length) throw new HttpError(400, 'Alegeți cel puțin un elev.');
  if (ids.length > MAX_ADEVERINTE) throw new HttpError(400, `Se pot face cel mult ${MAX_ADEVERINTE} de adeverințe deodată.`);
  const elevi = ids.map((id) => one(
    `SELECT s.id, s.first_name, s.last_name, s.gender, c.grade, c.letter FROM students s JOIN classes c ON c.id = s.class_id
      WHERE s.id = ? AND s.org_id = ? AND s.active = 1`, id, orgId));
  if (elevi.some((e) => !e)) throw new HttpError(400, 'Un elev ales nu este în școală.');
  const sc = scoala(orgId);
  const an_scolar = currentSchoolYear().replace('-', '–');
  const data = azi();
  const emise = tx(() => elevi.map((e) => {
    const elev = `${e.last_name} ${e.first_name}`;
    const clasa = className(e);
    const f = e.gender === 'F';
    const text = completeaza(m.text, { elevul: f ? 'eleva' : 'elevul', inscris: f ? 'înscrisă' : 'înscris', elev, clasa: clasa.replace(/^Clasa /, ''), an_scolar, scoala: sc.nume, localitatea: sc.localitatea, scop });
    const reg = inregistreaza(orgId, { tip: 'iesire', data, emitent: `${elev} (${clasa}), la cerere`, continut: `${m.titlu}: ${scop}`.slice(0, 500), repartizat: null, termen: null, dosar: null, raspuns_la: null, document_id: null }, req.user.id);
    const cod = `AE-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const id = Number(run('INSERT INTO adev_emise (org_id, reg_id, student_id, elev, clasa, model, titlu, scop, text, cod, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      orgId, reg.id, e.id, elev, clasa, m.cheie, m.titlu, scop, text, cod, req.user.id).lastInsertRowid);
    return { id, student_id: e.id, elev, clasa, gen: e.gender, titlu: m.titlu, text, cod, nr: reg.nr, data: reg.data, numar: nrText(reg) };
  }));
  log(req.user.id, orgId, 'adeverințe emise', { model: m.cheie, cate: emise.length, numere: emise.map((x) => x.numar).join(', ') });
  const secretar = orgRole(req.user, orgId) === 'secretariat' ? req.user.name : '';
  res.status(201).json({ scoala: sc, secretar, adeverinte: emise });
});

/** O adeverință emisă, pentru retipărire (cu același număr și același cod). */
router.get('/orgs/:orgId/adeverinte-elevi/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereSecretariat(req, orgId);
  const a = one('SELECT a.*, r.nr, r.data, r.anulat_la FROM adev_emise a JOIN reg_randuri r ON r.id = a.reg_id WHERE a.id = ? AND a.org_id = ?', Number(req.params.id), orgId);
  if (!a) throw new HttpError(404, 'Adeverința nu există.');
  const gen = one('SELECT gender FROM students WHERE id = ?', a.student_id)?.gender || 'M';
  const cine = one('SELECT u.name, m.role FROM users u LEFT JOIN org_members m ON m.user_id = u.id AND m.org_id = ? WHERE u.id = ?', orgId, a.created_by);
  res.json({
    scoala: scoala(orgId),
    secretar: cine?.role === 'secretariat' ? cine.name : '',
    adeverinte: [{ elev: a.elev, clasa: a.clasa, gen, titlu: a.titlu, text: a.text, cod: a.cod, nr: a.nr, data: a.data, numar: nrText(a), anulata: !!a.anulat_la }],
  });
});

// ---------- verificarea publică (fără cont, fără date despre elev) ----------
const pub = express.Router();
pub.get('/adeverinte-scoala/:cod', (req, res) => {
  const a = one(
    `SELECT a.cod, a.titlu, a.created_at, r.nr, r.data, r.anulat_la, o.name AS scoala, o.city FROM adev_emise a
       JOIN reg_randuri r ON r.id = a.reg_id JOIN organizations o ON o.id = a.org_id WHERE a.cod = ?`,
    String(req.params.cod).toUpperCase().slice(0, 20),
  );
  if (!a) throw new HttpError(404, 'Nu există nicio adeverință cu acest cod.');
  res.json({ cod: a.cod, titlu: a.titlu, numar: nrText(a), data: a.data, scoala: a.scoala, localitatea: a.city || '', anulata: !!a.anulat_la });
});

module.exports = { router, pub, MODELE, CAMPURI, TIPURI, urmatorul, inregistreaza, randuri, termene, modele, completeaza, nrText };
