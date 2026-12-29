'use strict';
// ⏱️ Pontajul: fiecare om al școlii (profesori, personalul de proiect PRIMII, secretariat, contabilitate) își trece
// orele lucrate pe zile, cu activitatea. Directorul, secretariatul, contabilitatea și conducerea proiectului
// (coordonatorul, responsabilul financiar) văd pontajul tuturor și îl descarcă pentru Excel, pe luni.
// ✍️ Semnătura directorului: pe persoană și lună. Se păstrează orele semnate (rândurile și amprenta lor), ca o schimbare
// de după semnare să se vadă; luna semnată e blocată până când directorul retrage semnătura (trecut în jurnal).
// E o semnătură internă, în platformă, nu o semnătură electronică calificată.
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run, tx, log, db } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole, isOrgAdmin } = require('../auth');
const { str } = require('../validate');
require('../structuri'); // tabelul gr_structuri (grădinițele-structură ale școlii)

db.exec(`CREATE TABLE IF NOT EXISTS pontaj (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  ore        REAL NOT NULL,
  activitate TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_pontaj ON pontaj(org_id, zi);
CREATE TABLE IF NOT EXISTS pontaj_semnaturi (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  luna       TEXT NOT NULL,
  ore        REAL NOT NULL,
  randuri    INTEGER NOT NULL,
  continut   TEXT NOT NULL,
  amprenta   TEXT NOT NULL,
  semnat_de  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  semnat_la  TEXT NOT NULL DEFAULT (datetime('now')),
  retras_de  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  retras_la  TEXT,
  motiv      TEXT
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_pontaj_semn ON pontaj_semnaturi(org_id, user_id, luna) WHERE retras_la IS NULL;`);
// 🧸 grădinița-structură: educatoarele ei își trec orele la școala coordonatoare (Flavian, 28.12: „Da”); rândul ține minte
// din ce grădiniță vin, ca școala să le vadă separat
if (!all('PRAGMA table_info(pontaj)').some((c) => c.name === 'structura_id')) db.exec('ALTER TABLE pontaj ADD COLUMN structura_id INTEGER REFERENCES organizations(id) ON DELETE SET NULL');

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
/** Grădinița-structură a școlii `scoalaId` în care lucrează omul (sau null): de acolo își trece pontajul la școală. */
const structuraLa = (user, scoalaId) => one(
  `SELECT o.id, o.name, m.role FROM gr_structuri s JOIN organizations o ON o.id = s.gradinita_id AND o.active = 1
     JOIN org_members m ON m.org_id = o.id AND m.user_id = ? AND m.active = 1 WHERE s.scoala_id = ? ORDER BY o.id LIMIT 1`, user.id, scoalaId) || null;
/** Școala coordonatoare a unei grădinițe-structură (sau null). */
const scoalaCoordonatoare = (orgId) => one(`SELECT o.id, o.name FROM gr_structuri s JOIN organizations o ON o.id = s.scoala_id AND o.active = 1 WHERE s.gradinita_id = ?`, orgId) || null;
/** Cine își trece orele aici: oamenii școlii și educatoarele grădinițelor-structură ale ei. Întoarce structura (sau null). */
function cerePontaj(user, orgId) {
  if (orgRole(user, orgId)) return null;
  const st = structuraLa(user, orgId);
  if (!st) requireOrgMember(user, orgId, { personal: true }); // aruncă „Nu faci parte din această școală.”
  return st;
}
const intrari = (orgId, luna, userId = null) =>
  all(
    `SELECT p.id, p.user_id, p.zi, p.ore, p.activitate, u.name, COALESCE(m.role, gm.role) AS role, g.name AS structura FROM pontaj p
       JOIN users u ON u.id = p.user_id LEFT JOIN org_members m ON m.org_id = p.org_id AND m.user_id = p.user_id
       LEFT JOIN organizations g ON g.id = p.structura_id LEFT JOIN org_members gm ON gm.org_id = p.structura_id AND gm.user_id = p.user_id
      WHERE p.org_id = ? AND substr(p.zi, 1, 7) = ? ${userId ? 'AND p.user_id = ?' : ''} ORDER BY u.name, p.zi, p.id`,
    ...[orgId, luna, ...(userId ? [userId] : [])],
  );

