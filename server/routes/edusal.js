'use strict';
// 💶 Salarii (EduSAL): datele de intrare ale lunii și verificarea statului primit. Salariile NU le calculăm: se
// calculează în EduSAL, ca să nu existe două surse de adevăr. Aici:
//   - variabilele lunii, pe persoană: concedii (de odihnă, medicale, fără plată), absențe, modificări de spor și de
//     încadrare, plus orele plătite cu ora aprobate (din PCO). Secretariatul (sau directorul) le trece și trimite luna
//     contabilității; contabilitatea o marchează „preluată în EduSAL”, iar luna se blochează;
//   - statul primit din EduSAL, lipit de contabil într-un tabel de lucru al nostru (nume, brut, net, ore PCO, zile CO,
//     zile CM), verificat cu variabilele lunii și cu luna trecută;
//   - din statul verificat, dosarul ALOP pentru salarii (propunerea de angajare), cu suma trecută de contabil.
// Formatul fișierelor EduSAL nu îl ghicim: tabelul de lucru are coloanele noastre, descrise în pagină.
const express = require('express');
const { one, all, run, log, db, tx } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { str, oneOf } = require('../validate');
const { SURSE, lei, bani, pas, eContabil } = require('./alop');

db.exec(`CREATE TABLE IF NOT EXISTS sal_variabile (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  luna       TEXT NOT NULL,
  persoana   TEXT NOT NULL,
  tip        TEXT NOT NULL,
  de_la      TEXT NOT NULL DEFAULT '',
  pana_la    TEXT NOT NULL DEFAULT '',
  zile       INTEGER NOT NULL DEFAULT 0,
  detalii    TEXT NOT NULL DEFAULT '',
  document   TEXT NOT NULL DEFAULT '',
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_sal_variabile ON sal_variabile(org_id, luna);
CREATE TABLE IF NOT EXISTS sal_luni (
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  luna        TEXT NOT NULL,
  stare       TEXT NOT NULL DEFAULT 'deschisa',
  trimisa_la  TEXT,
  trimisa_de  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  preluata_la TEXT,
  preluata_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  dosar_id    INTEGER,
  PRIMARY KEY (org_id, luna)
);
CREATE TABLE IF NOT EXISTS sal_stat (
  id       INTEGER PRIMARY KEY,
  org_id   INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  luna     TEXT NOT NULL,
  rand     INTEGER NOT NULL,
  nume     TEXT NOT NULL,
  persoana TEXT NOT NULL DEFAULT '',
  brut     INTEGER NOT NULL DEFAULT 0,
  net      INTEGER NOT NULL DEFAULT 0,
  ore_pco  INTEGER NOT NULL DEFAULT 0,
  zile_co  INTEGER NOT NULL DEFAULT 0,
  zile_cm  INTEGER NOT NULL DEFAULT 0,
  importat_de INTEGER REFERENCES users(id) ON DELETE SET NULL,
  importat_la TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_sal_stat ON sal_stat(org_id, luna);`);

const TIPURI = {
  co: 'Concediu de odihnă',
  cm: 'Concediu medical',
  cfp: 'Concediu fără plată',
  absenta: 'Absențe nemotivate',
  spor: 'Modificare de spor',
  incadrare: 'Schimbare de încadrare (funcție, grad, tranșă, normă)',
  alta: 'Altă modificare',
};
const CU_ZILE = ['co', 'cm', 'cfp', 'absenta'];
const STARI = { deschisa: 'În lucru', trimisa: 'Trimisă contabilității', preluata: 'Preluată în EduSAL' };
const ROL_TEXT = { director: 'Director', profesor: 'Profesor', secretariat: 'Secretariat', contabilitate: 'Contabilitate' };
const PRAG_BRUT = 0.15; // o schimbare a brutului mai mare de 15% față de luna trecută, fără o variabilă care s-o explice
const ARTICOL_SALARII = '10.01.01 Salarii de bază';

const azi = () => new Date().toISOString().slice(0, 10);
const lunaValida = (l) => (/^\d{4}-(0[1-9]|1[0-2])$/.test(String(l || '')) ? String(l) : azi().slice(0, 7));
const lunaTrecuta = (l) => {
  const [a, m] = l.split('-').map(Number);
  return m === 1 ? `${a - 1}-12` : `${a}-${String(m - 1).padStart(2, '0')}`;
};
/** Numele, ca să potrivim statul cu personalul: fără diacritice, litere mici, cuvintele în ordine. */
const cheieNume = (s) =>
  String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z\s-]/g, ' ').split(/[\s-]+/).filter(Boolean).sort().join(' ');

