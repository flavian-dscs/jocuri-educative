'use strict';
// Raportul săptămânal pentru părinți: apare vinerea la 15:00 pe pagina părinților, iar învățătorul
// primește pentru fiecare copil un mesaj gata de copiat (WhatsApp / SMS).
const crypto = require('node:crypto');
const express = require('express');
const { one, all, run } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess, requireClassManage } = require('../auth');
const { displayNames } = require('../domain');
const Z = require('./zi');

const ORA = 15; // vineri de la ora 15 (ora României) raportul apare la părinți
const MAX_NOTA = 600;

/** Ora României acum: { zi: 'YYYY-MM-DD', ora: 0–23 }. */
function acumRo(d = new Date()) {
  if (process.env.ZI_AZI) return { zi: process.env.ZI_AZI, ora: Number(process.env.ZI_ORA ?? 16) };
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value]));
  return { zi: `${p.year}-${p.month}-${p.day}`, ora: Number(p.hour) };
}
/** Miezul nopții (ora României) al unei zile, în formatul UTC din baza de date. */
function inceputUtc(zi) {
  const t = Date.parse(`${zi}T00:00:00Z`);
  const ora = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bucharest', hour: '2-digit', hourCycle: 'h23' }).format(new Date(t)));
  return new Date(t - ora * 3_600_000).toISOString().slice(0, 19).replace('T', ' ');
}
/** Săptămâna pe care o văd părinții: cea curentă de vineri de la 15:00, altfel cea trecută. */
function saptamanaParinti(now = acumRo()) {
  const luni = Z.luni(now.zi);
  const zi = (new Date(`${now.zi}T12:00:00Z`).getUTCDay() + 6) % 7; // 0 = luni
  return zi > 4 || (zi === 4 && now.ora >= ORA) ? luni : Z.plus(luni, -7);
}
const procent = (ok, n) => (n ? Math.round((100 * ok) / n) : null);

function note(classId, week) {
  return new Map(all('SELECT student_id, text FROM weekly_notes WHERE class_id = ? AND week = ?', classId, week).map((r) => [r.student_id, r.text]));
}

/** Ce s-a lucrat în clasă în săptămâna dată (aceleași pentru toți copiii). */
function clasaSaptamana(cls, week) {
  const de = inceputUtc(week);
  const pana = inceputUtc(Z.plus(week, 7));
  const lectii = new Map();
  const adauga = (l, n = 1) => l && lectii.set(l, (lectii.get(l) || 0) + n);
  for (const r of all('SELECT lesson, COUNT(*) AS n FROM answers WHERE class_id = ? AND lesson IS NOT NULL AND created_at >= ? AND created_at < ? GROUP BY lesson', cls.id, de, pana)) adauga(r.lesson, r.n);
  for (const r of all('SELECT lesson FROM recaps WHERE class_id = ? AND taught_on >= ? AND taught_on < ?', cls.id, week, Z.plus(week, 7))) adauga(r.lesson, 5);
  for (const h of all('SELECT lessons FROM homework WHERE class_id = ? AND created_at >= ? AND created_at < ?', cls.id, de, pana)) for (const l of JSON.parse(h.lessons || '[]')) adauga(l, 3);
  const top = [...lectii].sort((a, b) => b[1] - a[1]).map(([l]) => l).slice(0, 6);
  // „Întrebați-l acasă”: o întrebare scurtă din lecția lucrată cel mai mult
  let intreaba = null;
  for (const l of top) {
    const q = one(
      `SELECT prompt, answer, lesson FROM answers WHERE class_id = ? AND lesson = ? AND created_at >= ? AND created_at < ? AND LENGTH(prompt) <= 90 AND LENGTH(answer) <= 40
       GROUP BY prompt ORDER BY SUM(1 - correct) DESC, COUNT(*) DESC LIMIT 1`,
      cls.id, l, de, pana,
    );
    if (q) {
      intreaba = q;
      break;
    }
  }
  const tot = one('SELECT COUNT(*) AS n, COALESCE(SUM(correct), 0) AS ok FROM answers WHERE class_id = ? AND student_id IS NOT NULL AND created_at >= ? AND created_at < ?', cls.id, de, pana);
  const teme = all("SELECT * FROM homework WHERE class_id = ? AND kind = 'tema' AND ((created_at >= ? AND created_at < ?) OR (due_on >= ? AND due_on < ?)) ORDER BY id", cls.id, de, pana, week, Z.plus(week, 7));
  return { de, pana, lectii: top, intreaba, procentClasa: procent(tot.ok, tot.n), teme };
}

