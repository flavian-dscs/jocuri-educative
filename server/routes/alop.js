'use strict';
// 🧾 ALOP + CFP: angajarea, lichidarea, ordonanțarea și plata cheltuielilor, cu viza de control financiar preventiv.
// Fluxul unui dosar (o cheltuială):
//   1. propunere      : propunerea de angajare (contabilitate, secretariat sau director)
//   2. viza CFP       : persoana desemnată cu CFP acordă sau refuză viza pe angajament
//   3. angajat        : directorul (ordonatorul de credite) aprobă angajamentul
//   4. lichidat       : se înregistrează documentul justificativ (factura, contractul) și „bun de plată”
//   5. ordonanțare    : se întocmește ordonanțarea de plată → viza CFP → aprobarea directorului
//   6. plătit         : se înregistrează ordinul de plată
// La un refuz de viză, dosarul se întoarce la pasul dinainte (se corectează și se trimite din nou), iar refuzul rămâne
// în registrul CFP. Plata propriu-zisă se face tot prin Trezorerie; aici ținem evidența și documentele.
const express = require('express');
const { one, all, run, log, db, tx } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { str, oneOf } = require('../validate');

db.exec(`CREATE TABLE IF NOT EXISTS alop_dosare (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an          INTEGER NOT NULL,
  nr          INTEGER NOT NULL,
  obiect      TEXT NOT NULL,
  beneficiar  TEXT NOT NULL,
  cui         TEXT NOT NULL DEFAULT '',
  iban        TEXT NOT NULL DEFAULT '',
  sursa       TEXT NOT NULL,
  articol     TEXT NOT NULL,
  suma        INTEGER NOT NULL,
  stare       TEXT NOT NULL DEFAULT 'propunere',
  lichidat    INTEGER,
  document    TEXT NOT NULL DEFAULT '',
  op          TEXT NOT NULL DEFAULT '',
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (org_id, an, nr)
);
CREATE TABLE IF NOT EXISTS alop_pasi (
  id         INTEGER PRIMARY KEY,
  dosar_id   INTEGER NOT NULL REFERENCES alop_dosare(id) ON DELETE CASCADE,
  pas        TEXT NOT NULL,
  detalii    TEXT NOT NULL DEFAULT '',
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS cfp_vize (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an         INTEGER NOT NULL,
  nr         INTEGER NOT NULL,
  dosar_id   INTEGER NOT NULL REFERENCES alop_dosare(id) ON DELETE CASCADE,
  document   TEXT NOT NULL,
  suma       INTEGER NOT NULL,
  rezultat   TEXT NOT NULL,
  motiv      TEXT NOT NULL DEFAULT '',
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (org_id, an, nr)
);
CREATE TABLE IF NOT EXISTS contab_setari (
  org_id      INTEGER PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
  cfp_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_alop_org ON alop_dosare(org_id, stare);`);

// proiectele pe care se pot lega cheltuielile (pentru 📊 Rapoarte, pe proiect); deocamdată doar PRIMII
const PROIECTE = { primii: 'PRIMII' };
{
  const col = db.prepare('PRAGMA table_info(alop_dosare)').all().map((c) => c.name);
  if (!col.includes('proiect')) db.exec("ALTER TABLE alop_dosare ADD COLUMN proiect TEXT NOT NULL DEFAULT ''");
}
const proiectValid = (v) => (v ? oneOf(String(v), 'Proiectul', Object.keys(PROIECTE)) : '');

const SURSE = { buget_local: 'Buget local', buget_stat: 'Buget de stat', venituri_proprii: 'Venituri proprii', fonduri_externe: 'Fonduri externe nerambursabile (de ex. PRIMII)' };
const STARI = {
  propunere: 'Propunere de angajare',
  viza_angajament: 'Vizat CFP, așteaptă aprobarea directorului',
  angajat: 'Angajat, de lichidat',
  lichidat: 'Lichidat, de ordonanțat',
  ordonantare: 'Ordonanțare, așteaptă viza CFP',
  viza_ordonantare: 'Ordonanțare vizată, așteaptă aprobarea directorului',
  ordonantat: 'Ordonanțat, de plătit',
  platit: 'Plătit',
  anulat: 'Anulat',
};
// cine e „la rând” în fiecare stare (pentru alerte și pentru lista „de făcut”)
const LA_RAND = { propunere: 'cfp', viza_angajament: 'director', angajat: 'contabilitate', lichidat: 'contabilitate', ordonantare: 'cfp', viza_ordonantare: 'director', ordonantat: 'contabilitate' };
const ZILE_BLOCAT = 5;