/** Oamenii școlii plătiți prin EduSAL: personalul didactic, secretariatul, contabilitatea și cadrele didactice asociate. */
function persoane(orgId) {
  const membri = all(
    `SELECT u.id, u.name, m.role FROM org_members m JOIN users u ON u.id = m.user_id
      WHERE m.org_id = ? AND m.active = 1 AND m.role IN ('director','profesor','secretariat','contabilitate') ORDER BY u.name`,
    orgId,
  ).map((m) => ({ cheie: `u:${m.id}`, nume: m.name, functie: ROL_TEXT[m.role] }));
  const externi = all('SELECT id, nume, functie FROM pco_externi WHERE org_id = ? AND activ = 1 ORDER BY nume', orgId)
    .map((e) => ({ cheie: `e:${e.id}`, nume: e.nume, functie: e.functie || 'Cadru didactic asociat' }));
  return [...membri, ...externi];
}

const router = express.Router();
router.use(requireUser);
const rol = (req, orgId) => orgRole(req.user, orgId);
function cereAcces(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!['superadmin', 'director', 'secretariat', 'contabilitate'].includes(rol(req, orgId))) throw new HttpError(403, 'Salariile le văd directorul, secretariatul și contabilitatea.');
}
/** Variabilele le trec secretariatul și directorul (și contabilitatea, care le poate corecta până le preia). */
const scrie = (req, orgId) => ['superadmin', 'director', 'secretariat', 'contabilitate'].includes(rol(req, orgId));
const stareLuna = (orgId, luna) => one('SELECT * FROM sal_luni WHERE org_id = ? AND luna = ?', orgId, luna) || { stare: 'deschisa' };
function cereDeschisa(req, orgId, luna) {
  const s = stareLuna(orgId, luna).stare;
  if (s === 'preluata') throw new HttpError(409, 'Luna e preluată în EduSAL. Pentru o corectură, contabilitatea o poate redeschide.');
  if (s === 'trimisa' && !eContabil(req.user, orgId) && !['superadmin', 'director'].includes(rol(req, orgId)))
    throw new HttpError(409, 'Luna e trimisă contabilității. Pentru o corectură, scrieți contabilității.');
}

/** Orele plătite cu ora din luna aceea, aprobate de director, pe persoană. */
function orePco(orgId, luna) {
  const r = all(
    `SELECT o.persoana, SUM(o.ore) AS ore FROM pco_ore o JOIN pco_luni l ON l.org_id = o.org_id AND l.persoana = o.persoana AND l.luna = ?
      WHERE o.org_id = ? AND substr(o.zi, 1, 7) = ? AND l.stare = 'aprobata' GROUP BY o.persoana`,
    luna, orgId, luna,
  );
  return new Map(r.map((x) => [x.persoana, x.ore]));
}
function neaprobatePco(orgId, luna) {
  return one(
    `SELECT COUNT(DISTINCT o.persoana) AS n FROM pco_ore o LEFT JOIN pco_luni l ON l.org_id = o.org_id AND l.persoana = o.persoana AND l.luna = ?
      WHERE o.org_id = ? AND substr(o.zi, 1, 7) = ? AND COALESCE(l.stare, 'deschisa') <> 'aprobata'`,
    luna, orgId, luna,
  ).n;
}

