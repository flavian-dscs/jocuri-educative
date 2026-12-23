'use strict';
// 💸 Plățile (OPME): din ordonanțările aprobate în ALOP se face un lot de plăți, verificat înainte să ajungă în Forexebug.
// OPME (ordinul de plată multiplu electronic, formularul din Forexebug) se întocmește, se semnează și se trimite tot în
// Forexebug: platforma nu face fișierul oficial (formatul nu îl ghicim). Aici:
//   - conturile școlii la Trezorerie, pe surse de finanțare;
//   - verificările pe fiecare plată: IBAN-ul și CUI-ul beneficiarului (cifrele de control), suma, codul angajamentului;
//   - lotul: pregătit → trimis în Forexebug (cu numărul/recipisa) → plătit; la „plătit”, dosarele ALOP devin plătite;
//   - borderoul lotului, de tipărit și semnat, și tabelul pentru Excel.
const express = require('express');
const { one, all, run, log, db, tx } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { str, oneOf } = require('../validate');
const { SURSE, lei, dosarOut, ia, pas, schimba, eContabil } = require('./alop');
const { ibanValid, ibanTrezorerie, cuiValid } = require('../contab-verificari');
require('./cab'); // coloanele CAB pe dosare

db.exec(`CREATE TABLE IF NOT EXISTS contab_conturi (
  org_id INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  sursa  TEXT NOT NULL,
  iban   TEXT NOT NULL,
  PRIMARY KEY (org_id, sursa)
);
CREATE TABLE IF NOT EXISTS opme_loturi (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an          INTEGER NOT NULL,
  nr          INTEGER NOT NULL,
  sursa       TEXT NOT NULL,
  cont        TEXT NOT NULL,
  data_plata  TEXT NOT NULL,
  stare       TEXT NOT NULL DEFAULT 'pregatit',
  referinta   TEXT NOT NULL DEFAULT '',
  motiv       TEXT NOT NULL DEFAULT '',
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  trimis_at   TEXT,
  platit_at   TEXT,
  UNIQUE (org_id, an, nr)
);
CREATE TABLE IF NOT EXISTS opme_pozitii (
  lot_id      INTEGER NOT NULL REFERENCES opme_loturi(id) ON DELETE CASCADE,
  pozitie     INTEGER NOT NULL,
  dosar_id    INTEGER NOT NULL REFERENCES alop_dosare(id) ON DELETE CASCADE,
  beneficiar  TEXT NOT NULL,
  cui         TEXT NOT NULL,
  iban        TEXT NOT NULL,
  suma        INTEGER NOT NULL,
  explicatie  TEXT NOT NULL,
  cab_cod     TEXT NOT NULL DEFAULT '',
  cab_indicator TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (lot_id, pozitie)
);`);

const STARI_LOT = { pregatit: 'Pregătit (de introdus în Forexebug)', trimis: 'Trimis în Forexebug', platit: 'Plătit', anulat: 'Anulat' };
const ACTIVE = ['pregatit', 'trimis'];

const router = express.Router();
router.use(requireUser);
function cereAcces(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!['superadmin', 'director', 'secretariat', 'contabilitate'].includes(orgRole(req.user, orgId))) throw new HttpError(403, 'Plățile le văd directorul, contabilitatea și secretariatul.');
}
function cereContabil(req, orgId) {
  if (!eContabil(req.user, orgId)) throw new HttpError(403, 'Plățile le pregătește contabilitatea.');
}

/** Lotul activ în care se află un dosar (sau null). */
function lotActiv(dosarId) {
  return one(`SELECT l.id, l.an, l.nr FROM opme_pozitii p JOIN opme_loturi l ON l.id = p.lot_id WHERE p.dosar_id = ? AND l.stare IN ('pregatit','trimis')`, dosarId);
}
const codLot = (l) => `${l.an}/${String(l.nr).padStart(3, '0')}`;

/** Explicația plății: documentul justificativ (de ex. „c/v Factura nr. 1234 din 12.12”). */
const explicatie = (d) => (d.document ? `c/v ${d.document}` : d.obiect).slice(0, 140);