const router = express.Router();
router.use(requireUser);

const rol = (user, orgId) => orgRole(user, orgId);
const ACCES = ['superadmin', 'director', 'secretariat', 'contabilitate'];
function cereAcces(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!ACCES.includes(rol(req.user, orgId))) throw new HttpError(403, 'ALOP și CFP le folosesc directorul, contabilitatea și secretariatul.');
}
const eDirector = (user, orgId) => ['superadmin', 'director'].includes(rol(user, orgId));
const eContabil = (user, orgId) => ['superadmin', 'director', 'contabilitate'].includes(rol(user, orgId));
/** Persoana cu CFP: cea desemnată de director; până la desemnare, oricine din contabilitate. */
function cfpUser(orgId) {
  return one('SELECT cfp_user_id FROM contab_setari WHERE org_id = ?', orgId)?.cfp_user_id || null;
}
function eCfp(user, orgId) {
  const desemnat = cfpUser(orgId);
  if (desemnat) return desemnat === user.id || user.is_superadmin;
  return ['superadmin', 'contabilitate'].includes(rol(user, orgId));
}

/** Suma în lei (text cu virgulă sau punct) → bani (număr întreg). */
function bani(v, label) {
  const n = Number(String(v ?? '').replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
  if (!Number.isFinite(n) || n <= 0 || n > 1e9) throw new HttpError(400, `${label}: scrieți o sumă în lei, mai mare decât zero.`);
  return Math.round(n * 100);
}
const lei = (b) => (b / 100).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function dosarOut(d) {
  const nume = (id) => (id ? one('SELECT name FROM users WHERE id = ?', id)?.name || '' : '');
  const zile = Math.floor((Date.now() - Date.parse(d.updated_at + 'Z')) / 864e5);
  return {
    ...d,
    cod: `${d.an}/${String(d.nr).padStart(4, '0')}`,
    stare_text: STARI[d.stare],
    sursa_text: SURSE[d.sursa],
    proiect_text: PROIECTE[d.proiect] || '',
    la_rand: LA_RAND[d.stare] || null,
    zile_in_stare: zile,
    blocat: !!LA_RAND[d.stare] && zile >= ZILE_BLOCAT,
    autor: nume(d.created_by),
  };
}
const ia = (orgId, id) => {
  const d = one('SELECT * FROM alop_dosare WHERE id = ? AND org_id = ?', Number(id), orgId);
  if (!d) throw new HttpError(404, 'Dosarul nu există.');
  return d;
};
/** Un dosar dintr-un lot de plăți (OPME) activ nu se plătește și nu se anulează separat. */
function inLot(d) {
  const { lotActiv, codLot } = require('./opme');
  const lot = lotActiv(d.id);
  if (lot) throw new HttpError(409, `Dosarul e în lotul de plăți ${codLot(lot)}: se plătește din 💸 Plăți (OPME), sau anulați întâi lotul.`);
}
function pas(dosarId, p, detalii, userId) {
  run('INSERT INTO alop_pasi (dosar_id, pas, detalii, user_id) VALUES (?, ?, ?, ?)', dosarId, p, detalii, userId);
}
function schimba(d, stare, extra = {}) {
  const sets = Object.keys(extra).map((k) => `${k} = ?`).join(', ');
  run(`UPDATE alop_dosare SET stare = ?, ${sets ? sets + ', ' : ''}updated_at = datetime('now') WHERE id = ?`, stare, ...Object.values(extra), d.id);
}

router.get('/orgs/:orgId/alop', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || new Date().getFullYear();
  const dosare = all('SELECT * FROM alop_dosare WHERE org_id = ? AND an = ? ORDER BY nr DESC', orgId, an).map(dosarOut);
  const eu = { director: eDirector(req.user, orgId), contabil: eContabil(req.user, orgId), cfp: eCfp(req.user, orgId) };
  // pașii contabilității apar la director doar dacă școala nu are cont de contabilitate
  const areContabil = !!one("SELECT 1 AS x FROM org_members WHERE org_id = ? AND role = 'contabilitate' AND active = 1", orgId);
  const facContabil = rol(req.user, orgId) === 'contabilitate' || (eu.contabil && !areContabil);
  const deFacut = dosare.filter((d) => (d.la_rand === 'cfp' && eu.cfp) || (d.la_rand === 'director' && eu.director) || (d.la_rand === 'contabilitate' && facContabil));
  // execuția pe articole: angajat (după aprobare), ordonanțat și plătit
  const peArticole = {};
  for (const d of dosare.filter((x) => !['propunere', 'viza_angajament', 'anulat'].includes(x.stare))) {
    const a = (peArticole[d.articol] ||= { articol: d.articol, angajat: 0, ordonantat: 0, platit: 0 });
    a.angajat += d.suma;
    if (['ordonantat', 'platit'].includes(d.stare)) a.ordonantat += d.lichidat ?? d.suma;
    if (d.stare === 'platit') a.platit += d.lichidat ?? d.suma;
  }
  const cfp = cfpUser(orgId);
  res.json({
    an,
    surse: SURSE,
    stari: STARI,
    proiecte: PROIECTE,
    eu,
    cfp: cfp ? { id: cfp, nume: one('SELECT name FROM users WHERE id = ?', cfp)?.name } : null,
    personal: all("SELECT u.id, u.name, m.role FROM org_members m JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.active = 1 AND m.role IN ('contabilitate','secretariat','director') ORDER BY u.name", orgId),
    dosare,
    de_facut: deFacut.map((d) => d.id),
    nevizate: dosare.filter((d) => ['propunere', 'ordonantare'].includes(d.stare)).length,
    pe_articole: Object.values(peArticole).sort((a, b) => a.articol.localeCompare(b.articol)),
  });
});