/** Verificarea statului: fiecare rând cu erorile și atenționările lui, plus cine lipsește din stat. */
function verifica(orgId, luna) {
  const oameni = persoane(orgId);
  const dupaCheie = new Map(oameni.map((p) => [p.cheie, p]));
  const vari = all('SELECT * FROM sal_variabile WHERE org_id = ? AND luna = ?', orgId, luna);
  const pco = orePco(orgId, luna);
  const stat = all('SELECT * FROM sal_stat WHERE org_id = ? AND luna = ? ORDER BY rand', orgId, luna);
  const trecut = new Map(all('SELECT persoana, brut FROM sal_stat WHERE org_id = ? AND luna = ? AND persoana <> ?', orgId, lunaTrecuta(luna), '').map((r) => [r.persoana, r.brut]));
  const zile = (cheie, tip) => vari.filter((v) => v.persoana === cheie && v.tip === tip).reduce((t, v) => t + v.zile, 0);
  const randuri = stat.map((r) => {
    const erori = [];
    const atentie = [];
    if (!r.persoana) atentie.push('Numele nu se potrivește cu nimeni din personalul școlii.');
    if (r.net > r.brut) erori.push('Netul e mai mare decât brutul.');
    if (r.persoana) {
      const ore = pco.get(r.persoana) || 0;
      if (r.ore_pco !== ore) erori.push(`Ore plătite cu ora: în stat ${r.ore_pco}, aprobate în platformă ${ore}.`);
      const co = zile(r.persoana, 'co');
      const cm = zile(r.persoana, 'cm');
      if (r.zile_co !== co) erori.push(`Zile de concediu de odihnă: în stat ${r.zile_co}, în variabile ${co}.`);
      if (r.zile_cm !== cm) erori.push(`Zile de concediu medical: în stat ${r.zile_cm}, în variabile ${cm}.`);
      const inainte = trecut.get(r.persoana);
      const explicat = vari.some((v) => v.persoana === r.persoana && v.tip !== 'co');
      if (inainte && Math.abs(r.brut - inainte) / inainte > PRAG_BRUT && !explicat)
        atentie.push(`Brutul s-a schimbat cu ${Math.round(((r.brut - inainte) / inainte) * 100)}% față de luna trecută (${lei(inainte)} lei), fără o variabilă care să explice.`);
    }
    return { ...r, functie: dupaCheie.get(r.persoana)?.functie || '', erori, atentie };
  });
  const inStat = new Set(stat.map((r) => r.persoana).filter(Boolean));
  const lipsa = stat.length
    ? oameni.filter((p) => !inStat.has(p.cheie) && (!p.cheie.startsWith('e:') || pco.get(p.cheie))).map((p) => ({ cheie: p.cheie, nume: p.nume, functie: p.functie, ore_pco: pco.get(p.cheie) || 0 }))
    : [];
  const total = { brut: stat.reduce((t, r) => t + r.brut, 0), net: stat.reduce((t, r) => t + r.net, 0), persoane: stat.length };
  return { randuri, lipsa, total, erori: randuri.reduce((t, r) => t + r.erori.length, 0) + lipsa.filter((p) => p.ore_pco).length, atentie: randuri.reduce((t, r) => t + r.atentie.length, 0) + lipsa.filter((p) => !p.ore_pco).length };
}

function variabilaOut(v, nume) {
  return { id: v.id, persoana: v.persoana, nume: nume.get(v.persoana) || '(persoană plecată)', tip: v.tip, tip_text: TIPURI[v.tip], de_la: v.de_la, pana_la: v.pana_la, zile: v.zile, detalii: v.detalii, document: v.document };
}

router.get('/orgs/:orgId/salarii', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const luna = lunaValida(req.query.luna);
  const oameni = persoane(orgId);
  const nume = new Map(oameni.map((p) => [p.cheie, p.nume]));
  const vari = all('SELECT * FROM sal_variabile WHERE org_id = ? AND luna = ? ORDER BY id', orgId, luna).map((v) => variabilaOut(v, nume));
  const pco = orePco(orgId, luna);
  const st = stareLuna(orgId, luna);
  const dosar = st.dosar_id ? one('SELECT id, an, nr, stare, suma FROM alop_dosare WHERE id = ? AND org_id = ?', st.dosar_id, orgId) : null;
  res.json({
    luna,
    azi: azi(),
    tipuri: TIPURI,
    cu_zile: CU_ZILE,
    stari: STARI,
    surse: SURSE,
    articol_salarii: ARTICOL_SALARII,
    eu: { scrie: scrie(req, orgId), contabil: eContabil(req.user, orgId), director: ['superadmin', 'director'].includes(rol(req, orgId)) },
    stare: st.stare,
    trimisa_la: st.trimisa_la || null,
    preluata_la: st.preluata_la || null,
    persoane: oameni.map((p) => ({ ...p, ore_pco: pco.get(p.cheie) || 0, variabile: vari.filter((v) => v.persoana === p.cheie).length })),
    variabile: vari,
    pco_neaprobate: neaprobatePco(orgId, luna),
    verificare: verifica(orgId, luna),
    dosar: dosar ? { ...dosar, cod: `${dosar.an}/${String(dosar.nr).padStart(4, '0')}` } : null,
  });
});

