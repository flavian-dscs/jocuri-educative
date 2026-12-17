'use strict';
// Picturile din „Atelierul de pictură”: se salvează în contul elevului, apar în galeria clasei
// și în aplicația familiei; învățătorul le poate trimite părinților.
const express = require('express');
const { one, all, run } = require('../db');
const { HttpError, requireUser, getClassOr404, requireClassAccess } = require('../auth');
const { str } = require('../validate');

const MAX = 3 * 1024 * 1024;
const prof = express.Router();
prof.use(requireUser);

function elevul(req, id) {
  const s = one('SELECT * FROM students WHERE id = ? AND active = 1', Number(id));
  if (!s || !s.class_id) throw new HttpError(404, 'Elevul nu există.');
  requireClassAccess(req.user, getClassOr404(s.class_id));
  return s;
}
function desenul(req) {
  const d = one('SELECT id, student_id, class_id, desen, titlu, trimis, created_at FROM student_desene WHERE id = ?', Number(req.params.id));
  if (!d) throw new HttpError(404, 'Pictura nu mai există.');
  const s = elevul(req, d.student_id);
  return { d, s };
}
const iesire = (d) => ({ id: d.id, student_id: d.student_id, desen: d.desen, titlu: d.titlu, trimis: !!d.trimis, created_at: d.created_at, acasa: !!d.acasa });

/** Un mesaj pentru fiecare părinte al copilului (în aplicație, pe e-mail și pe telefon, după preferințe). */
function trimiteParintilor(s, d) {
  const N = require('../notificari');
  const P = require('../push');
  const parinti = all('SELECT p.* FROM family_children f JOIN parents p ON p.id = f.parent_id WHERE f.student_id = ?', s.id);
  const title = `${s.first_name} a pictat „${d.titlu}” 🎨`;
  for (const p of parinti) {
    const id = Number(run("INSERT INTO notificari (parent_id, student_id, kind, title, data) VALUES (?, ?, 'desen', ?, ?)", p.id, s.id, title, JSON.stringify({ desen: d.id, titlu: d.titlu })).lastInsertRowid);
    if (p.email_pref === 'fiecare') N.trimiteAcum(p, id).catch(() => {});
    if (p.push_lectii) P.laParinte(p.id, { title, body: 'Pictura a ajuns în aplicația familiei. Deschideți-o!', tag: `desen-${s.id}` }).catch(() => {});
  }
  if (parinti.length) run('UPDATE student_desene SET trimis = 1 WHERE id = ?', d.id);
  return parinti.length;
}

function imagineDin(dataUrl) {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || ''));
  if (!m) throw new HttpError(400, 'Pictura nu a putut fi citită.');
  const buf = Buffer.from(m[2], 'base64');
  if (!buf.length || buf.length > MAX) throw new HttpError(413, 'Pictura este prea mare.');
  return { mime: m[1], buf };
}

prof.post('/desene', (req, res) => {
  const s = elevul(req, req.body?.student_id);
  const { mime, buf } = imagineDin(req.body?.imagine);
  const desen = str(req.body?.desen, 'desen', { required: false, max: 40 }) || 'liber';
  const titlu = str(req.body?.titlu, 'titlu', { required: false, max: 80 }) || 'Pictura mea';
  const id = Number(run('INSERT INTO student_desene (student_id, class_id, user_id, desen, titlu, mime, imagine) VALUES (?, ?, ?, ?, ?, ?, ?)', s.id, s.class_id, req.user.id, desen, titlu, mime, buf).lastInsertRowid);
  const d = { id, titlu };
  const parinti = req.body?.trimite ? trimiteParintilor(s, d) : 0;
  const D = require('../diplome');
  const diplome = D.verificaPicturi(s.id).map((x) => ({ id: x.id, emoji: x.emoji, title: x.title }));
  const total = one('SELECT COUNT(*) AS n FROM student_desene WHERE student_id = ?', s.id).n;
  const urmatoarea = D.PICTOR.find((p) => p.n > total) || null;
  res.json({ id, parinti, diplome, total, urmatoarea });
});

prof.get('/classes/:id/desene', (req, res) => {
  const cls = getClassOr404(req.params.id);
  requireClassAccess(req.user, cls);
  const lista = all(
    `SELECT d.id, d.student_id, d.desen, d.titlu, d.trimis, d.created_at, s.first_name, s.last_name,
       (SELECT COUNT(*) FROM family_children f WHERE f.student_id = d.student_id) AS parinti
     FROM student_desene d JOIN students s ON s.id = d.student_id
     WHERE s.class_id = ? AND s.active = 1 ORDER BY d.id DESC LIMIT 400`,
    cls.id,
  );
  res.json({ desene: lista.map((d) => ({ ...iesire(d), nume: `${d.first_name} ${d.last_name || ''}`.trim(), parinti: d.parinti })) });
});

prof.get('/desene/:id/imagine', (req, res) => {
  desenul(req);
  const r = one('SELECT mime, imagine FROM student_desene WHERE id = ?', Number(req.params.id));
  res.set('Cache-Control', 'private, max-age=86400');
  res.type(r.mime).send(Buffer.from(r.imagine));
});

prof.post('/desene/:id/trimite', (req, res) => {
  const { d, s } = desenul(req);
  const n = trimiteParintilor(s, d);
  res.json({ parinti: n, trimis: n > 0 });
});

prof.delete('/desene/:id', (req, res) => {
  desenul(req);
  run('DELETE FROM student_desene WHERE id = ?', Number(req.params.id));
  res.json({ ok: true });
});

// ---------- aplicația familiei (copilul e deja verificat de familie.js) ----------
const pentruCopil = (studentId) => all('SELECT id, student_id, desen, titlu, trimis, created_at, user_id IS NULL AS acasa FROM student_desene WHERE student_id = ? ORDER BY id DESC LIMIT 200', studentId).map(iesire);
function imaginePentruCopil(res, studentId, id) {
  const r = one('SELECT mime, imagine FROM student_desene WHERE id = ? AND student_id = ?', Number(id), studentId);
  if (!r) throw new HttpError(404, 'Pictura nu mai există.');
  res.set('Cache-Control', 'private, max-age=86400');
  res.type(r.mime).send(Buffer.from(r.imagine));
}

module.exports = { prof, pentruCopil, imaginePentruCopil, trimiteParintilor, imagineDin };
