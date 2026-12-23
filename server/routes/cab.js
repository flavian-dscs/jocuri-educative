'use strict';
// 📑 Bugetul și CAB (controlul angajamentelor bugetare).
// Angajamentele se înregistrează tot în CAB, în Forexebug: platforma nu trimite nimic acolo. Aici ținem:
//   - creditele aprobate pe sursă și articol bugetar, cu istoricul modificărilor (rectificări, virări);
//   - disponibilul: credite − ce s-a angajat − ce așteaptă angajarea (propuneri în lucru);
//   - codul și indicatorul angajamentului primite din CAB, pe fiecare dosar ALOP (trec apoi pe ordinul de plată);
//   - lista operațiunilor de făcut în CAB: angajamente de înregistrat, recepții de înregistrat, plăți fără cod.
// Nu ghicim formatul de import al CAB: lista se descarcă doar ca tabel de lucru (CSV), nu ca fișier de import.
const express = require('express');
const { one, all, run, log, db, tx } = require('../db');
const { HttpError, requireUser, requireOrgMember, orgRole } = require('../auth');
const { str, oneOf } = require('../validate');
const { SURSE, lei } = require('./alop'); // creează și tabelele ALOP

db.exec(`CREATE TABLE IF NOT EXISTS buget_credite (
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an         INTEGER NOT NULL,
  sursa      TEXT NOT NULL,
  articol    TEXT NOT NULL,
  credite    INTEGER NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, an, sursa, articol)
);
CREATE TABLE IF NOT EXISTS buget_modificari (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  an         INTEGER NOT NULL,
  sursa      TEXT NOT NULL,
  articol    TEXT NOT NULL,
  inainte    INTEGER,
  dupa       INTEGER NOT NULL,
  motiv      TEXT NOT NULL DEFAULT '',
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);`);
{
  const col = db.prepare('PRAGMA table_info(alop_dosare)').all().map((c) => c.name);
  for (const [c, def] of [
    ['cab_cod', "TEXT NOT NULL DEFAULT ''"],
    ['cab_indicator', "TEXT NOT NULL DEFAULT ''"],
    ['cab_data', "TEXT NOT NULL DEFAULT ''"],
    ['cab_receptie', "TEXT NOT NULL DEFAULT ''"],
  ]) if (!col.includes(c)) db.exec(`ALTER TABLE alop_dosare ADD COLUMN ${c} ${def}`);
}

// ce consumă creditele: angajamentele aprobate (după lichidare, suma lichidată) și ce așteaptă angajarea
const IN_LUCRU = ['propunere', 'viza_angajament'];
const ANGAJATE = ['angajat', 'lichidat', 'ordonantare', 'viza_ordonantare', 'ordonantat', 'platit'];
const consum = (d) => (['angajat'].includes(d.stare) ? d.suma : d.lichidat ?? d.suma);

/** Situația unui articol: credite, angajat, în lucru, plătit, disponibil. `faraDosar` îl scoate pe cel verificat acum. */
function situatie(orgId, an, sursa, articol, faraDosar = 0) {
  const b = one('SELECT credite FROM buget_credite WHERE org_id = ? AND an = ? AND sursa = ? AND articol = ?', orgId, an, sursa, articol);
  const ds = all("SELECT id, stare, suma, lichidat FROM alop_dosare WHERE org_id = ? AND an = ? AND sursa = ? AND articol = ? AND stare != 'anulat' AND id != ?", orgId, an, sursa, articol, faraDosar);
  const angajat = ds.filter((d) => ANGAJATE.includes(d.stare)).reduce((s, d) => s + consum(d), 0);
  const inLucru = ds.filter((d) => IN_LUCRU.includes(d.stare)).reduce((s, d) => s + d.suma, 0);
  const platit = ds.filter((d) => d.stare === 'platit').reduce((s, d) => s + (d.lichidat ?? d.suma), 0);
  const credite = b ? b.credite : null;
  return { credite, angajat, in_lucru: inLucru, platit, disponibil: credite == null ? null : credite - angajat - inLucru };
}

