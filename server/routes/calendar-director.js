'use strict';
// 🗓️ Calendarul directorului: într-un singur loc, anul școlar (modulele, vacanțele, zilele libere, vacanța intersemestrială),
// evenimentele directorului (consiliul de administrație, consiliul profesoral, ședințe, inspecții, termene, activități),
// termenele deschise din registrul de intrări-ieșiri și evaluările programate la clase. Se descarcă și pentru calendarul
// telefonului (.ics). Îl văd și îl completează directorul și secretariatul (care ține adesea agenda directorului).
// Nu punem termene legale „ghicite”: termenele oficiale (SIIIR, RAEI etc.) le adaugă școala, după adresele primite.
const express = require('express');
const { db, one, all, run, log } = require('../db');
const { HttpError, requireUser, orgRole } = require('../auth');
const { className } = require('../domain');
const C = require('../calendar');
const { ziRo } = require('./zi');

db.exec(`
CREATE TABLE IF NOT EXISTS dir_evenimente (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  serie       TEXT,
  titlu       TEXT NOT NULL,
  tip         TEXT NOT NULL,
  zi          TEXT NOT NULL,
  ora         TEXT,
  pana        TEXT,
  loc         TEXT,
  note        TEXT,
  rezolvat_la TEXT,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS dir_evenimente_zi ON dir_evenimente (org_id, zi);
`);