router.get('/orgs/:orgId/alop/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const d = ia(orgId, req.params.id);
  const pasi = all('SELECT p.*, u.name AS cine FROM alop_pasi p LEFT JOIN users u ON u.id = p.user_id WHERE p.dosar_id = ? ORDER BY p.id', d.id);
  const vize = all('SELECT v.*, u.name AS cine FROM cfp_vize v LEFT JOIN users u ON u.id = v.user_id WHERE v.dosar_id = ? ORDER BY v.id', d.id);
  res.json({ dosar: dosarOut(d), pasi, vize, scoala: one('SELECT name, cui, city FROM organizations WHERE id = ?', orgId) });
});

// 1. propunerea de angajare
router.post('/orgs/:orgId/alop', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const b = req.body || {};
  const an = new Date().getFullYear();
  const v = {
    obiect: str(b.obiect, 'Obiectul cheltuielii', { max: 200 }),
    beneficiar: str(b.beneficiar, 'Beneficiarul', { max: 120 }),
    cui: (str(b.cui, 'CUI-ul beneficiarului', { required: false, max: 20 }) || '').toUpperCase().replace(/\s/g, ''),
    iban: (str(b.iban, 'IBAN-ul beneficiarului', { required: false, max: 40 }) || '').toUpperCase().replace(/\s/g, ''),
    sursa: oneOf(b.sursa, 'Sursa de finanțare', Object.keys(SURSE)),
    articol: str(b.articol, 'Articolul bugetar', { max: 80 }),
    suma: bani(b.suma, 'Suma'),
    proiect: proiectValid(b.proiect),
  };
  if (v.iban && !require('../contab-verificari').ibanValid(v.iban)) throw new HttpError(400, 'IBAN-ul nu pare corect (RO + 22 de caractere, cu cifrele de control potrivite).');
  if (v.cui && !require('../contab-verificari').cuiValid(v.cui)) throw new HttpError(400, 'CUI-ul nu pare corect (verificați cifra de control).');
  const id = tx(() => {
    const nr = (one('SELECT MAX(nr) AS n FROM alop_dosare WHERE org_id = ? AND an = ?', orgId, an).n || 0) + 1;
    const r = run(
      'INSERT INTO alop_dosare (org_id, an, nr, obiect, beneficiar, cui, iban, sursa, articol, suma, proiect, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      orgId, an, nr, v.obiect, v.beneficiar, v.cui, v.iban, v.sursa, v.articol, v.suma, v.proiect, req.user.id,
    );
    const id = Number(r.lastInsertRowid);
    pas(id, 'propunere', `${lei(v.suma)} lei · ${v.articol}`, req.user.id);
    return id;
  });
  log(req.user.id, orgId, 'ALOP: propunere de angajare', { obiect: v.obiect, suma: lei(v.suma) });
  const avertisment = require('./cab').avertismentPropunere(orgId, an, v.sursa, v.articol, v.suma, id);
  res.status(201).json({ dosar: dosarOut(ia(orgId, id)), avertisment });
});