/** Avertismentul pentru o propunere nouă (nu o oprește: bugetul poate fi încă neintrodus). */
function avertismentPropunere(orgId, an, sursa, articol, suma, faraDosar = 0) {
  const s = situatie(orgId, an, sursa, articol, faraDosar);
  if (s.credite == null) return `Bugetul pe articolul „${articol}” (${SURSE[sursa]}) nu e introdus în 📑 Bugetul și CAB, așa că nu am putut verifica disponibilul.`;
  if (suma > s.disponibil) return `Atenție: suma depășește disponibilul pe articol (${lei(Math.max(s.disponibil, 0))} lei). Viza CFP nu se va putea da până nu se suplimentează creditele.`;
  return '';
}

/** La viza CFP pe angajament: dacă articolul are buget introdus, nu se angajează peste disponibil. */
function verificaDisponibil(d) {
  const s = situatie(d.org_id, d.an, d.sursa, d.articol, d.id);
  if (s.credite == null) return;
  // propunerile celelalte în lucru nu blochează viza: contează doar ce e deja angajat
  const ramas = s.credite - s.angajat;
  if (d.suma > ramas) throw new HttpError(409, `Viza nu se poate da: suma (${lei(d.suma)} lei) depășește creditele disponibile pe articol (${lei(Math.max(ramas, 0))} lei). Suplimentați întâi bugetul, în 📑 Bugetul și CAB.`);
}

const router = express.Router();
router.use(requireUser);

const rol = (user, orgId) => orgRole(user, orgId);
function cereAcces(req, orgId) {
  requireOrgMember(req.user, orgId, { personal: true });
  if (!['superadmin', 'director', 'secretariat', 'contabilitate'].includes(rol(req.user, orgId))) throw new HttpError(403, 'Bugetul și CAB le folosesc directorul, contabilitatea și secretariatul.');
}
const poateModifica = (user, orgId) => ['superadmin', 'director', 'contabilitate'].includes(rol(user, orgId));

/** Suma în lei → bani; aici se acceptă și zero (un articol fără credite). */
function bani(v, label) {
  const n = Number(String(v ?? '').replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
  if (!Number.isFinite(n) || n < 0 || n > 1e10) throw new HttpError(400, `${label}: scrieți o sumă în lei.`);
  return Math.round(n * 100);
}

/** Ce e de făcut în CAB pentru un dosar (sau null). */
function operatieCab(d) {
  if (d.stare === 'anulat') return null;
  if (ANGAJATE.includes(d.stare) && !d.cab_cod) return d.stare === 'platit' ? 'plata_fara_cod' : 'angajament';
  if (['lichidat', 'ordonantare', 'viza_ordonantare', 'ordonantat', 'platit'].includes(d.stare) && !d.cab_receptie) return 'receptie';
  return null;
}
const OPERATII = {
  angajament: 'Înregistrați angajamentul în CAB și treceți aici codul primit',
  receptie: 'Înregistrați recepția (factura) în CAB',
  plata_fara_cod: 'Plătit fără codul angajamentului: verificați în CAB',
};

function stare(orgId, an) {
  const dosare = all('SELECT * FROM alop_dosare WHERE org_id = ? AND an = ? ORDER BY nr', orgId, an);
  const chei = new Map();
  for (const b of all('SELECT sursa, articol FROM buget_credite WHERE org_id = ? AND an = ?', orgId, an)) chei.set(`${b.sursa}|${b.articol}`, b);
  for (const d of dosare) if (d.stare !== 'anulat') chei.set(`${d.sursa}|${d.articol}`, { sursa: d.sursa, articol: d.articol });
  const articole = [...chei.values()]
    .map((k) => ({ ...k, sursa_text: SURSE[k.sursa], ...situatie(orgId, an, k.sursa, k.articol) }))
    .sort((a, b) => a.sursa.localeCompare(b.sursa) || a.articol.localeCompare(b.articol));
  const angajamente = dosare
    .filter((d) => ANGAJATE.includes(d.stare))
    .map((d) => ({
      id: d.id, cod: `${d.an}/${String(d.nr).padStart(4, '0')}`, obiect: d.obiect, beneficiar: d.beneficiar, sursa_text: SURSE[d.sursa], articol: d.articol,
      stare: d.stare, suma: d.suma, lichidat: d.lichidat, op: d.op, cab_cod: d.cab_cod, cab_indicator: d.cab_indicator, cab_data: d.cab_data, cab_receptie: d.cab_receptie,
      operatie: operatieCab(d), operatie_text: OPERATII[operatieCab(d)] || '',
    }));
  return { articole, angajamente };
}

router.get('/orgs/:orgId/cab', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || new Date().getFullYear();
  const { articole, angajamente } = stare(orgId, an);
  const t = articole.reduce((s, a) => ({ credite: s.credite + (a.credite || 0), angajat: s.angajat + a.angajat, in_lucru: s.in_lucru + a.in_lucru, platit: s.platit + a.platit }), { credite: 0, angajat: 0, in_lucru: 0, platit: 0 });
  res.json({
    an,
    surse: SURSE,
    eu: { modifica: poateModifica(req.user, orgId) },
    articole,
    total: t,
    angajamente,
    de_facut: angajamente.filter((a) => a.operatie),
    fara_buget: articole.filter((a) => a.credite == null).length,
    peste: articole.filter((a) => a.disponibil != null && a.disponibil < 0).length,
    modificari: all(
      'SELECT m.*, u.name AS cine FROM buget_modificari m LEFT JOIN users u ON u.id = m.user_id WHERE m.org_id = ? AND m.an = ? ORDER BY m.id DESC LIMIT 100',
      orgId, an,
    ).map((m) => ({ ...m, sursa_text: SURSE[m.sursa] })),
  });
});