const ROLURI = ['superadmin', 'director', 'secretariat'];
const TIPURI = {
  ca: { ic: '🏛️', nume: 'Consiliul de administrație' },
  cp: { ic: '👩‍🏫', nume: 'Consiliul profesoral' },
  sedinta: { ic: '🤝', nume: 'Ședință' },
  inspectie: { ic: '🔎', nume: 'Inspecție / control' },
  termen: { ic: '⏰', nume: 'Termen' },
  activitate: { ic: '🎉', nume: 'Activitate a școlii' },
  altul: { ic: '📌', nume: 'Altceva' },
};
const MAX_ZILE = 120; // cel mult atâtea zile într-o cerere
const eZi = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T12:00:00Z`));
const eOra = (s) => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const zile = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 864e5);

function cineVede(user, orgId) {
  const r = orgRole(user, orgId);
  if (!ROLURI.includes(r)) throw new HttpError(403, 'Calendarul directorului îl văd directorul și secretariatul.');
  return r;
}

// ---------------------------------------------------------------- ce apare în calendar
function anScolar(de, pana, lunea) {
  const ev = [];
  for (const an of C.ANI) {
    if (an.sfarsit < C.plus(de, -80) || an.start > pana) continue;
    const m = lunea && an.mobila.includes(lunea) ? [C.plus(lunea, -2), C.plus(lunea, 6)] : null;
    const module = an.module.map(([a, b], i) => [a || (m ? C.plus(m[1], 1) : null), b || (m ? C.plus(m[0], -1) : null), i + 1]);
    for (const [a, b, n] of module) {
      if (a) ev.push({ sursa: 'an', tip: 'an', ic: '🏁', zi: a, titlu: `Începe modulul ${n}` });
      if (b) ev.push({ sursa: 'an', tip: 'an', ic: '🏁', zi: b, titlu: `Se încheie modulul ${n}` });
    }
    for (const [a, b, nume] of [...an.vacante, ...(m ? [[m[0], m[1], 'vacanța intersemestrială']] : [])])
      ev.push({ sursa: 'an', tip: 'vacanta', ic: '🏖️', zi: a, pana: b, titlu: nume[0].toUpperCase() + nume.slice(1) });
    if (!m) for (const l of an.mobila) ev.push({ sursa: 'an', tip: 'vacanta', ic: '❔', zi: l, titlu: 'Posibila vacanță intersemestrială (școala nu a ales-o încă)' });
    for (const [z, nume] of an.libere) ev.push({ sursa: 'an', tip: 'libera', ic: '🇷🇴', zi: z, titlu: `Zi liberă: ${nume}` });
    ev.push({ sursa: 'an', tip: 'an', ic: '🔔', zi: an.start, titlu: `Începe anul școlar ${an.nume}` });
    ev.push({ sursa: 'an', tip: 'an', ic: '🎓', zi: an.sfarsit, titlu: `Se încheie anul școlar ${an.nume}` });
  }
  // o vacanță care a început înainte de interval apare în prima zi a intervalului
  return ev.filter((e) => (e.pana || e.zi) >= de && e.zi <= pana).map((e) => (e.zi < de ? { ...e, zi: de, continuare: true } : e));
}

const evOut = (e) => ({ sursa: 'eu', id: e.id, serie: e.serie, tip: e.tip, ic: TIPURI[e.tip]?.ic || '📌', tip_nume: TIPURI[e.tip]?.nume || '', zi: e.zi, ora: e.ora, pana: e.pana, titlu: e.titlu, loc: e.loc || '', note: e.note || '', rezolvat: !!e.rezolvat_la, autor: e.autor || '' });

function evenimente(orgId, de, pana) {
  const proprii = all(`SELECT e.*, u.name AS autor FROM dir_evenimente e LEFT JOIN users u ON u.id = e.created_by
    WHERE e.org_id = ? AND e.zi <= ? AND COALESCE(e.pana, e.zi) >= ? ORDER BY e.zi, e.ora`, orgId, pana, de).map(evOut);
  const termene = all(`SELECT id, an, nr, data, emitent, continut, termen FROM reg_randuri
    WHERE org_id = ? AND termen BETWEEN ? AND ? AND anulat_la IS NULL AND rezolvat_la IS NULL ORDER BY termen, nr`, orgId, de, pana)
    .map((r) => ({ sursa: 'registru', tip: 'termen', ic: '📒', zi: r.termen, titlu: `Termen: ${r.continut}`, detalii: `nr. ${r.nr}/${r.data.split('-').reverse().join('.')} · ${r.emitent}`, id: r.id }));
  const clase = new Map(all('SELECT * FROM classes WHERE org_id = ?', orgId).map((c) => [c.id, c]));
  const nume = (cid) => (clase.get(cid) ? className(clase.get(cid)) : 'o clasă');
  const evaluari = [];
  for (const [tabel, fel] of [['ef_sesiuni', 'ef'], ['en_sesiuni', 'en']]) {
    let r = [];
    try {
      r = all(`SELECT s.class_id, s.test_id, s.zi FROM ${tabel} s JOIN classes c ON c.id = s.class_id WHERE c.org_id = ? AND s.zi BETWEEN ? AND ?`, orgId, de, pana);
    } catch {
      r = []; // tabelul nu există încă (modulul nu a fost încărcat)
    }
    for (const s of r) {
      const ce = fel === 'en' ? 'Test de antrenament pentru Evaluarea Națională' : s.test_id.endsWith('-initial') ? 'Evaluarea inițială' : 'Evaluarea finală';
      evaluari.push({ sursa: 'clase', tip: 'evaluare', ic: '📝', zi: s.zi, titlu: `${ce} · ${nume(s.class_id)}`, test_id: s.test_id });
    }
  }
  // aceeași evaluare la o clasă (mai multe materii în aceeași zi) apare o singură dată
  const unice = [...new Map(evaluari.map((e) => [`${e.zi}|${e.titlu}`, e])).values()];
  const toate = [...anScolar(de, pana, C.mobilaScolii(orgId)), ...proprii, ...termene, ...unice];
  const ordine = { vacanta: 0, libera: 1, an: 2 };
  return toate.sort((a, b) => a.zi.localeCompare(b.zi) || (ordine[a.tip] ?? 5) - (ordine[b.tip] ?? 5) || String(a.ora || '').localeCompare(String(b.ora || '')));
}

function valideaza(b) {
  const titlu = String(b?.titlu ?? '').trim().slice(0, 200);
  if (!titlu) throw new HttpError(400, 'Scrieți titlul.');
  const tip = String(b?.tip || 'altul');
  if (!TIPURI[tip]) throw new HttpError(400, 'Alegeți felul evenimentului.');
  if (!eZi(b?.zi)) throw new HttpError(400, 'Alegeți ziua.');
  const ora = b?.ora ? String(b.ora) : null;
  if (ora && !eOra(ora)) throw new HttpError(400, 'Ora trebuie scrisă ca 14:30.');
  const pana = b?.pana ? String(b.pana) : null;
  if (pana && (!eZi(pana) || pana < b.zi)) throw new HttpError(400, '„Până la” trebuie să fie după prima zi.');
  if (pana && zile(b.zi, pana) > 60) throw new HttpError(400, 'Un eveniment ține cel mult 60 de zile.');
  return {
    titlu, tip, zi: b.zi, ora, pana: pana === b.zi ? null : pana,
    loc: String(b?.loc ?? '').trim().slice(0, 200) || null,
    note: String(b?.note ?? '').trim().slice(0, 2000) || null,
  };
}

// zilele repetării lunare: aceeași zi din lună (sau ultima zi a lunii), până la sfârșitul anului școlar;
// o repetare care cade sâmbăta, duminica sau într-o zi liberă legală se mută pe următoarea zi lucrătoare
function zileLunare(zi) {
  const an = C.ANI.find((a) => zi >= C.plus(a.start, -80) && zi <= a.sfarsit);
  if (!an) return [zi];
  const [y, m, d] = zi.split('-').map(Number);
  const rez = [];
  for (let k = 0; k < 12; k++) {
    const luna = new Date(Date.UTC(y, m - 1 + k, 1));
    const ultima = new Date(Date.UTC(luna.getUTCFullYear(), luna.getUTCMonth() + 1, 0)).getUTCDate();
    let z = new Date(Date.UTC(luna.getUTCFullYear(), luna.getUTCMonth(), Math.min(d, ultima))).toISOString().slice(0, 10);
    if (k > 0) while ([0, 6].includes(new Date(`${z}T12:00:00Z`).getUTCDay()) || an.libere.some(([l]) => l === z)) z = C.plus(z, 1);
    if (z > an.sfarsit) break;
    rez.push(z);
  }
  return rez;
}

// ---------------------------------------------------------------- .ics (calendarul telefonului)
const icsText = (s) => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const icsZi = (z) => z.replace(/-/g, '');
function icsLinie(l) {
  // liniile mai lungi de 75 de octeți se rup (RFC 5545)
  const b = Buffer.from(l, 'utf8');
  if (b.length <= 75) return l;
  const parti = [];
  let start = 0;
  while (start < b.length) {
    let end = Math.min(start + (start ? 74 : 75), b.length);
    while (end < b.length && (b[end] & 0xc0) === 0x80) end--;
    parti.push(b.slice(start, end).toString('utf8'));
    start = end;
  }
  return parti.join('\r\n ');
}
function ics(orgId, numeScoala, ev) {
  const acum = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const linii = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//sKOOLplay//Calendarul directorului//RO', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${icsText(`Calendarul directorului · ${numeScoala}`)}`,
    // fusul orar folosit la DTSTART;TZID (RFC 5545 cere definiția lui): ora României, cu trecerea la ora de vară
    'BEGIN:VTIMEZONE', 'TZID:Europe/Bucharest',
    'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0300', 'TZNAME:EEST', 'DTSTART:19700329T030000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
    'BEGIN:STANDARD', 'TZOFFSETFROM:+0300', 'TZOFFSETTO:+0200', 'TZNAME:EET', 'DTSTART:19701025T040000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
    'END:VTIMEZONE'];
  for (const e of ev) {
    const uid = `${e.sursa}-${e.id || icsZi(e.zi)}-${Buffer.from(e.titlu).toString('base64url').slice(0, 24)}@skoolplay-${orgId}`;
    linii.push('BEGIN:VEVENT', `UID:${uid}`, `DTSTAMP:${acum}`);
    if (e.ora) {
      const [hh, mm] = e.ora.split(':');
      linii.push(`DTSTART;TZID=Europe/Bucharest:${icsZi(e.zi)}T${hh}${mm}00`, `DURATION:PT1H`);
    } else {
      linii.push(`DTSTART;VALUE=DATE:${icsZi(e.zi)}`, `DTEND;VALUE=DATE:${icsZi(C.plus(e.pana || e.zi, 1))}`);
    }
    linii.push(`SUMMARY:${icsText(`${e.ic} ${e.titlu}`)}`);
    if (e.loc) linii.push(`LOCATION:${icsText(e.loc)}`);
    if (e.note || e.detalii) linii.push(`DESCRIPTION:${icsText(e.note || e.detalii)}`);
    linii.push('END:VEVENT');
  }
  linii.push('END:VCALENDAR');
  return linii.map(icsLinie).join('\r\n') + '\r\n';
}