// ---------- ✍️ semnătura directorului ----------
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const numeLuna = (l) => `${LUNI[Number(l.slice(5, 7)) - 1]} ${l.slice(0, 4)}`;
/** Orele unei persoane pe o lună, în ordine fixă, și amprenta lor (SHA-256): orice rând schimbat o schimbă. */
function instantaneu(orgId, userId, luna) {
  const r = all('SELECT zi, ore, activitate FROM pontaj WHERE org_id = ? AND user_id = ? AND substr(zi, 1, 7) = ? ORDER BY zi, ore, activitate', orgId, userId, luna)
    .map((x) => [x.zi, x.ore, x.activitate]);
  const continut = JSON.stringify(r);
  return { randuri: r.length, ore: r.reduce((t, x) => t + x[1], 0), continut, amprenta: crypto.createHash('sha256').update(continut).digest('hex') };
}
const semnaturaActiva = (orgId, userId, luna) =>
  one(`SELECT s.*, u.name AS de_la FROM pontaj_semnaturi s LEFT JOIN users u ON u.id = s.semnat_de
        WHERE s.org_id = ? AND s.user_id = ? AND s.luna = ? AND s.retras_la IS NULL`, orgId, userId, luna);
/** Starea lunii pentru o persoană: nesemnat, semnat (orele sunt cele semnate) sau modificat după semnare. */
function stareSemnatura(orgId, userId, luna) {
  const s = semnaturaActiva(orgId, userId, luna);
  if (!s) return { stare: 'nesemnat' };
  const acum = instantaneu(orgId, userId, luna);
  return { id: s.id, stare: acum.amprenta === s.amprenta ? 'semnat' : 'modificat', semnat_de: s.de_la || 'director', semnat_la: s.semnat_la, ore_semnate: s.ore, ore_acum: acum.ore };
}
const laOra = (s) =>
  new Date(`${String(s).replace(' ', 'T')}Z`).toLocaleString('ro-RO', { timeZone: 'Europe/Bucharest', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
/** Textul stării, pentru CSV și rapoarte. */
function textSemnatura(st) {
  if (st.stare === 'nesemnat') return 'Nesemnat';
  const cine = `semnat de ${st.semnat_de} la ${laOra(st.semnat_la)}`;
  return st.stare === 'semnat' ? `Semnat (${cine})` : `Modificat după semnare (${cine})`;
}
/** Luna e semnată: orele nu se mai adaugă și nu se mai șterg până când directorul retrage semnătura. */
function cereNesemnat(orgId, userId, zi) {
  const s = semnaturaActiva(orgId, userId, zi.slice(0, 7));
  if (s) throw new HttpError(409, `Pontajul pe ${numeLuna(zi.slice(0, 7))} e semnat de director (${s.de_la || 'director'}). Pentru o schimbare, directorul retrage întâi semnătura.`);
}
/** Semnează luna unei persoane. Întoarce „semnat”, „fara_ore” sau „deja” (semnată deja, cu aceleași ore). */
function semneazaLuna(orgId, userId, luna, deCine) {
  const acum = instantaneu(orgId, userId, luna);
  if (!acum.randuri) return 'fara_ore';
  const vechi = semnaturaActiva(orgId, userId, luna);
  if (vechi && vechi.amprenta === acum.amprenta) return 'deja';
  // semnat din nou după o schimbare: semnătura veche rămâne în istoric, retrasă
  if (vechi) run("UPDATE pontaj_semnaturi SET retras_de = ?, retras_la = datetime('now'), motiv = 'Semnat din nou după modificări' WHERE id = ?", deCine, vechi.id);
  run('INSERT INTO pontaj_semnaturi (org_id, user_id, luna, ore, randuri, continut, amprenta, semnat_de) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    orgId, userId, luna, acum.ore, acum.randuri, acum.continut, acum.amprenta, deCine);
  return 'semnat';
}
const cereDirector = (user, orgId) => {
  if (!isOrgAdmin(user, orgId)) throw new HttpError(403, 'Pontajul îl semnează doar directorul școlii.');
};

router.get('/orgs/:orgId/pontaj', (req, res) => {
  const orgId = Number(req.params.orgId);
  const st = cerePontaj(req.user, orgId);
  const luna = lunaValida(req.query.luna);
  const tot = !st && vedeTot(req.user, orgId);
  const out = (r) => ({ id: r.id, zi: r.zi, ore: r.ore, activitate: r.activitate });
  let persoane = null;
  if (tot) {
    const pe = new Map();
    for (const r of intrari(orgId, luna)) {
      if (!pe.has(r.user_id)) pe.set(r.user_id, { id: r.user_id, nume: r.name, rol: r.role, structura: r.structura || null, ore: 0, zile: new Set(), intrari: [] });
      const p = pe.get(r.user_id);
      p.ore += r.ore;
      p.zile.add(r.zi);
      p.intrari.push(out(r));
    }
    persoane = [...pe.values()].map((p) => ({ ...p, zile: p.zile.size, semnatura: stareSemnatura(orgId, p.id, luna) }));
  }
  res.json({
    luna,
    azi: azi(),
    vede_tot: tot,
    poate_semna: !st && isOrgAdmin(req.user, orgId),
    structura: st ? { id: st.id, name: st.name } : null, // pontajul meu, trecut din grădinița-structură
    la_scoala: st ? null : scoalaCoordonatoare(orgId), // grădinița e structură: pontajul se trece la școală
    eu: intrari(orgId, luna, req.user.id).map(out),
    semnatura_mea: stareSemnatura(orgId, req.user.id, luna),
    persoane,
  });
});

router.post('/orgs/:orgId/pontaj', (req, res) => {
  const orgId = Number(req.params.orgId);
  const st = cerePontaj(req.user, orgId);
  const sc = !st && scoalaCoordonatoare(orgId);
  if (sc) throw new HttpError(409, `Grădinița e structură a școlii „${sc.name}”: pontajul se trece la școală, din „⏱️ Pontajul meu”.`);
  const b = req.body || {};
  const zi = String(b.zi || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(zi) || Number.isNaN(Date.parse(zi))) throw new HttpError(400, 'Alegeți ziua.');
  if (zi > azi()) throw new HttpError(400, 'Nu se pot ponta zilele care n-au venit încă.');
  if (Date.parse(azi()) - Date.parse(zi) > ZILE_INAPOI * 864e5) throw new HttpError(400, 'Se pot completa doar ultimele două luni.');
  const ore = Math.round(Number(String(b.ore).replace(',', '.')) * 4) / 4;
  if (!(ore >= 0.25 && ore <= 12)) throw new HttpError(400, 'Orele: între 0,25 și 12.');
  const activitate = str(b.activitate, 'Activitatea', { max: 200 });
  cereNesemnat(orgId, req.user.id, zi);
  const deja = one('SELECT COALESCE(SUM(ore), 0) AS n FROM pontaj WHERE org_id = ? AND user_id = ? AND zi = ?', orgId, req.user.id, zi).n;
  if (deja + ore > MAX_ORE_ZI) throw new HttpError(400, `În ${zi} aveți deja ${deja} ore; o zi are cel mult ${MAX_ORE_ZI}.`);
  const r = run('INSERT INTO pontaj (org_id, user_id, zi, ore, activitate, structura_id) VALUES (?, ?, ?, ?, ?, ?)', orgId, req.user.id, zi, ore, activitate, st ? st.id : null);
  log(req.user.id, orgId, 'pontaj', { zi, ore, activitate });
  res.status(201).json({ intrare: { id: Number(r.lastInsertRowid), zi, ore, activitate } });
});

router.delete('/orgs/:orgId/pontaj/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cerePontaj(req.user, orgId);
  const p = one('SELECT * FROM pontaj WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!p) throw new HttpError(404, 'Rândul nu există.');
  if (p.user_id !== req.user.id) throw new HttpError(403, 'Puteți șterge doar orele trecute de dumneavoastră.');
  cereNesemnat(orgId, p.user_id, p.zi);
  run('DELETE FROM pontaj WHERE id = ?', p.id);
  log(req.user.id, orgId, 'pontaj șters', { zi: p.zi, ore: p.ore });
  res.json({ ok: true });
});

/** ✍️ Semnează pontajul: o persoană (`user_id`) sau toți cei cu ore în lună, care nu sunt încă semnați. */
router.post('/orgs/:orgId/pontaj/semnaturi', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  cereDirector(req.user, orgId);
  const luna = String(req.body?.luna || '');
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(luna)) throw new HttpError(400, 'Alegeți luna.');
  if (luna > azi().slice(0, 7)) throw new HttpError(400, 'Nu se poate semna o lună care n-a început.');
  const userId = req.body?.user_id != null ? Number(req.body.user_id) : null;
  const cine = userId
    ? [userId]
    : all('SELECT DISTINCT user_id FROM pontaj WHERE org_id = ? AND substr(zi, 1, 7) = ?', orgId, luna).map((r) => r.user_id);
  const semnate = [];
  tx(() => {
    for (const uid of cine) {
      const r = semneazaLuna(orgId, uid, luna, req.user.id);
      if (r === 'semnat') semnate.push(uid);
      else if (userId && r === 'fara_ore') throw new HttpError(400, `Persoana nu are ore trecute în ${numeLuna(luna)}.`);
      else if (userId) throw new HttpError(409, 'Pontajul pe luna aceasta e deja semnat.');
    }
  });
  for (const uid of semnate) log(req.user.id, orgId, 'pontaj semnat', { luna, user: uid });
  res.status(semnate.length ? 201 : 200).json({ semnate: semnate.length });
});

/** ↩️ Retrage semnătura: luna se deschide din nou pentru persoană; retragerea rămâne în istoric și în jurnal. */
router.post('/orgs/:orgId/pontaj/semnaturi/:id/retrage', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  cereDirector(req.user, orgId);
  const s = one('SELECT * FROM pontaj_semnaturi WHERE id = ? AND org_id = ? AND retras_la IS NULL', Number(req.params.id), orgId);
  if (!s) throw new HttpError(404, 'Semnătura nu există sau a fost retrasă deja.');
  const motiv = String(req.body?.motiv || '').trim().slice(0, 200) || null;
  run("UPDATE pontaj_semnaturi SET retras_de = ?, retras_la = datetime('now'), motiv = ? WHERE id = ?", req.user.id, motiv, s.id);
  log(req.user.id, orgId, 'semnătura pontajului retrasă', { luna: s.luna, user: s.user_id, motiv: motiv || '—' });
  res.json({ ok: true });
});