/** Creditele aprobate pe un articol (prima introducere, rectificare sau virare), cu motivul în istoric. */
router.put('/orgs/:orgId/cab/buget', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  if (!poateModifica(req.user, orgId)) throw new HttpError(403, 'Bugetul îl modifică directorul sau contabilitatea.');
  const b = req.body || {};
  const an = Number(b.an) || new Date().getFullYear();
  if (an < 2020 || an > new Date().getFullYear() + 1) throw new HttpError(400, 'Anul nu e corect.');
  const sursa = oneOf(b.sursa, 'Sursa de finanțare', Object.keys(SURSE));
  const articol = str(b.articol, 'Articolul bugetar', { max: 80 });
  const credite = bani(b.credite, 'Creditele aprobate');
  const motiv = str(b.motiv, 'Motivul (de ex. bugetul aprobat, rectificare, virare)', { required: false, max: 200 }) || '';
  const inainte = one('SELECT credite FROM buget_credite WHERE org_id = ? AND an = ? AND sursa = ? AND articol = ?', orgId, an, sursa, articol)?.credite ?? null;
  if (inainte === credite) return res.json({ ok: true, neschimbat: true });
  const s = situatie(orgId, an, sursa, articol);
  if (credite < s.angajat) throw new HttpError(400, `Creditele nu pot fi mai mici decât ce s-a angajat deja pe articol (${lei(s.angajat)} lei).`);
  tx(() => {
    run(
      "INSERT INTO buget_credite (org_id, an, sursa, articol, credite) VALUES (?, ?, ?, ?, ?) ON CONFLICT(org_id, an, sursa, articol) DO UPDATE SET credite = excluded.credite, updated_at = datetime('now')",
      orgId, an, sursa, articol, credite,
    );
    run('INSERT INTO buget_modificari (org_id, an, sursa, articol, inainte, dupa, motiv, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', orgId, an, sursa, articol, inainte, credite, motiv, req.user.id);
  });
  log(req.user.id, orgId, 'Buget: credite pe articol', { an, articol, credite: lei(credite) });
  res.json({ ok: true, ...situatie(orgId, an, sursa, articol) });
});