router.post('/orgs/:orgId/salarii/variabile', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  if (!scrie(req, orgId)) throw new HttpError(403, 'Nu puteți trece variabile.');
  const b = req.body || {};
  const luna = lunaValida(b.luna);
  cereDeschisa(req, orgId, luna);
  const p = persoane(orgId).find((x) => x.cheie === b.persoana);
  if (!p) throw new HttpError(404, 'Persoana nu face parte din școală.');
  const tip = oneOf(b.tip, 'Tipul', Object.keys(TIPURI));
  const deLa = String(b.de_la || '');
  const panaLa = String(b.pana_la || deLa);
  let zile = 0;
  if (CU_ZILE.includes(tip)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(deLa) || !/^\d{4}-\d{2}-\d{2}$/.test(panaLa) || panaLa < deLa) throw new HttpError(400, 'Treceți intervalul (de la … până la …).');
    if (deLa.slice(0, 7) !== luna && panaLa.slice(0, 7) !== luna) throw new HttpError(400, 'Intervalul nu cade în luna aleasă.');
    zile = Number(b.zile);
    const maxim = Math.round((Date.parse(panaLa) - Date.parse(deLa)) / 864e5) + 1;
    if (!Number.isInteger(zile) || zile < 1 || zile > maxim) throw new HttpError(400, `Zilele: de la 1 la ${maxim} (cât are intervalul).`);
  } else if (deLa && !/^\d{4}-\d{2}-\d{2}$/.test(deLa)) throw new HttpError(400, 'Data de la care se aplică nu e corectă.');
  const detalii = str(b.detalii, 'Detaliile', { required: !CU_ZILE.includes(tip) || tip === 'cm', max: 300 }) || '';
  const document = str(b.document, 'Documentul', { required: false, max: 120 }) || '';
  const r = run(
    'INSERT INTO sal_variabile (org_id, luna, persoana, tip, de_la, pana_la, zile, detalii, document, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    orgId, luna, p.cheie, tip, deLa, CU_ZILE.includes(tip) ? panaLa : '', zile, detalii, document, req.user.id,
  );
  log(req.user.id, orgId, 'Salarii: variabilă', { luna, persoana: p.nume, tip });
  res.status(201).json({ ok: true, id: Number(r.lastInsertRowid) });
});

router.delete('/orgs/:orgId/salarii/variabile/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  if (!scrie(req, orgId)) throw new HttpError(403, 'Nu puteți șterge variabile.');
  const v = one('SELECT * FROM sal_variabile WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!v) throw new HttpError(404, 'Variabila nu există.');
  cereDeschisa(req, orgId, v.luna);
  run('DELETE FROM sal_variabile WHERE id = ?', v.id);
  res.json({ ok: true });
});

/** Fluxul lunii: trimite (secretariat/director) → preia (contabilitate) → redeschide (contabilitate, director). */
router.post('/orgs/:orgId/salarii/luna', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const b = req.body || {};
  const luna = lunaValida(b.luna);
  const actiune = oneOf(b.actiune, 'Acțiunea', ['trimite', 'preia', 'redeschide']);
  const s = stareLuna(orgId, luna).stare;
  const dir = ['superadmin', 'director'].includes(rol(req, orgId));
  run('INSERT OR IGNORE INTO sal_luni (org_id, luna) VALUES (?, ?)', orgId, luna);
  if (actiune === 'trimite') {
    if (!scrie(req, orgId)) throw new HttpError(403, 'Nu puteți trimite luna.');
    if (s !== 'deschisa') throw new HttpError(409, 'Luna e deja trimisă.');
    run("UPDATE sal_luni SET stare = 'trimisa', trimisa_la = datetime('now'), trimisa_de = ? WHERE org_id = ? AND luna = ?", req.user.id, orgId, luna);
  } else if (actiune === 'preia') {
    if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Luna o preia contabilitatea.');
    if (s === 'preluata') throw new HttpError(409, 'Luna e deja preluată.');
    run("UPDATE sal_luni SET stare = 'preluata', preluata_la = datetime('now'), preluata_de = ? WHERE org_id = ? AND luna = ?", req.user.id, orgId, luna);
  } else {
    if (!eContabil(req.user, orgId) && !dir) throw new HttpError(403, 'Luna o redeschid contabilitatea sau directorul.');
    if (s === 'deschisa') throw new HttpError(409, 'Luna e deja deschisă.');
    run("UPDATE sal_luni SET stare = 'deschisa', preluata_la = NULL, preluata_de = NULL WHERE org_id = ? AND luna = ?", orgId, luna);
  }
  log(req.user.id, orgId, 'Salarii: luna', { luna, actiune });
  res.json({ ok: true });
});

