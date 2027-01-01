'use strict';
// 📅 Forexebug: calendarul raportărilor și reconcilierea plăților cu execuția raportată.
// Raportările se întocmesc, se semnează și se depun tot în Forexebug: platforma nu depune nimic. Aici:
//   - lista formularelor pe care le depune școala (cod, denumire, lunar / trimestrial / anual, ziua termenului),
//     trecută de contabil; lista „obișnuită” se adaugă doar la cerere și e marcată „de verificat cu contabilul”;
//   - pentru fiecare perioadă: termenul (mutat pe prima zi lucrătoare dacă pică în weekend sau de sărbătoare) și starea depunerii
//     (depus, validat, respins, cu numărul / recipisa și observațiile), cu alertele pentru întârzieri și termene apropiate;
//   - reconcilierea: pe lună, sursă și articol, cât s-a plătit în ALOP (dosare plătite în luna aceea) față de cât s-a
//     raportat ca plătit în Forexebug (introdus de contabil); diferențele ies în evidență.
const express = require('express');
const { one, all, run, log, db, tx } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { str, oneOf } = require('../validate');
const { SURSE, lei, eContabil } = require('./alop');

db.exec(`CREATE TABLE IF NOT EXISTS fx_formulare (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  cod           TEXT NOT NULL,
  denumire      TEXT NOT NULL DEFAULT '',
  periodicitate TEXT NOT NULL,
  zi_termen     INTEGER NOT NULL,
  luna_termen   INTEGER,
  de_verificat  INTEGER NOT NULL DEFAULT 0,
  activ         INTEGER NOT NULL DEFAULT 1,
  UNIQUE (org_id, cod)
);
CREATE TABLE IF NOT EXISTS fx_depuneri (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  formular_id INTEGER NOT NULL REFERENCES fx_formulare(id) ON DELETE CASCADE,
  perioada    TEXT NOT NULL,
  stare       TEXT NOT NULL,
  data        TEXT NOT NULL,
  referinta   TEXT NOT NULL DEFAULT '',
  observatii  TEXT NOT NULL DEFAULT '',
  user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (formular_id, perioada)
);
CREATE TABLE IF NOT EXISTS fx_executie (
  org_id  INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an      INTEGER NOT NULL,
  luna    INTEGER NOT NULL,
  sursa   TEXT NOT NULL,
  articol TEXT NOT NULL,
  platit  INTEGER NOT NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, an, luna, sursa, articol)
);`);

const PERIODICITATI = { lunar: 'Lunar', trimestrial: 'Trimestrial', anual: 'Anual' };
const STARI = { depus: 'Depus', validat: 'Validat', respins: 'Respins' };
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
// Lista „obișnuită”, din notițele noastre (docs/contabilitate.md). Nu e verificată pe actul normativ: o adăugăm doar
// la cerere, marcată „de verificat”, iar contabilul o corectează.
const OBISNUITE = [
  ['F1118', 'Plățile restante', 'lunar', 5],
  ['F1115', '', 'lunar', 20],
  ['F1102', '', 'lunar', 20],
  ['F1144', '', 'trimestrial', 25],
];