/** Codul și indicatorul angajamentului din CAB și recepția înregistrată, pe un dosar ALOP. */
router.put('/orgs/:orgId/alop/:id/cab', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  if (!poateModifica(req.user, orgId)) throw new HttpError(403, 'Datele din CAB le trece contabilitatea.');
  const d = one('SELECT * FROM alop_dosare WHERE id = ? AND org_id = ?', Number(req.params.id), orgId);
  if (!d) throw new HttpError(404, 'Dosarul nu există.');
  if (d.stare === 'anulat') throw new HttpError(409, 'Dosarul e anulat.');
  const b = req.body || {};
  const cod = (str(b.cab_cod, 'Codul angajamentului', { required: false, max: 40 }) || '').toUpperCase().replace(/\s/g, '');
  const indicator = (str(b.cab_indicator, 'Indicatorul angajamentului', { required: false, max: 40 }) || '').toUpperCase().replace(/\s/g, '');
  if (cod && !/^[A-Z0-9][A-Z0-9./-]*$/.test(cod)) throw new HttpError(400, 'Codul angajamentului are doar litere, cifre și semnele . / -');
  if (indicator && !/^[A-Z0-9][A-Z0-9./-]*$/.test(indicator)) throw new HttpError(400, 'Indicatorul are doar litere, cifre și semnele . / -');
  const receptie = !!b.receptie;
  if (receptie && d.lichidat == null) throw new HttpError(409, 'Recepția se înregistrează după lichidare (după factură).');
  if (receptie && !cod) throw new HttpError(400, 'Treceți întâi codul angajamentului.');
  const azi = new Date().toISOString().slice(0, 10);
  const data = cod ? (cod === d.cab_cod ? d.cab_data || azi : azi) : '';
  const rec = receptie ? d.cab_receptie || azi : '';
  tx(() => {
    run("UPDATE alop_dosare SET cab_cod = ?, cab_indicator = ?, cab_data = ?, cab_receptie = ?, updated_at = updated_at WHERE id = ?", cod, indicator, data, rec, d.id);
    const det = [cod ? `cod ${cod}` : 'fără cod', indicator ? `indicator ${indicator}` : '', rec ? 'recepția înregistrată' : ''].filter(Boolean).join(' · ');
    if (cod !== d.cab_cod || indicator !== d.cab_indicator || rec !== d.cab_receptie) run('INSERT INTO alop_pasi (dosar_id, pas, detalii, user_id) VALUES (?, ?, ?, ?)', d.id, 'cab', det, req.user.id);
  });
  log(req.user.id, orgId, 'CAB: datele angajamentului', { dosar: `${d.an}/${d.nr}`, cod });
  res.json({ ok: true });
});

router.get('/orgs/:orgId/cab.csv', (req, res) => {
  const orgId = Number(req.params.orgId);
  cereAcces(req, orgId);
  const an = Number(req.query.an) || new Date().getFullYear();
  const { articole, angajamente } = stare(orgId, an);
  const { csv } = require('../csv');
  const L = (b) => (b == null ? '' : lei(b));
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="buget-cab-${an}.csv"`);
  res.send(csv([
    [`Situația creditelor și a angajamentelor · ${an} (tabel de lucru, nu fișier de import în CAB)`],
    [],
    ['Sursa de finanțare', 'Articolul bugetar', 'Credite aprobate (lei)', 'Angajat (lei)', 'În curs de angajare (lei)', 'Plătit (lei)', 'Disponibil (lei)'],
    ...articole.map((a) => [a.sursa_text, a.articol, L(a.credite), L(a.angajat), L(a.in_lucru), L(a.platit), L(a.disponibil)]),
    [],
    ['Dosarul ALOP', 'Obiectul', 'Beneficiarul', 'Sursa', 'Articolul', 'Suma angajată (lei)', 'Suma lichidată (lei)', 'Codul angajamentului (CAB)', 'Indicatorul', 'Înregistrat în CAB', 'Recepția în CAB', 'Ordinul de plată', 'De făcut în CAB'],
    ...angajamente.map((a) => [a.cod, a.obiect, a.beneficiar, a.sursa_text, a.articol, L(a.suma), L(a.lichidat), a.cab_cod, a.cab_indicator, a.cab_data, a.cab_receptie, a.op, a.operatie_text]),
  ]));
});

module.exports = { router, situatie, avertismentPropunere, verificaDisponibil };