const ROL_TEXT = { director: 'Director', profesor: 'Profesor', secretariat: 'Secretariat', contabilitate: 'Contabilitate', proiect: 'Personal proiect' };
router.get('/orgs/:orgId/pontaj.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  requireOrgMember(req.user, orgId, { personal: true });
  if (!vedeTot(req.user, orgId)) throw new HttpError(403, 'Pontajul tuturor îl descarcă directorul, secretariatul, contabilitatea și conducerea proiectului.');
  const luna = lunaValida(req.query.luna);
  const { csv } = require('../csv');
  const stari = new Map();
  const semn = (uid) => (stari.has(uid) ? stari.get(uid) : stari.set(uid, textSemnatura(stareSemnatura(orgId, uid, luna))).get(uid));
  const rol = (r) => (r.structura ? `${r.role === 'profesor' ? 'Educatoare' : ROL_TEXT[r.role] || ''} · ${r.structura}` : ROL_TEXT[r.role] || '');
  const randuri = intrari(orgId, luna).map((r) => [r.name, rol(r), r.zi, String(r.ore).replace('.', ','), r.activitate, semn(r.user_id)]);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="pontaj-${luna}.csv"`);
  res.send(csv([['Persoana', 'Rolul', 'Ziua', 'Ore', 'Activitatea', 'Semnătura directorului (internă, în platformă)'], ...randuri]));
});

module.exports = { router, vedeTot, stareSemnatura, textSemnatura, semneazaLuna };
