'use strict';
// 📚 Datele de exemplu ale contabilității într-o școală adevărată (cerut de Flavian, 23 dec.: „bagă-mi niște date, ca să
// înțeleg fluxul”). Pe live nu există școala demo, deci administratorul platformei pune, din fișa școlii, aceleași date
// inventate ca în demo (server/seed-demo.js, incarcaExemplu): plata cu ora, ALOP și CFP, bugetul și CAB, plățile (OPME),
// Forexebug, salariile, rapoartele și documentele biroului. Textele scriu peste tot „exemplu” / „EXEMPLU-…”.
//
// Evidența: în `date_exemplu` stă fiecare rând pus (tabelul și cheia lui), ca ștergerea să scoată exact acele rânduri și
// nimic din ce a trecut școala. Rândurile noi se găsesc după rowid: totul se face într-o singură tranzacție, sincron, deci
// nimic altceva nu scrie între timp. Rândurile pe care școala le-a adăugat pe lângă un dosar de exemplu (un pas, o poziție
// într-un lot) pleacă odată cu el (ON DELETE CASCADE): țin de exemplu.
//
// Rutele: POST/DELETE /api/platform/orgs/:id/date-exemplu (doar administratorul platformei) și
// GET /api/orgs/:orgId/date-exemplu (oricine din școală: pentru banda „📚 Aici sunt date de exemplu…”).
const express = require('express');
const { db, one, all, run, tx, log } = require('./db');
const { HttpError, requireUser, requireSuperadmin, requireOrgMember } = require('./auth');

db.exec(`CREATE TABLE IF NOT EXISTS date_exemplu (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  tabel      TEXT NOT NULL,
  cheie      TEXT NOT NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_date_exemplu ON date_exemplu(org_id);`);

// tabelele în care pot ajunge datele de exemplu, de la părinți la copii (ștergerea merge invers);
// cele care nu ar trebui atinse (conturi, pontaj, echipa PRIMII) sunt și ele aici: orice rând nou se scoate la ștergere
const TABELE = [
  'users', 'org_members', 'contab_setari',
  'pco_externi', 'pco_ore', 'pco_luni', 'pontaj', 'pontaj_semnaturi',
  'alop_dosare', 'alop_pasi', 'cfp_vize',
  'buget_credite', 'buget_modificari',
  'contab_conturi', 'opme_loturi', 'opme_pozitii',
  'fx_formulare', 'fx_depuneri', 'fx_executie',
  'sal_variabile', 'sal_stat', 'sal_luni',
  'primii_echipa', 'primii_documente',
  'birou_categorii', 'birou_documente',
];
const MODULE = [
  ['pco', '🕐 Plata cu ora'],
  ['alop', '🧾 ALOP și CFP'],
  ['cab', '📑 Bugetul și CAB'],
  ['opme', '💸 Plăți (OPME)'],
  ['fx', '📅 Forexebug'],
  ['sal', '💶 Salarii (EduSAL)'],
  ['documente', '🗄️ Documentele biroului'],
];
// în ce tabel se vede fiecare modul (ca să spunem ce s-a pus și ce s-a sărit, pentru că școala avea deja date acolo)
const TABEL_MODUL = { pco: 'pco_ore', alop: 'alop_dosare', cab: 'buget_credite', opme: 'contab_conturi', fx: 'fx_formulare', sal: 'sal_stat', documente: 'birou_documente' };

const exista = (t) => !!one("SELECT 1 AS x FROM sqlite_master WHERE type = 'table' AND name = ?", t);
const cheiTabel = (t) => all(`PRAGMA table_info(${t})`).filter((c) => c.pk > 0).sort((a, b) => a.pk - b.pk).map((c) => c.name);

/** Câte rânduri de exemplu are școala, pe tabele. */
function stare(orgId) {
  const r = all('SELECT tabel, COUNT(*) AS n FROM date_exemplu WHERE org_id = ? GROUP BY tabel', orgId);
  const pe = Object.fromEntries(r.map((x) => [x.tabel, x.n]));
  const total = r.reduce((s, x) => s + x.n, 0);
  return {
    are: total > 0,
    randuri: total,
    module: MODULE.filter(([k]) => pe[TABEL_MODUL[k]]).map(([k, nume]) => ({ cheie: k, nume })),
    incarcat_la: total ? one('SELECT MIN(created_at) AS la FROM date_exemplu WHERE org_id = ?', orgId).la : null,
  };
}
const areExemplu = (orgId) => !!one('SELECT 1 AS x FROM date_exemplu WHERE org_id = ? LIMIT 1', orgId);