/** Problemele unei plăți: `erori` opresc lotul, `atentie` doar se arată. */
function verifica(d, cont) {
  const erori = [];
  const atentie = [];
  if (!d.iban) erori.push('lipsește IBAN-ul beneficiarului');
  else if (!ibanValid(d.iban)) erori.push('IBAN-ul beneficiarului nu e corect (cifrele de control)');
  if (d.cui && !cuiValid(d.cui)) erori.push('CUI-ul beneficiarului nu e corect (cifra de control)');
  if (!d.cui) atentie.push('fără CUI');
  if (!cont) erori.push(`școala nu are trecut contul de la Trezorerie pentru „${SURSE[d.sursa]}”`);
  if (!d.cab_cod) atentie.push('fără codul angajamentului din CAB');
  if (!d.lichidat) erori.push('suma de plată lipsește');
  return { erori, atentie };
}

function conturi(orgId) {
  return Object.fromEntries(all('SELECT sursa, iban FROM contab_conturi WHERE org_id = ?', orgId).map((c) => [c.sursa, c.iban]));
}

function lotOut(l) {
  const poz = all('SELECT p.*, d.an AS d_an, d.nr AS d_nr, d.obiect FROM opme_pozitii p JOIN alop_dosare d ON d.id = p.dosar_id WHERE p.lot_id = ? ORDER BY p.pozitie', l.id);
  return {
    ...l,
    cod: codLot(l),
    stare_text: STARI_LOT[l.stare],
    sursa_text: SURSE[l.sursa],
    total: poz.reduce((s, p) => s + p.suma, 0),
    pozitii: poz.map((p) => ({ ...p, dosar: `${p.d_an}/${String(p.d_nr).padStart(4, '0')}` })),
    autor: l.created_by ? one('SELECT name FROM users WHERE id = ?', l.created_by)?.name || '' : '',
  };
}

router.get('/orgs/:orgId/opme', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || new Date().getFullYear();
  const c = conturi(orgId);
  const dePlatit = all("SELECT * FROM alop_dosare WHERE org_id = ? AND stare = 'ordonantat' ORDER BY an, nr", orgId)
    .map((d) => {
      const lot = lotActiv(d.id);
      return { ...dosarOut(d), explicatie: explicatie(d), lot: lot ? codLot(lot) : null, ...verifica(d, c[d.sursa]) };
    });
  res.json({
    an,
    surse: SURSE,
    eu: { contabil: eContabil(req.user, orgId) },
    conturi: Object.entries(SURSE).map(([sursa, nume]) => ({ sursa, nume, iban: c[sursa] || '', trezorerie: c[sursa] ? ibanTrezorerie(c[sursa]) : null })),
    de_platit: dePlatit,
    loturi: all('SELECT * FROM opme_loturi WHERE org_id = ? AND an = ? ORDER BY nr DESC', orgId, an).map(lotOut),
  });
});

/** Contul școlii la Trezorerie pentru o sursă de finanțare. */
router.put('/orgs/:orgId/opme/conturi', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const sursa = oneOf(req.body?.sursa, 'Sursa de finanțare', Object.keys(SURSE));
  const iban = (str(req.body?.iban, 'IBAN-ul', { required: false, max: 40 }) || '').toUpperCase().replace(/\s/g, '');
  if (!iban) {
    run('DELETE FROM contab_conturi WHERE org_id = ? AND sursa = ?', orgId, sursa);
    return res.json({ ok: true });
  }
  if (!ibanValid(iban)) throw new HttpError(400, 'IBAN-ul nu e corect: verificați cifrele de control.');
  run('INSERT INTO contab_conturi (org_id, sursa, iban) VALUES (?, ?, ?) ON CONFLICT(org_id, sursa) DO UPDATE SET iban = excluded.iban', orgId, sursa, iban);
  log(req.user.id, orgId, 'OPME: contul de la Trezorerie', { sursa });
  res.json({ ok: true, trezorerie: ibanTrezorerie(iban) });
});