/** O sumă scrisă ca în Excel („3.840,50”, „3840.50”, „3840”) → bani. */
function suma(t, eticheta, nr) {
  const s = String(t ?? '').trim().replace(/\s/g, '').replace(/lei$/i, '');
  if (!s) return 0;
  const n = Number(/,\d{1,2}$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''));
  if (!Number.isFinite(n) || n < 0 || n > 1e8) throw new HttpError(400, `Rândul ${nr}: ${eticheta} nu e o sumă („${String(t).slice(0, 20)}”).`);
  return Math.round(n * 100);
}
function intreg(t, eticheta, nr, max) {
  const s = String(t ?? '').trim();
  if (!s) return 0;
  const n = Number(s.replace(',', '.'));
  if (!Number.isInteger(n) || n < 0 || n > max) throw new HttpError(400, `Rândul ${nr}: ${eticheta} trebuie să fie un număr întreg de la 0 la ${max}.`);
  return n;
}

/** Statul primit din EduSAL, lipit ca tabel: Nume; Brut; Net; Ore PCO; Zile CO; Zile CM (capul de tabel e opțional). */
router.put('/orgs/:orgId/salarii/stat', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Statul îl încarcă contabilitatea.');
  const b = req.body || {};
  const luna = lunaValida(b.luna);
  if (stareLuna(orgId, luna).dosar_id) throw new HttpError(409, 'Pentru luna aceasta s-a făcut deja dosarul ALOP. Statul nu se mai schimbă.');
  const text = String(b.text || '');
  if (text.length > 200_000) throw new HttpError(400, 'Tabelul e prea mare.');
  const linii = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const sep = (l) => (l.includes('\t') ? '\t' : l.includes(';') ? ';' : ',');
  const randuri = linii.map((l) => l.split(sep(l)).map((c) => c.trim().replace(/^"|"$/g, '')));
  if (randuri.length && /nume/i.test(randuri[0][0] || '')) randuri.shift();
  if (randuri.length > 500) throw new HttpError(400, 'Cel mult 500 de rânduri.');
  // un tabel gol (doar spații sau doar capul de tabel) ar șterge statul lunii: îl refuzăm înainte de orice ștergere
  if (!randuri.length) throw new HttpError(400, 'Tabelul nu are niciun rând cu date. Lipiți statul din EduSAL (Nume; Brut; Net; …).');
  const oameni = new Map(persoane(orgId).map((p) => [cheieNume(p.nume), p.cheie]));
  const curate = randuri.map((c, i) => {
    const nr = i + 1;
    const nume = c[0] || '';
    if (!nume) throw new HttpError(400, `Rândul ${nr}: lipsește numele.`);
    return {
      nume: nume.slice(0, 120),
      persoana: oameni.get(cheieNume(nume)) || '',
      brut: suma(c[1], 'brutul', nr),
      net: suma(c[2], 'netul', nr),
      ore_pco: intreg(c[3], 'orele PCO', nr, 400),
      zile_co: intreg(c[4], 'zilele CO', nr, 31),
      zile_cm: intreg(c[5], 'zilele CM', nr, 31),
    };
  });
  tx(() => {
    run('DELETE FROM sal_stat WHERE org_id = ? AND luna = ?', orgId, luna);
    curate.forEach((r, i) =>
      run('INSERT INTO sal_stat (org_id, luna, rand, nume, persoana, brut, net, ore_pco, zile_co, zile_cm, importat_de) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        orgId, luna, i + 1, r.nume, r.persoana, r.brut, r.net, r.ore_pco, r.zile_co, r.zile_cm, req.user.id));
  });
  log(req.user.id, orgId, 'Salarii: statul EduSAL', { luna, randuri: curate.length });
  const v = verifica(orgId, luna);
  res.json({ ok: true, randuri: curate.length, nepotrivite: curate.filter((r) => !r.persoana).length, erori: v.erori, atentie: v.atentie });
});

/** Dosarul ALOP pentru salariile lunii: propunerea de angajare, cu suma trecută de contabil (din statul EduSAL). */
router.post('/orgs/:orgId/salarii/alop', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Dosarul îl face contabilitatea.');
  const b = req.body || {};
  const luna = lunaValida(b.luna);
  const st = stareLuna(orgId, luna);
  if (st.dosar_id) throw new HttpError(409, 'Dosarul pentru luna aceasta există deja.');
  const v = verifica(orgId, luna);
  if (!v.total.persoane) throw new HttpError(409, 'Încărcați întâi statul din EduSAL.');
  if (v.erori && !b.cu_erori) throw new HttpError(409, `Statul are ${v.erori} nepotriviri. Corectați-le sau confirmați că mergeți mai departe.`);
  const sursa = oneOf(b.sursa, 'Sursa de finanțare', Object.keys(SURSE));
  const articol = str(b.articol, 'Articolul bugetar', { required: false, max: 80 }) || ARTICOL_SALARII;
  const s = bani(b.suma, 'Suma');
  const an = Number(luna.slice(0, 4));
  const [aa, mm] = luna.split('-');
  const id = tx(() => {
    const nr = (one('SELECT MAX(nr) AS n FROM alop_dosare WHERE org_id = ? AND an = ?', orgId, an).n || 0) + 1;
    const r = run(
      'INSERT INTO alop_dosare (org_id, an, nr, obiect, beneficiar, sursa, articol, suma, document, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      orgId, an, nr, `Salariile lunii ${mm}.${aa} (statul din EduSAL, ${v.total.persoane} persoane)`, 'Personalul școlii (stat de plată)', sursa, articol, s,
      `Statul de plată EduSAL ${mm}.${aa}`, req.user.id,
    );
    const id = Number(r.lastInsertRowid);
    pas(id, 'propunere', `${lei(s)} lei · ${articol} · din statul EduSAL (brut ${lei(v.total.brut)} lei)`, req.user.id);
    run('INSERT OR IGNORE INTO sal_luni (org_id, luna) VALUES (?, ?)', orgId, luna);
    run('UPDATE sal_luni SET dosar_id = ? WHERE org_id = ? AND luna = ?', id, orgId, luna);
    return id;
  });
  log(req.user.id, orgId, 'Salarii: dosar ALOP', { luna, suma: lei(s) });
  res.status(201).json({ ok: true, dosar_id: id });
});