/** Pune datele de exemplu (o singură dată). `dirId`: contul școlii în numele căruia apar aprobările. */
function incarca(orgId, dirId, adminId) {
  const org = one('SELECT * FROM organizations WHERE id = ?', orgId);
  if (!org) throw new HttpError(404, 'Școala nu există.');
  if (org.name === 'Școala Gimnazială Demo') throw new HttpError(409, 'Școala demo are deja datele ei de demo.');
  if (areExemplu(orgId)) throw new HttpError(409, 'Școala are deja date de exemplu. Ștergeți-le întâi, dacă vreți să le puneți din nou.');
  const { incarcaExemplu } = require('./seed-demo');
  // tabelele modulelor (le creează rutele, la prima cerere)
  for (const r of ['pco', 'pontaj', 'alop', 'cab', 'opme', 'forexebug', 'edusal', 'primii', 'documente-birou']) require(`./routes/${r}`);
  const tabele = TABELE.filter(exista);
  return tx(() => {
    const inainte = Object.fromEntries(tabele.map((t) => [t, one(`SELECT COALESCE(MAX(rowid), 0) AS m FROM ${t}`).m]));
    const c = incarcaExemplu(orgId, dirId);
    let n = 0;
    for (const t of tabele) {
      const chei = cheiTabel(t);
      const sel = chei.length ? chei.join(', ') : 'rowid';
      for (const r of all(`SELECT ${sel} FROM ${t} WHERE rowid > ?`, inainte[t])) {
        run('INSERT INTO date_exemplu (org_id, tabel, cheie, created_by) VALUES (?, ?, ?, ?)', orgId, t, JSON.stringify(r), adminId);
        n += 1;
      }
    }
    if (!n) throw new HttpError(409, 'Școala are deja date proprii în toate modulele; nu am pus nimic peste ele.');
    const puse = MODULE.filter(([k]) => c[k]);
    const sarite = MODULE.filter((m) => !puse.includes(m));
    log(adminId, orgId, 'date de exemplu puse (contabilitate)', { randuri: n, module: puse.map((m) => m[0]) });
    return { randuri: n, puse: puse.map(([cheie, nume]) => ({ cheie, nume })), sarite: sarite.map(([cheie, nume]) => ({ cheie, nume })) };
  });
}

/** Scoate exact rândurile de exemplu ale școlii (copiii înaintea părinților). */
function sterge(orgId, adminId) {
  const randuri = all('SELECT id, tabel, cheie FROM date_exemplu WHERE org_id = ? ORDER BY id', orgId);
  if (!randuri.length) throw new HttpError(404, 'Școala nu are date de exemplu.');
  return tx(() => {
    let n = 0;
    const ordine = (t) => TABELE.indexOf(t);
    for (const r of [...randuri].sort((a, b) => ordine(b.tabel) - ordine(a.tabel) || b.id - a.id)) {
      if (!TABELE.includes(r.tabel) || !exista(r.tabel)) continue;
      const cheie = JSON.parse(r.cheie);
      const col = Object.keys(cheie);
      // pentru siguranță: rândurile cu org_id trebuie să fie ale acestei școli
      const cuOrg = all(`PRAGMA table_info(${r.tabel})`).some((c) => c.name === 'org_id');
      const unde = col.map((k) => `${k} = ?`).join(' AND ') + (cuOrg ? ' AND org_id = ?' : '');
      n += Number(run(`DELETE FROM ${r.tabel} WHERE ${unde}`, ...col.map((k) => cheie[k]), ...(cuOrg ? [orgId] : [])).changes);
    }
    run('DELETE FROM date_exemplu WHERE org_id = ?', orgId);
    log(adminId, orgId, 'date de exemplu șterse (contabilitate)', { randuri: n });
    return { sterse: n };
  });
}

// ---------- rutele ----------
const admin = express.Router();
admin.use(requireUser, requireSuperadmin);
admin.get('/orgs/:id/date-exemplu', (req, res) => {
  const orgId = Number(req.params.id);
  if (!one('SELECT 1 AS x FROM organizations WHERE id = ?', orgId)) throw new HttpError(404, 'Școala nu există.');
  const membri = all(
    `SELECT u.id, u.name, m.role FROM org_members m JOIN users u ON u.id = m.user_id
      WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 ORDER BY m.role = 'director' DESC, u.name`,
    orgId,
  );
  res.json({ ...stare(orgId), membri });
});
admin.post('/orgs/:id/date-exemplu', (req, res) => {
  const orgId = Number(req.params.id);
  const ales = req.body?.user_id ? Number(req.body.user_id) : null;
  const membru = (where, ...p) => one(`SELECT m.user_id AS id FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND u.active = 1 ${where} ORDER BY m.created_at, m.user_id LIMIT 1`, orgId, ...p)?.id;
  const dir = ales ? membru('AND m.user_id = ?', ales) : membru("AND m.role = 'director'") || membru('');
  if (ales && !dir) throw new HttpError(400, 'Contul ales nu face parte din școală.');
  if (!dir) throw new HttpError(400, 'Școala nu are încă niciun cont (director sau profesor). Adăugați întâi directorul.');
  res.status(201).json(incarca(orgId, dir, req.user.id));
});
admin.delete('/orgs/:id/date-exemplu', (req, res) => res.json(sterge(Number(req.params.id), req.user.id)));

const scoala = express.Router();
scoala.get('/orgs/:orgId/date-exemplu', requireUser, (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  res.json({ are: areExemplu(orgId) });
});

module.exports = { admin, scoala, incarca, sterge, stare, areExemplu, TABELE };