/** Corectarea unei propuneri (înainte de viză sau după un refuz). */
router.put('/orgs/:orgId/alop/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const d = ia(orgId, req.params.id);
  if (d.stare !== 'propunere') throw new HttpError(409, 'Se poate corecta doar o propunere care nu a primit încă viza CFP.');
  const b = req.body || {};
  const suma = 'suma' in b ? bani(b.suma, 'Suma') : d.suma;
  const obiect = 'obiect' in b ? str(b.obiect, 'Obiectul cheltuielii', { max: 200 }) : d.obiect;
  const articol = 'articol' in b ? str(b.articol, 'Articolul bugetar', { max: 80 }) : d.articol;
  const beneficiar = 'beneficiar' in b ? str(b.beneficiar, 'Beneficiarul', { max: 120 }) : d.beneficiar;
  run("UPDATE alop_dosare SET suma = ?, obiect = ?, articol = ?, beneficiar = ?, updated_at = datetime('now') WHERE id = ?", suma, obiect, articol, beneficiar, d.id);
  pas(d.id, 'corectura', `${lei(suma)} lei · ${articol}`, req.user.id);
  res.json({ dosar: dosarOut(ia(orgId, d.id)) });
});

/** Proiectul pe care e cheltuiala (de ex. PRIMII), pentru raportul pe proiect. Se poate schimba oricând, cât dosarul nu e anulat. */
router.put('/orgs/:orgId/alop/:id/proiect', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const d = ia(orgId, req.params.id);
  if (d.stare === 'anulat') throw new HttpError(409, 'Dosarul e anulat.');
  const proiect = proiectValid(req.body?.proiect);
  if (proiect === d.proiect) return res.json({ dosar: dosarOut(d) });
  run('UPDATE alop_dosare SET proiect = ? WHERE id = ?', proiect, d.id);
  pas(d.id, 'proiect', proiect ? `Pe proiectul ${PROIECTE[proiect]}` : 'Nu mai e pe un proiect', req.user.id);
  log(req.user.id, orgId, 'ALOP: proiectul', { dosar: `${d.an}/${d.nr}`, proiect: proiect || '—' });
  res.json({ dosar: dosarOut(ia(orgId, d.id)) });
});