router.get('/orgs/:orgId/salarii-csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const luna = lunaValida(req.query.luna);
  const oameni = persoane(orgId);
  const nume = new Map(oameni.map((p) => [p.cheie, p.nume]));
  const pco = orePco(orgId, luna);
  const vari = all('SELECT * FROM sal_variabile WHERE org_id = ? AND luna = ? ORDER BY persoana, id', orgId, luna);
  const zi = (d) => (d ? d.split('-').reverse().join('.') : '');
  const { csv } = require('../csv');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="variabile-salarii-${luna}.csv"`);
  res.send(csv([
    [`Variabilele lunii ${luna} pentru EduSAL (tabel de lucru, nu fișier de import)`],
    [],
    ['Persoana', 'Funcția', 'Ore plătite cu ora (aprobate)', 'Zile CO', 'Zile CM', 'Zile CFP', 'Zile absențe', 'Alte modificări'],
    ...oameni.map((p) => {
      const ale = vari.filter((v) => v.persoana === p.cheie);
      const z = (t) => ale.filter((v) => v.tip === t).reduce((s, v) => s + v.zile, 0);
      return [p.nume, p.functie, pco.get(p.cheie) || 0, z('co'), z('cm'), z('cfp'), z('absenta'), ale.filter((v) => !CU_ZILE.includes(v.tip)).map((v) => `${TIPURI[v.tip]}: ${v.detalii}`).join(' | ')];
    }),
    [],
    ['Persoana', 'Tipul', 'De la', 'Până la', 'Zile', 'Detalii', 'Documentul'],
    ...vari.map((v) => [nume.get(v.persoana) || '', TIPURI[v.tip], zi(v.de_la), zi(v.pana_la), v.zile || '', v.detalii, v.document]),
  ]));
});

module.exports = { router, cheieNume, persoane, TIPURI };