// ---------------------------------------------------------------- rutele
const router = express.Router();
router.use(requireUser);

router.get('/orgs/:orgId/calendar-director', (req, res) => {
  const orgId = Number(req.params.orgId);
  cineVede(req.user, orgId);
  const azi = ziRo();
  const de = eZi(req.query.de) ? req.query.de : azi.slice(0, 8) + '01';
  const pana = eZi(req.query.pana) ? req.query.pana : C.plus(de, 41);
  if (pana < de || zile(de, pana) > MAX_ZILE) throw new HttpError(400, `Alegeți cel mult ${MAX_ZILE} de zile.`);
  const urmeaza = evenimente(orgId, azi, C.plus(azi, 14)).filter((e) => e.sursa !== 'an' || e.tip !== 'an' || e.zi === azi);
  res.json({ azi, de, pana, tipuri: TIPURI, evenimente: evenimente(orgId, de, pana), urmeaza, rezumat: C.rezumat(azi, C.mobilaScolii(orgId)) });
});

// următoarele zile, pentru panoul școlii
router.get('/orgs/:orgId/calendar-director/urmeaza', (req, res) => {
  const orgId = Number(req.params.orgId);
  cineVede(req.user, orgId);
  const azi = ziRo();
  res.json({ azi, evenimente: evenimente(orgId, azi, C.plus(azi, 7)).filter((e) => ['eu', 'registru', 'clase'].includes(e.sursa) && !e.rezolvat).slice(0, 8) });
});