/** Completarea IBAN-ului / CUI-ului beneficiarului pe o ordonanțare aprobată (înainte de lot). */
router.put('/orgs/:orgId/opme/dosar/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const d = ia(orgId, req.params.id);
  if (d.stare !== 'ordonantat') throw new HttpError(409, 'Se completează doar la o ordonanțare aprobată, încă neplătită.');
  const lot = lotActiv(d.id);
  if (lot) throw new HttpError(409, `Dosarul e în lotul ${codLot(lot)}. Anulați întâi lotul.`);
  const iban = (str(req.body?.iban, 'IBAN-ul beneficiarului', { required: false, max: 40 }) || '').toUpperCase().replace(/\s/g, '');
  const cui = (str(req.body?.cui, 'CUI-ul beneficiarului', { required: false, max: 20 }) || '').toUpperCase().replace(/\s/g, '');
  if (iban && !ibanValid(iban)) throw new HttpError(400, 'IBAN-ul beneficiarului nu e corect: verificați cifrele de control.');
  if (cui && !cuiValid(cui)) throw new HttpError(400, 'CUI-ul beneficiarului nu e corect (cifra de control).');
  run('UPDATE alop_dosare SET iban = ?, cui = ? WHERE id = ?', iban, cui, d.id);
  pas(d.id, 'beneficiar', [iban && `IBAN ${iban}`, cui && `CUI ${cui}`].filter(Boolean).join(' · ') || 'datele beneficiarului șterse', req.user.id);
  res.json({ ok: true });
});

/** Lotul nou: ordonanțări aprobate, de pe aceeași sursă (un singur cont plătitor), fără erori. */
router.post('/orgs/:orgId/opme', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const ids = [...new Set((Array.isArray(req.body?.dosare) ? req.body.dosare : []).map(Number).filter(Boolean))];
  if (!ids.length) throw new HttpError(400, 'Alegeți cel puțin o plată.');
  if (ids.length > 200) throw new HttpError(400, 'Cel mult 200 de plăți într-un lot.');
  const data = str(req.body?.data_plata, 'Data plății', { max: 10 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(Date.parse(data))) throw new HttpError(400, 'Data plății nu e corectă.');
  const c = conturi(orgId);
  const dosare = ids.map((id) => ia(orgId, id));
  const surse = new Set(dosare.map((d) => d.sursa));
  if (surse.size > 1) throw new HttpError(400, 'Un lot are o singură sursă de finanțare (un singur cont plătitor). Faceți câte un lot pe sursă.');
  const sursa = dosare[0].sursa;
  for (const d of dosare) {
    const cod = `${d.an}/${String(d.nr).padStart(4, '0')}`;
    if (d.stare !== 'ordonantat') throw new HttpError(409, `Dosarul ${cod} nu e o ordonanțare aprobată, de plătit.`);
    const lot = lotActiv(d.id);
    if (lot) throw new HttpError(409, `Dosarul ${cod} e deja în lotul ${codLot(lot)}.`);
    const { erori } = verifica(d, c[d.sursa]);
    if (erori.length) throw new HttpError(400, `Dosarul ${cod}: ${erori.join('; ')}.`);
  }
  const an = Number(data.slice(0, 4));
  const id = tx(() => {
    const nr = (one('SELECT MAX(nr) AS n FROM opme_loturi WHERE org_id = ? AND an = ?', orgId, an).n || 0) + 1;
    const lotId = Number(run('INSERT INTO opme_loturi (org_id, an, nr, sursa, cont, data_plata, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)', orgId, an, nr, sursa, c[sursa], data, req.user.id).lastInsertRowid);
    dosare.forEach((d, i) => {
      run(
        'INSERT INTO opme_pozitii (lot_id, pozitie, dosar_id, beneficiar, cui, iban, suma, explicatie, cab_cod, cab_indicator) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        lotId, i + 1, d.id, d.beneficiar, d.cui, d.iban, d.lichidat, explicatie(d), d.cab_cod, d.cab_indicator,
      );
      pas(d.id, 'opme', `În lotul de plăți ${an}/${String(nr).padStart(3, '0')}, poziția ${i + 1}`, req.user.id);
    });
    return lotId;
  });
  const lot = lotOut(one('SELECT * FROM opme_loturi WHERE id = ?', id));
  log(req.user.id, orgId, 'OPME: lot pregătit', { lot: lot.cod, plati: dosare.length, total: lei(lot.total) });
  res.status(201).json({ lot });
});