/** Data ca text ISO (fără fus orar). */
const iso = (d) => `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
/** Paștele ortodox (algoritmul lui Meeus pentru calendarul iulian, plus 13 zile: valabil 1900–2099). */
function pasteOrtodox(an) {
  const a = an % 4, b = an % 7, c = an % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const luna = Math.floor((d + e + 114) / 31);
  const zi = ((d + e + 114) % 31) + 1;
  return new Date(Date.UTC(an, luna - 1, zi + 13));
}
/** Sărbătorile legale (Codul muncii, art. 139), ca zile ISO. */
function sarbatori(an) {
  const fixe = ['01-01', '01-02', '01-06', '01-07', '01-24', '05-01', '06-01', '08-15', '11-30', '12-01', '12-25', '12-26'].map((x) => `${an}-${x}`);
  const p = pasteOrtodox(an);
  const plus = (k) => iso(new Date(p.getTime() + k * 864e5));
  return new Set([...fixe, plus(-2), plus(0), plus(1), plus(49), plus(50)]);
}
/** Ziua `zi` din luna (an, luna 1–12), cel mult ultima zi a lunii; dacă e nelucrătoare (weekend sau sărbătoare
 *  legală), trece pe următoarea zi lucrătoare. */
function termen(an, luna, zi) {
  while (luna > 12) (luna -= 12), an++;
  const ultima = new Date(Date.UTC(an, luna, 0)).getUTCDate();
  const d = new Date(Date.UTC(an, luna - 1, Math.min(zi, ultima)));
  while ([0, 6].includes(d.getUTCDay()) || sarbatori(d.getUTCFullYear()).has(iso(d))) d.setUTCDate(d.getUTCDate() + 1);
  return iso(d);
}

/** Perioadele unui formular într-un an, cu termenul fiecăreia. */
function perioade(f, an) {
  if (f.periodicitate === 'lunar') return LUNI.map((l, i) => ({ perioada: `${an}-${String(i + 1).padStart(2, '0')}`, text: `${l} ${an}`, termen: termen(an, i + 2, f.zi_termen) }));
  if (f.periodicitate === 'trimestrial') return [1, 2, 3, 4].map((t) => ({ perioada: `${an}-T${t}`, text: `trimestrul ${['I', 'II', 'III', 'IV'][t - 1]} ${an}`, termen: termen(an, t * 3 + 1, f.zi_termen) }));
  return [{ perioada: `${an}`, text: `anul ${an}`, termen: termen(an + 1, f.luna_termen || 1, f.zi_termen) }];
}

const router = express.Router();
router.use(requireUser);
function cereAcces(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!['superadmin', 'director', 'secretariat', 'contabilitate'].includes(orgRole(req.user, orgId))) throw new HttpError(403, 'Calendarul Forexebug îl văd directorul, contabilitatea și secretariatul.');
}
function cereContabil(req, orgId) {
  if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Raportările le trece contabilitatea.');
}
const azi = () => iso(new Date());
// anul deschis implicit: în ianuarie se închide anul trecut (raportările pe decembrie și cele anuale au termenul acum)
const anDeLucru = (d = new Date()) => (d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear());
const zileIntre = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

function calendar(orgId, an) {
  const forms = all('SELECT * FROM fx_formulare WHERE org_id = ? AND activ = 1 ORDER BY cod', orgId);
  const dep = new Map(all('SELECT * FROM fx_depuneri WHERE org_id = ?', orgId).map((d) => [`${d.formular_id}|${d.perioada}`, d]));
  const z = azi();
  const termene = [];
  for (const f of forms)
    for (const p of perioade(f, an)) {
      const d = dep.get(`${f.id}|${p.perioada}`);
      const zile = zileIntre(z, p.termen);
      const facut = d && d.stare !== 'respins';
      const situatie = d ? d.stare : zile < 0 ? 'intarziat' : zile <= 5 ? 'curand' : zile <= 40 ? 'urmeaza' : 'viitor';
      termene.push({ formular_id: f.id, cod: f.cod, denumire: f.denumire, de_verificat: !!f.de_verificat, ...p, zile, situatie, depunere: d || null, alerta: !facut && zile <= 5 });
    }
  termene.sort((a, b) => a.termen.localeCompare(b.termen) || a.cod.localeCompare(b.cod));
  return { forms, termene };
}

/** Plățile din ALOP pe lună, sursă și articol (data plății = pasul „plata”), puse lângă ce s-a raportat. */
function reconciliere(orgId, an) {
  const plati = all(
    `SELECT CAST(substr(p.created_at, 6, 2) AS INTEGER) AS luna, d.sursa, d.articol, SUM(COALESCE(d.lichidat, d.suma)) AS alop
       FROM alop_dosare d JOIN alop_pasi p ON p.dosar_id = d.id AND p.pas = 'plata'
      WHERE d.org_id = ? AND d.stare = 'platit' AND substr(p.created_at, 1, 4) = ?
      GROUP BY luna, d.sursa, d.articol`,
    orgId, String(an),
  );
  const rap = all('SELECT luna, sursa, articol, platit FROM fx_executie WHERE org_id = ? AND an = ?', orgId, an);
  const m = new Map();
  const k = (r) => `${r.luna}|${r.sursa}|${r.articol}`;
  for (const p of plati) m.set(k(p), { luna: p.luna, sursa: p.sursa, articol: p.articol, alop: p.alop, raportat: null });
  for (const r of rap) m.set(k(r), { ...(m.get(k(r)) || { luna: r.luna, sursa: r.sursa, articol: r.articol, alop: 0 }), raportat: r.platit });
  return [...m.values()]
    .map((r) => ({ ...r, luna_text: LUNI[r.luna - 1], sursa_text: SURSE[r.sursa], diferenta: r.raportat == null ? null : r.raportat - r.alop }))
    .sort((a, b) => a.luna - b.luna || a.sursa.localeCompare(b.sursa) || a.articol.localeCompare(b.articol));
}

router.get('/orgs/:orgId/forexebug', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || anDeLucru();
  const { forms, termene } = calendar(orgId, an);
  const rec = reconciliere(orgId, an);
  res.json({
    an,
    azi: azi(),
    eu: { contabil: eContabil(req.user, orgId) },
    surse: SURSE,
    periodicitati: PERIODICITATI,
    stari: STARI,
    formulare: forms.map((f) => ({ ...f, periodicitate_text: PERIODICITATI[f.periodicitate] })),
    termene,
    alerte: termene.filter((t) => t.alerta),
    reconciliere: rec,
    diferente: rec.filter((r) => r.diferenta != null && r.diferenta !== 0).length,
    neraportate: rec.filter((r) => r.raportat == null).length,
  });
});

/** Un formular nou sau corectat (codul e cheia). */
router.put('/orgs/:orgId/forexebug/formulare', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const b = req.body || {};
  const cod = str(b.cod, 'Codul formularului', { max: 20 }).toUpperCase().replace(/\s/g, '');
  if (!/^[A-Z0-9._-]+$/.test(cod)) throw new HttpError(400, 'Codul are doar litere, cifre și semnele . _ -');
  const denumire = str(b.denumire, 'Denumirea', { required: false, max: 160 }) || '';
  const periodicitate = oneOf(b.periodicitate, 'Periodicitatea', Object.keys(PERIODICITATI));
  const zi = Number(b.zi_termen);
  if (!Number.isInteger(zi) || zi < 1 || zi > 31) throw new HttpError(400, 'Ziua termenului: un număr de la 1 la 31.');
  const luna = periodicitate === 'anual' ? Number(b.luna_termen) || 1 : null;
  if (luna != null && (luna < 1 || luna > 12)) throw new HttpError(400, 'Luna termenului: de la 1 la 12.');
  run(
    `INSERT INTO fx_formulare (org_id, cod, denumire, periodicitate, zi_termen, luna_termen, de_verificat, activ) VALUES (?, ?, ?, ?, ?, ?, 0, 1)
     ON CONFLICT(org_id, cod) DO UPDATE SET denumire = excluded.denumire, periodicitate = excluded.periodicitate, zi_termen = excluded.zi_termen,
       luna_termen = excluded.luna_termen, de_verificat = 0, activ = 1`,
    orgId, cod, denumire, periodicitate, zi, luna,
  );
  log(req.user.id, orgId, 'Forexebug: formular', { cod });
  res.json({ ok: true });
});

router.delete('/orgs/:orgId/forexebug/formulare/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const r = run('UPDATE fx_formulare SET activ = 0 WHERE id = ? AND org_id = ? AND activ = 1', Number(req.params.id), orgId);
  if (!r.changes) throw new HttpError(404, 'Formularul nu mai există în listă.');
  res.json({ ok: true });
});

/** Lista obișnuită, marcată „de verificat”: nu înlocuiește ce a trecut deja contabilul. */
router.post('/orgs/:orgId/forexebug/formulare/obisnuite', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  let n = 0;
  for (const [cod, denumire, periodicitate, zi] of OBISNUITE) {
    n += Number(run('INSERT OR IGNORE INTO fx_formulare (org_id, cod, denumire, periodicitate, zi_termen, de_verificat) VALUES (?, ?, ?, ?, ?, 1)', orgId, cod, denumire, periodicitate, zi).changes);
  }
  res.json({ ok: true, adaugate: n });
});

/** Starea depunerii pentru o perioadă: depus, validat, respins (sau ștearsă). */
router.put('/orgs/:orgId/forexebug/depuneri', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const b = req.body || {};
  const f = one('SELECT * FROM fx_formulare WHERE id = ? AND org_id = ?', Number(b.formular_id), orgId);
  if (!f) throw new HttpError(404, 'Formularul nu există.');
  const perioada = str(b.perioada, 'Perioada', { max: 10 });
  const an = Number(perioada.slice(0, 4));
  if (!perioade(f, an).some((p) => p.perioada === perioada)) throw new HttpError(400, 'Perioada nu se potrivește cu formularul.');
  if (b.stare === '' || b.stare == null) {
    run('DELETE FROM fx_depuneri WHERE formular_id = ? AND perioada = ?', f.id, perioada);
    return res.json({ ok: true });
  }
  const stare = oneOf(b.stare, 'Starea', Object.keys(STARI));
  const data = str(b.data, 'Data', { max: 10 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(Date.parse(data))) throw new HttpError(400, 'Data nu e corectă.');
  const referinta = str(b.referinta, 'Numărul / recipisa', { required: false, max: 80 }) || '';
  const observatii = str(b.observatii, stare === 'respins' ? 'Motivul respingerii' : 'Observațiile', { required: stare === 'respins', max: 300 }) || '';
  run(
    `INSERT INTO fx_depuneri (org_id, formular_id, perioada, stare, data, referinta, observatii, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(formular_id, perioada) DO UPDATE SET stare = excluded.stare, data = excluded.data, referinta = excluded.referinta,
       observatii = excluded.observatii, user_id = excluded.user_id, updated_at = datetime('now')`,
    orgId, f.id, perioada, stare, data, referinta, observatii, req.user.id,
  );
  log(req.user.id, orgId, 'Forexebug: depunere', { cod: f.cod, perioada, stare });
  res.json({ ok: true });
});

/** Plățile raportate în Forexebug pe o lună, sursă și articol (gol = șterge). */
router.put('/orgs/:orgId/forexebug/executie', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const b = req.body || {};
  const an = Number(b.an);
  const luna = Number(b.luna);
  if (!Number.isInteger(an) || an < 2020 || an > 2100 || !Number.isInteger(luna) || luna < 1 || luna > 12) throw new HttpError(400, 'Luna nu e corectă.');
  const sursa = oneOf(b.sursa, 'Sursa de finanțare', Object.keys(SURSE));
  const articol = str(b.articol, 'Articolul bugetar', { max: 80 });
  const t = String(b.platit ?? '').trim();
  if (!t) {
    run('DELETE FROM fx_executie WHERE org_id = ? AND an = ? AND luna = ? AND sursa = ? AND articol = ?', orgId, an, luna, sursa, articol);
    return res.json({ ok: true });
  }
  const n = Number(t.replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
  if (!Number.isFinite(n) || n < 0 || n > 1e10) throw new HttpError(400, 'Suma raportată: scrieți o sumă în lei.');
  run(
    `INSERT INTO fx_executie (org_id, an, luna, sursa, articol, platit, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(org_id, an, luna, sursa, articol) DO UPDATE SET platit = excluded.platit, user_id = excluded.user_id, updated_at = datetime('now')`,
    orgId, an, luna, sursa, articol, Math.round(n * 100), req.user.id,
  );
  res.json({ ok: true });
});

router.get('/orgs/:orgId/forexebug-csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || anDeLucru();
  const { termene } = calendar(orgId, an);
  const { csv } = require('../csv');
  const SIT = { intarziat: 'Întârziat', curand: 'Termen apropiat', urmeaza: 'Urmează', viitor: 'Mai târziu', ...STARI };
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="forexebug-${an}.csv"`);
  res.send(csv([
    [`Calendarul raportărilor Forexebug și reconcilierea plăților · ${an} (tabel de lucru)`],
    [],
    ['Formularul', 'Denumirea', 'Perioada', 'Termenul', 'Situația', 'Data', 'Numărul / recipisa', 'Observații'],
    ...termene.map((t) => [t.cod, t.denumire, t.text, t.termen, SIT[t.situatie], t.depunere?.data || '', t.depunere?.referinta || '', t.depunere?.observatii || '']),
    [],
    ['Luna', 'Sursa', 'Articolul', 'Plătit în ALOP (lei)', 'Raportat în Forexebug (lei)', 'Diferența (lei)'],
    ...reconciliere(orgId, an).map((r) => [r.luna_text, r.sursa_text, r.articol, lei(r.alop), r.raportat == null ? '' : lei(r.raportat), r.diferenta == null ? '' : lei(r.diferenta)]),
  ]));
});

module.exports = { router, termen, perioade, anDeLucru, OBISNUITE, pasteOrtodox, sarbatori };