/** Raportul unui copil pentru săptămâna dată. */
function raportElev(cls, s, week, C = clasaSaptamana(cls, week), N = note(cls.id, week)) {
  const azi = Z.ziRo();
  const zile = Z.zileFacute([s.id], azi).get(s.id);
  const lucratoare = [0, 1, 2, 3, 4].map((i) => Z.plus(week, i)).filter((z) => z <= azi);
  const tot = one('SELECT COUNT(*) AS n, COALESCE(SUM(correct), 0) AS ok FROM answers WHERE student_id = ? AND created_at >= ? AND created_at < ?', s.id, C.de, C.pana);
  const grupe = all(
    `SELECT lesson, subject, topic, COUNT(*) AS total, SUM(correct) AS ok FROM answers
     WHERE student_id = ? AND lesson IS NOT NULL AND created_at >= datetime(?, '-21 days') AND created_at < ? GROUP BY lesson HAVING total >= 3`,
    s.id, C.pana, C.pana,
  ).map((g) => ({ lesson: g.lesson, subject: g.subject, topic: g.topic, procent: procent(g.ok, g.total), total: g.total }));
  const rezTeme = new Map(all(`SELECT homework_id, best_correct, total FROM homework_results WHERE student_id = ?`, s.id).map((r) => [r.homework_id, r]));
  return {
    week,
    pana: Z.plus(week, 4),
    provocare: { zile: lucratoare.filter((z) => zile.has(z)).length, din: lucratoare.length, total: Z.totalZile(s.id) },
    // temele date doar unor copii (ex.: tema de recuperare) apar numai la ei
    teme: C.teme.filter((h) => { const d = JSON.parse(h.only_students || '[]'); return !d.length || d.includes(s.id); }).map((h) => ({ title: h.title, due_on: h.due_on, facuta: rezTeme.has(h.id), corecte: rezTeme.get(h.id)?.best_correct ?? null, total: rezTeme.get(h.id)?.total ?? null })),
    lectii: C.lectii,
    raspunsuri: tot.n,
    procent: procent(tot.ok, tot.n),
    bine: grupe.filter((g) => g.procent >= 85).sort((a, b) => b.total - a.total).slice(0, 2),
    exersat: grupe.filter((g) => g.procent < 70).sort((a, b) => a.procent - b.procent).slice(0, 2),
    intreaba: C.intreaba,
    comparatie: cls.rap_comparatie && tot.n ? { elev: procent(tot.ok, tot.n), clasa: C.procentClasa } : null,
    nota_clasa: N.get(0) || '',
    nota_elev: N.get(s.id) || '',
  };
}

/** Pentru pagina părinților. */
function pentruParinti(cls, s) {
  if (!cls) return null;
  const week = saptamanaParinti();
  return raportElev(cls, s, week);
}

// =================================================================== învățătorul
const prof = express.Router();
prof.use(requireUser);

const saptamanaDin = (q) => (/^\d{4}-\d{2}-\d{2}$/.test(String(q || '')) ? Z.luni(String(q)) : Z.luni(Z.ziRo()));

prof.get('/classes/:id/saptamana', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const week = saptamanaDin(req.query.week);
  const C = clasaSaptamana(cls, week);
  const N = note(cls.id, week);
  const elevi = all('SELECT * FROM students WHERE class_id = ? AND active = 1 ORDER BY last_name, first_name', cls.id);
  const nume = displayNames(elevi);
  const now = acumRo();
  res.json({
    week,
    pana: Z.plus(week, 4),
    // când apare la părinți
    vizibil: saptamanaParinti(now) >= week,
    deLa: `${Z.plus(week, 4)} ${ORA}:00`,
    comparatie: !!cls.rap_comparatie,
    nota_clasa: N.get(0) || '',
    lectii: C.lectii,
    intreaba: C.intreaba,
    elevi: elevi.map((s) => {
      const r = raportElev(cls, s, week, C, N);
      return { id: s.id, first_name: s.first_name, last_name: s.last_name, gender: s.gender, xp: s.xp, name: nume.get(s.id), parent_token: s.parent_token || null, raport: r };
    }),
  });
});

prof.put('/classes/:id/saptamana', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  // 🔒 mesajul săptămânii către părinți îl scrie învățătorul (sau directorul), nu profesorul de materie (testarea v139)
  requireClassManage(req.user, cls);
  const b = req.body || {};
  const week = saptamanaDin(b.week);
  const scrie = (sid, text) => {
    const t = String(text ?? '').trim().slice(0, MAX_NOTA);
    if (t) run('INSERT INTO weekly_notes (class_id, week, student_id, text) VALUES (?, ?, ?, ?) ON CONFLICT (class_id, week, student_id) DO UPDATE SET text = excluded.text', cls.id, week, sid, t);
    else run('DELETE FROM weekly_notes WHERE class_id = ? AND week = ? AND student_id = ?', cls.id, week, sid);
  };
  if (b.nota_clasa !== undefined) scrie(0, b.nota_clasa);
  if (b.student_id !== undefined) {
    const s = one('SELECT id FROM students WHERE id = ? AND class_id = ?', Number(b.student_id), cls.id);
    if (!s) throw new HttpError(404, 'Elevul nu este în această clasă.');
    scrie(s.id, b.nota_elev);
  }
  if (b.comparatie !== undefined) run('UPDATE classes SET rap_comparatie = ? WHERE id = ?', b.comparatie ? 1 : 0, cls.id);
  res.json({ ok: true });
});

/** Linkurile părinților pentru toți copiii (le creează pe cele care lipsesc), pentru mesajele de copiat. */
prof.post('/classes/:id/saptamana/linkuri', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const out = {};
  for (const s of all('SELECT id, parent_token FROM students WHERE class_id = ? AND active = 1', cls.id)) {
    let t = s.parent_token;
    if (!t) {
      t = crypto.randomBytes(18).toString('base64url');
      run('UPDATE students SET parent_token = ? WHERE id = ?', t, s.id);
    }
    out[s.id] = t;
  }
  res.json({ linkuri: out });
});

module.exports = { prof, pentruParinti, saptamanaParinti, acumRo, inceputUtc, raportElev };