/** Lotul: trimis în Forexebug (cu numărul), plătit (dosarele devin plătite) sau anulat. */
router.post('/orgs/:orgId/opme/:id/stare', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  cereContabil(req, orgId);
  const l = one('SELECT * FROM opme_loturi WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!l) throw new HttpError(404, 'Lotul nu există.');
  const actiune = oneOf(req.body?.actiune, 'Acțiunea', ['trimis', 'platit', 'anuleaza']);
  let mesaj;
  tx(() => {
    if (actiune === 'trimis') {
      if (l.stare !== 'pregatit') throw new HttpError(409, 'Doar un lot pregătit se trece ca trimis.');
      const ref = str(req.body?.referinta, 'Numărul OPME sau al recipisei din Forexebug', { max: 80 });
      run("UPDATE opme_loturi SET stare = 'trimis', referinta = ?, trimis_at = datetime('now') WHERE id = ?", ref, l.id);
      mesaj = 'Lotul e trecut ca trimis în Forexebug.';
    } else if (actiune === 'platit') {
      if (l.stare !== 'trimis') throw new HttpError(409, 'Se trece ca plătit doar un lot trimis în Forexebug.');
      const poz = all('SELECT * FROM opme_pozitii WHERE lot_id = ? ORDER BY pozitie', l.id);
      const data = l.data_plata.split('-').reverse().join('.');
      for (const p of poz) {
        const d = ia(orgId, p.dosar_id);
        if (d.stare !== 'ordonantat') continue;
        const op = `OPME ${l.referinta || codLot(l)} din ${data}, poziția ${p.pozitie}`.slice(0, 80);
        schimba(d, 'platit', { op });
        pas(d.id, 'plata', `${op} · ${lei(p.suma)} lei`, req.user.id);
      }
      run("UPDATE opme_loturi SET stare = 'platit', platit_at = datetime('now') WHERE id = ?", l.id);
      mesaj = `Lotul e plătit: ${poz.length} ${poz.length === 1 ? 'dosar a trecut' : 'dosare au trecut'} la „Plătit”.`;
    } else {
      if (!ACTIVE.includes(l.stare)) throw new HttpError(409, 'Lotul e deja închis.');
      const motiv = str(req.body?.motiv, 'Motivul anulării', { max: 200 });
      run("UPDATE opme_loturi SET stare = 'anulat', motiv = ? WHERE id = ?", motiv, l.id);
      for (const p of all('SELECT dosar_id, pozitie FROM opme_pozitii WHERE lot_id = ?', l.id)) pas(p.dosar_id, 'opme', `Lotul ${codLot(l)} a fost anulat: ${motiv}`, req.user.id);
      mesaj = 'Lotul a fost anulat; plățile se pot pune într-un lot nou.';
    }
  });
  log(req.user.id, orgId, `OPME: ${actiune}`, { lot: codLot(l) });
  res.json({ mesaj, lot: lotOut(one('SELECT * FROM opme_loturi WHERE id = ?', l.id)) });
});

router.get('/orgs/:orgId/opme-lot/:id/csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const l = one('SELECT * FROM opme_loturi WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!l) throw new HttpError(404, 'Lotul nu există.');
  const x = lotOut(l);
  const { csv } = require('../csv');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="plati-${x.an}-${String(x.nr).padStart(3, '0')}.csv"`);
  res.send(csv([
    [`Lotul de plăți ${x.cod} · ${x.sursa_text} · contul plătitor ${x.cont} · data plății ${x.data_plata} (tabel de lucru, nu fișierul OPME)`],
    [],
    ['Poziția', 'Dosarul ALOP', 'Beneficiarul', 'CUI', 'IBAN', 'Suma (lei)', 'Explicația', 'Codul angajamentului', 'Indicatorul'],
    ...x.pozitii.map((p) => [p.pozitie, p.dosar, p.beneficiar, p.cui, p.iban, lei(p.suma), p.explicatie, p.cab_cod, p.cab_indicator]),
    ['', '', 'Total', '', '', lei(x.total)],
  ]));
});

module.exports = { router, lotActiv, codLot };