router.post('/orgs/:orgId/calendar-director', (req, res) => {
  const orgId = Number(req.params.orgId);
  cineVede(req.user, orgId);
  const v = valideaza(req.body);
  const lunar = !!req.body?.lunar;
  const lista = lunar ? zileLunare(v.zi) : [v.zi];
  if (lunar && v.pana) throw new HttpError(400, 'Un eveniment pe mai multe zile nu se repetă lunar.');
  const serie = lista.length > 1 ? `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}` : null;
  const ids = lista.map((z) => Number(run('INSERT INTO dir_evenimente (org_id, serie, titlu, tip, zi, ora, pana, loc, note, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    orgId, serie, v.titlu, v.tip, z, v.ora, v.pana, v.loc, v.note, req.user.id).lastInsertRowid));
  log(req.user.id, orgId, 'eveniment în calendarul directorului', { titlu: v.titlu, zi: v.zi, ori: ids.length });
  res.status(201).json({ ids, evenimente: ids.map((id) => evOut(one('SELECT * FROM dir_evenimente WHERE id = ?', id))) });
});

function alScolii(orgId, id) {
  const e = one('SELECT * FROM dir_evenimente WHERE id = ? AND org_id = ?', Number(id), orgId);
  if (!e) throw new HttpError(404, 'Evenimentul nu există.');
  return e;
}

router.put('/orgs/:orgId/calendar-director/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cineVede(req.user, orgId);
  const e = alScolii(orgId, req.params.id);
  if (req.body && Object.keys(req.body).length === 1 && 'rezolvat' in req.body) {
    run('UPDATE dir_evenimente SET rezolvat_la = ? WHERE id = ?', req.body.rezolvat ? new Date().toISOString() : null, e.id);
  } else {
    const v = valideaza(req.body);
    run('UPDATE dir_evenimente SET titlu = ?, tip = ?, zi = ?, ora = ?, pana = ?, loc = ?, note = ? WHERE id = ?', v.titlu, v.tip, v.zi, v.ora, v.pana, v.loc, v.note, e.id);
  }
  res.json({ eveniment: evOut(one('SELECT * FROM dir_evenimente WHERE id = ?', e.id)) });
});

// ?serie=1: șterge și repetările de după (din aceeași serie)
router.delete('/orgs/:orgId/calendar-director/:id', (req, res) => {
  const orgId = Number(req.params.orgId);
  cineVede(req.user, orgId);
  const e = alScolii(orgId, req.params.id);
  const r = req.query.serie && e.serie
    ? run('DELETE FROM dir_evenimente WHERE org_id = ? AND serie = ? AND zi >= ?', orgId, e.serie, e.zi)
    : run('DELETE FROM dir_evenimente WHERE id = ?', e.id);
  res.json({ sterse: r.changes });
});

router.get('/orgs/:orgId/calendar-director.ics', (req, res) => {
  const orgId = Number(req.params.orgId);
  cineVede(req.user, orgId);
  const azi = ziRo();
  const an = C.ANI.find((a) => azi <= C.plus(a.sfarsit, 80)) || C.ANI.at(-1);
  const de = azi < an.start ? C.plus(an.start, -30) : C.plus(azi, -7);
  const ev = evenimente(orgId, de, C.plus(an.sfarsit, 1)).filter((e) => !e.continuare && !e.rezolvat && !(e.sursa === 'an' && e.tip === 'vacanta' && e.ic === '❔'));
  const scoala = one('SELECT name FROM organizations WHERE id = ?', orgId)?.name || 'școala';
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="calendarul-directorului.ics"');
  res.send(ics(orgId, scoala, ev));
});

module.exports = { router, evenimente, zileLunare, ics, TIPURI };