/** Pașii fluxului: viza CFP, aprobarea directorului, lichidarea, ordonanțarea, plata, anularea. */
router.post('/orgs/:orgId/alop/:id/pas', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const d = ia(orgId, req.params.id);
  const b = req.body || {};
  const actiune = oneOf(b.actiune, 'Acțiunea', ['viza', 'refuz', 'aproba', 'lichideaza', 'ordonanteaza', 'plateste', 'anuleaza']);
  const an = new Date().getFullYear();
  const inregistreazaViza = (document, suma, rezultat, motiv) => {
    const nr = (one('SELECT MAX(nr) AS n FROM cfp_vize WHERE org_id = ? AND an = ?', orgId, an).n || 0) + 1;
    run('INSERT INTO cfp_vize (org_id, an, nr, dosar_id, document, suma, rezultat, motiv, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', orgId, an, nr, d.id, document, suma, rezultat, motiv, req.user.id);
    return nr;
  };
  let mesaj;
  tx(() => {
    if (actiune === 'viza' || actiune === 'refuz') {
      if (!eCfp(req.user, orgId)) throw new HttpError(403, 'Viza CFP o acordă persoana desemnată cu controlul financiar preventiv.');
      if (!['propunere', 'ordonantare'].includes(d.stare)) throw new HttpError(409, 'Dosarul nu așteaptă viza CFP.');
      const document = d.stare === 'propunere' ? 'angajament' : 'ordonantare';
      const suma = document === 'angajament' ? d.suma : d.lichidat;
      if (actiune === 'viza') {
        // pe angajament: nu se vizează peste creditele disponibile pe articol (dacă bugetul e introdus)
        if (document === 'angajament') require('./cab').verificaDisponibil(d);
        const nr = inregistreazaViza(document, suma, 'viza', '');
        schimba(d, document === 'angajament' ? 'viza_angajament' : 'viza_ordonantare');
        pas(d.id, `viza_${document}`, `Viza CFP nr. ${nr}`, req.user.id);
        mesaj = `Viza CFP nr. ${nr} a fost acordată.`;
      } else {
        const motiv = str(b.motiv, 'Motivul refuzului', { max: 300 });
        const nr = inregistreazaViza(document, suma, 'refuz', motiv);
        // propunerea refuzată rămâne propunere (se corectează); ordonanțarea refuzată se întoarce la „lichidat”
        if (document === 'ordonantare') schimba(d, 'lichidat');
        else run("UPDATE alop_dosare SET updated_at = datetime('now') WHERE id = ?", d.id);
        pas(d.id, `refuz_${document}`, `Refuz de viză nr. ${nr}: ${motiv}`, req.user.id);
        mesaj = `Refuzul de viză nr. ${nr} a fost înregistrat.`;
      }
    } else if (actiune === 'aproba') {
      if (!eDirector(req.user, orgId)) throw new HttpError(403, 'Aprobă directorul (ordonatorul de credite).');
      if (d.stare === 'viza_angajament') {
        schimba(d, 'angajat');
        pas(d.id, 'aprobare_angajament', 'Angajamentul a fost aprobat', req.user.id);
        mesaj = 'Angajamentul a fost aprobat.';
      } else if (d.stare === 'viza_ordonantare') {
        schimba(d, 'ordonantat');
        pas(d.id, 'aprobare_ordonantare', 'Ordonanțarea a fost aprobată', req.user.id);
        mesaj = 'Ordonanțarea a fost aprobată: se poate plăti.';
      } else throw new HttpError(409, 'Dosarul nu așteaptă aprobarea directorului (întâi viza CFP).');
    } else if (actiune === 'lichideaza') {
      if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Lichidarea o înregistrează contabilitatea.');
      if (d.stare !== 'angajat') throw new HttpError(409, 'Se lichidează doar un angajament aprobat.');
      const document = str(b.document, 'Documentul justificativ (de ex. factura nr. și data)', { max: 120 });
      const suma = bani(b.suma, 'Suma de plată');
      if (suma > d.suma) throw new HttpError(400, `Suma (${lei(suma)} lei) depășește angajamentul (${lei(d.suma)} lei).`);
      schimba(d, 'lichidat', { lichidat: suma, document });
      pas(d.id, 'lichidare', `${document} · ${lei(suma)} lei · bun de plată`, req.user.id);
      mesaj = 'Lichidarea a fost înregistrată (bun de plată).';
    } else if (actiune === 'ordonanteaza') {
      if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Ordonanțarea o întocmește contabilitatea.');
      if (d.stare !== 'lichidat') throw new HttpError(409, 'Se ordonanțează doar o cheltuială lichidată.');
      schimba(d, 'ordonantare');
      pas(d.id, 'ordonantare', `Ordonanțare de plată · ${lei(d.lichidat)} lei`, req.user.id);
      mesaj = 'Ordonanțarea a fost trimisă la viza CFP.';
    } else if (actiune === 'plateste') {
      if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Plata o înregistrează contabilitatea.');
      if (d.stare !== 'ordonantat') throw new HttpError(409, 'Se plătește doar o ordonanțare aprobată.');
      inLot(d);
      const op = str(b.op, 'Ordinul de plată (nr. și data)', { max: 80 });
      schimba(d, 'platit', { op });
      pas(d.id, 'plata', `${op} · ${lei(d.lichidat)} lei`, req.user.id);
      mesaj = d.cab_cod
        ? 'Plata a fost înregistrată.'
        : 'Plata a fost înregistrată. Atenție: dosarul nu are codul angajamentului din CAB (îl treceți în 📑 Bugetul și CAB).';
    } else {
      if (!eDirector(req.user, orgId)) throw new HttpError(403, 'Un dosar îl anulează directorul.');
      if (['platit', 'anulat'].includes(d.stare)) throw new HttpError(409, 'Dosarul e deja închis.');
      inLot(d);
      const motiv = str(b.motiv, 'Motivul anulării', { max: 300 });
      schimba(d, 'anulat');
      pas(d.id, 'anulare', motiv, req.user.id);
      mesaj = 'Dosarul a fost anulat.';
    }
  });
  log(req.user.id, orgId, `ALOP: ${actiune}`, { dosar: `${d.an}/${d.nr}`, obiect: d.obiect });
  res.json({ mesaj, dosar: dosarOut(ia(orgId, d.id)) });
});

/** Directorul desemnează persoana cu CFP (din contabilitate, secretariat sau el însuși). */
router.put('/orgs/:orgId/alop-setari', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  if (!eDirector(req.user, orgId)) throw new HttpError(403, 'Persoana cu CFP o desemnează directorul.');
  const uid = req.body?.cfp_user_id ? Number(req.body.cfp_user_id) : null;
  if (uid && !one("SELECT 1 AS x FROM org_members WHERE org_id = ? AND user_id = ? AND active = 1 AND role IN ('contabilitate','secretariat','director')", orgId, uid)) {
    throw new HttpError(400, 'Persoana aleasă nu face parte din personalul școlii.');
  }
  run('INSERT INTO contab_setari (org_id, cfp_user_id) VALUES (?, ?) ON CONFLICT(org_id) DO UPDATE SET cfp_user_id = excluded.cfp_user_id', orgId, uid);
  log(req.user.id, orgId, 'CFP: persoană desemnată', { user: uid });
  res.json({ ok: true });
});

/** Registrul vizelor CFP, pe an (și exportul pentru Excel). */
function registru(orgId, an) {
  return all(
    `SELECT v.*, d.an AS d_an, d.nr AS d_nr, d.obiect, d.beneficiar, d.articol, u.name AS cine FROM cfp_vize v
       JOIN alop_dosare d ON d.id = v.dosar_id LEFT JOIN users u ON u.id = v.user_id
      WHERE v.org_id = ? AND v.an = ? ORDER BY v.nr`,
    orgId, an,
  );
}
router.get('/orgs/:orgId/cfp', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || new Date().getFullYear();
  res.json({ an, vize: registru(orgId, an) });
});
router.get('/orgs/:orgId/cfp.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || new Date().getFullYear();
  const { csv } = require('../csv');
  const DOC = { angajament: 'Propunere de angajare / angajament bugetar', ordonantare: 'Ordonanțare de plată' };
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="registru-cfp-${an}.csv"`);
  res.send(csv([
    [`Registrul privind operațiunile prezentate la viza de control financiar preventiv · ${an}`],
    [],
    ['Nr. crt.', 'Data', 'Documentul', 'Dosarul ALOP', 'Obiectul', 'Beneficiarul', 'Articolul bugetar', 'Suma (lei)', 'Viză / refuz', 'Motivul refuzului', 'Persoana CFP'],
    ...registru(orgId, an).map((v) => [v.nr, v.created_at.slice(0, 10), DOC[v.document], `${v.d_an}/${String(v.d_nr).padStart(4, '0')}`, v.obiect, v.beneficiar, v.articol, lei(v.suma), v.rezultat === 'viza' ? 'Viză' : 'Refuz', v.motiv, v.cine || '']),
  ]));
});

module.exports = { router, SURSE, STARI, PROIECTE, lei, bani, dosarOut, ia, pas, schimba, eContabil, eDirector };
